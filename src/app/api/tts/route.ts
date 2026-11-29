import { NextRequest, NextResponse } from "next/server";

const GEMINI_TTS_MODEL = "gemini-2.5-flash-preview-tts";

/**
 * Avvolge campioni PCM 16-bit mono raw restituiti da Gemini TTS
 * dentro un header RIFF/WAVE standard da 44 byte riproducibile da tutti i browser.
 */
function wrapPcm16ToWav(pcmBuffer: Buffer, sampleRate = 24000): Buffer {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = pcmBuffer.length;

  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16); // PCM chunk size
  header.writeUInt16LE(1, 20); // PCM format
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmBuffer]);
}

function parseSampleRate(mimeType: string): number {
  const match = mimeType.match(/rate=(\d+)/i);
  if (match && match[1]) {
    const parsed = Number(match[1]);
    if (Number.isFinite(parsed) && parsed >= 8000 && parsed <= 96000) {
      return parsed;
    }
  }
  return 24000;
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { ok: false, error: "GEMINI_API_KEY non configurata." },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as {
      text?: string;
      calm?: boolean;
    };

    const rawText = String(body.text || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 1600);

    if (rawText.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Testo vuoto." },
        { status: 400 }
      );
    }

    const direction = body.calm
      ? "Leggi in italiano con voce calda, umana, dolce e rassicurante, ritmo calmo e pause naturali tra le frasi:"
      : "Leggi in italiano con voce calda, naturale, amichevole e chiara, come una persona che racconta dal vivo con calma:";

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TTS_MODEL}:generateContent`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: `${direction}\n\n${rawText}` }],
          },
        ],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: "Aoede",
              },
            },
          },
        },
      }),
      signal: AbortSignal.timeout(18000),
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: `Gemini TTS HTTP ${res.status}` },
        { status: 502 }
      );
    }

    const json = await res.json();
    const parts = json?.candidates?.[0]?.content?.parts ?? [];
    const audioPart = parts.find(
      (p: { inlineData?: { data?: string; mimeType?: string } }) =>
        Boolean(p?.inlineData?.data)
    );

    const base64Data: string | undefined = audioPart?.inlineData?.data;
    const mimeType: string =
      audioPart?.inlineData?.mimeType || "audio/L16;codec=pcm;rate=24000";

    if (!base64Data) {
      return NextResponse.json(
        { ok: false, error: "Risposta audio non disponibile." },
        { status: 502 }
      );
    }

    const rawBytes = Buffer.from(base64Data, "base64");
    const isAlreadyWavOrMp3 =
      mimeType.includes("wav") || mimeType.includes("mpeg") || mimeType.includes("mp3");

    const finalBuffer = isAlreadyWavOrMp3
      ? rawBytes
      : wrapPcm16ToWav(rawBytes, parseSampleRate(mimeType));

    const outMime = isAlreadyWavOrMp3 ? mimeType : "audio/wav";

    return new NextResponse(new Uint8Array(finalBuffer), {
      status: 200,
      headers: {
        "Content-Type": outMime,
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Errore generazione voce naturale." },
      { status: 502 }
    );
  }
}
