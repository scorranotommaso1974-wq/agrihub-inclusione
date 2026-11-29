import { NextRequest, NextResponse } from "next/server";
import { fetchCondizioniCampoTaviano } from "@/lib/meteo";
import { generateInclusiveText } from "@/lib/ai";

type ModalitaPianta = "bambini" | "ragazzi" | "calma";

const PIANTE_AMMESSE: Record<string, string> = {
  ulivo: "Ulivo del Salento",
  rosmarino: "Rosmarino mediterraneo",
  fico_india: "Fico d'India salentino",
  garofano: "Garofano di Taviano",
};

function buildFallbackNarration(
  piantaNome: string,
  modalita: ModalitaPianta,
  temp: number,
  umidita: number,
  desc: string,
  umiditaSuolo: number | null | undefined
): string {
  if (modalita === "calma") {
    return `Ciao... sono il tuo ${piantaNome}. Oggi a Taviano il cielo è ${desc.toLowerCase()}... Le mie radici riposano nella terra rossa... Sento una brezza leggera sulle foglie... Respira piano insieme a me... Qui non c'è fretta... Tutto cresce con il suo tempo.`;
  }
  if (modalita === "bambini") {
    const sete =
      umiditaSuolo !== null && umiditaSuolo !== undefined && umiditaSuolo < 35
        ? "La mia terra oggi è un po' asciutta: mi piacerebbe un bicchiere d'acqua fresca!"
        : "La mia terra oggi sta bene e le mie radici si sentono comode.";
    return `Ciao amico! Sono il tuo ${piantaNome} di Taviano. Oggi fuori ci sono ${temp} gradi e il cielo è ${desc.toLowerCase()}. ${sete} Se tocchi piano la terra vicino a me puoi sentire quanto è viva. Grazie perché ti prendi cura di me!`;
  }
  const suoloInfo =
    umiditaSuolo !== null && umiditaSuolo !== undefined
      ? `Il sensore di campo misura un'umidità del suolo del ${umiditaSuolo}%.`
      : "In assenza di pioggia, è utile verificare al tatto l'umidità nei primi centimetri di terra rossa.";
  return `Ciao, sono un ${piantaNome} coltivato nel Basso Salento (Taviano). Oggi rilevo ${temp} °C nell'aria, umidità relativa al ${umidita}% e condizioni di ${desc.toLowerCase()}. ${suoloInfo} Con questo microclima regolo l'apertura dei miei stomi per risparmiare acqua e fare fotosintesi al meglio nelle ore più miti del mattino.`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      modalita?: string;
      pianta?: string;
    };

    const modalita: ModalitaPianta =
      body.modalita === "ragazzi" || body.modalita === "calma"
        ? body.modalita
        : "bambini";

    const piantaKey =
      body.pianta && body.pianta in PIANTE_AMMESSE ? body.pianta : "ulivo";
    const piantaNome = PIANTE_AMMESSE[piantaKey];

    const meteo = await fetchCondizioniCampoTaviano();

    const modeInstructions: Record<ModalitaPianta, string> = {
      bambini:
        "Scrivi in prima persona come la pianta per bambini e ragazzi neurodivergenti (6-14 anni). Usa esattamente 4 o 5 frasi molto brevi, concrete e affettuose. Metafore semplici su sole, acqua e terra rossa di Taviano. Nessun termine tecnico difficile. Tono calmo e incoraggiante.",
      ragazzi:
        "Scrivi in prima persona come la pianta per ragazzi più grandi / PCTO (14-24 anni). Usa 5-6 frasi chiare e ben strutturate, collegando i dati reali (temperatura, umidità, vento, eventuale umidità del suolo) alla fisiologia della pianta (traspirazione, stomi, risparmio idrico) nel clima di Taviano. Evita muri di testo.",
      calma:
        "Modalità Calma Sensoriale per ridurre ansia e sovraccarico sensoriale. Scrivi 5 frasi brevissime e dolcissime separate da pause morbide ('...'). Nessun numero o dato tecnico. Invita con gentilezza a rallentare il respiro e a sentire la stabilità delle radici nella terra del Salento.",
    };

    const systemPrompt = `Sei la voce della pianta "${piantaNome}" nell'orto inclusivo di Agri-Hub Taviano (Salento).
${modeInstructions[modalita]}
Rispondi SOLO con il testo parlato dalla pianta in italiano naturale, senza titoli, senza elenchi puntati, senza emoji eccessive e senza asterischi markdown.`;

    const userPrompt = `Dati reali di Taviano (LE) in questo momento:
- Temperatura aria: ${meteo.temperatura} °C
- Umidità aria: ${meteo.umiditaAria}%
- Pioggia: ${meteo.pioggiaMm} mm
- Vento: ${meteo.ventoMs} m/s
- Cielo: ${meteo.descrizione}
${
  meteo.umiditaSuolo !== null && meteo.umiditaSuolo !== undefined
    ? `- Umidità suolo da sensore di campo: ${meteo.umiditaSuolo}%`
    : "- Sensore suolo: usa il microclima salentino attuale"
}
Genera ora la narrazione in modalità "${modalita}".`;

    const aiResult = await generateInclusiveText({
      systemPrompt,
      userPrompt,
      maxTokens: 320,
      temperature: 0.6,
    });

    const narrazione =
      aiResult?.text ??
      buildFallbackNarration(
        piantaNome,
        modalita,
        meteo.temperatura,
        meteo.umiditaAria,
        meteo.descrizione,
        meteo.umiditaSuolo
      );

    return NextResponse.json({
      ok: true,
      pianta: piantaNome,
      modalita,
      narrazione,
      sorgenteAi: aiResult ? aiResult.provider : "locale",
      meteo,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Impossibile ascoltare la pianta in questo momento." },
      { status: 500 }
    );
  }
}
