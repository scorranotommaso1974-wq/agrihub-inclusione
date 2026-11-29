import { NextRequest, NextResponse } from "next/server";
import { generateInclusiveText } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      domanda?: string;
      scenarioTitolo?: string;
      scenarioDescrizione?: string;
      totDare?: number;
      totAvere?: number;
      livello?: "base" | "avanzato";
    };

    const domanda = String(body.domanda || "").trim();
    if (domanda.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Scrivi pure la tua domanda al tutor." },
        { status: 400 }
      );
    }

    const livello = body.livello === "avanzato" ? "avanzato" : "base";
    const totDare = Number(body.totDare ?? 0);
    const totAvere = Number(body.totAvere ?? 0);

    const systemPrompt = `Sei un Tutor di Contabilità Empatico specializzato nel supporto a ragazzi neurodivergenti (autismo, DSA, ADHD) nell'ambito del progetto Agri-Hub Inclusione di Taviano.

REGOLE DI COMUNICAZIONE:
1. Usa frasi BREVI, concrete e calme (massimo 4-5 frasi totali).
2. Usa SEMPRE rinforzo positivo e gentilezza. Non usare mai parole punitive o critiche ("sbagliato!", "errore grave").
3. Non dare subito l'intera soluzione numerica: fai una domanda guida semplice o un indizio concreto sul passo successivo.
4. Adatta il lessico al livello "${livello}":
   - Se "base": usa esempi concreti con "soldi che entrano in Cassa", "cose che vendiamo", "cose che compriamo".
   - Se "avanzato": puoi spiegare brevemente Dare/Avere, Banca, Crediti/Debiti e IVA agricola 4% o 22% con estrema chiarezza.
5. Rispondi in italiano semplice senza asterischi o formattazioni pesanti.`;

    const userPrompt = `Scenario attuale: ${body.scenarioTitolo || "Esercizio di contabilità"}
Descrizione: ${body.scenarioDescrizione || ""}
Situazione bilancia dello studente: Totale Dare = ${totDare} €, Totale Avere = ${totAvere} €.
Domanda dello studente: "${domanda}"`;

    const aiResult = await generateInclusiveText({
      systemPrompt,
      userPrompt,
      maxTokens: 260,
      temperature: 0.45,
    });

    let risposta = aiResult?.text;
    if (!risposta) {
      const diff = Math.abs(totDare - totAvere);
      if (totDare === 0 && totAvere === 0) {
        risposta =
          "Ottimo inizio! Proviamo un passo alla volta: chiediti prima se i soldi stanno entrando o uscendo dalla nostra cassa. Quando i soldi entrano, si scrivono a sinistra nel Dare.";
      } else if (diff > 0.01) {
        const latoMancante = totDare > totAvere ? "Avere (a destra)" : "Dare (a sinistra)";
        risposta = `Ci sei quasi! La nostra bilancia ha bisogno di ${diff.toFixed(2)} € in più nella colonna ${latoMancante} per tornare in equilibrio. Quale conto spiega questa operazione?`;
      } else {
        risposta =
          "La tua bilancia è già in perfetto equilibrio: Dare e Avere hanno lo stesso totale! Puoi controllare i nomi dei conti e premere Salva registrazione.";
      }
    }

    return NextResponse.json({
      ok: true,
      risposta,
      sorgenteAi: aiResult ? aiResult.provider : "locale",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Il tutor si è preso una breve pausa. Riprova tra un attimo." },
      { status: 500 }
    );
  }
}
