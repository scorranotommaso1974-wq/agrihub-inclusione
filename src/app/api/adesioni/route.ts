import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

const RUOLI_VALIDI = [
  "Scuola / Docente",
  "Famiglia",
  "Associazione / Ente Terzo Settore",
  "Azienda Agricola",
  "Comune / Ente Pubblico",
];

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      nome?: string;
      email?: string;
      ruolo?: string;
      istituto?: string;
      messaggio?: string;
    };

    const nome = String(body.nome || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const ruolo = String(body.ruolo || "").trim();
    const istituto = String(body.istituto || "").trim();
    const messaggio = String(body.messaggio || "").trim();

    if (nome.length < 2 || !email.includes("@") || messaggio.length < 8) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Compila nome, email valida e un breve messaggio di presentazione (almeno 8 caratteri).",
        },
        { status: 400 }
      );
    }

    const ruoloSicuro = RUOLI_VALIDI.includes(ruolo)
      ? ruolo
      : "Scuola / Docente";

    const sb = getSupabaseAdmin();
    if (!sb) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Database Supabase non ancora configurato in questo ambiente locale.",
        },
        { status: 503 }
      );
    }

    const { error } = await sb.from("richieste_inclusione").insert({
      nome: nome.slice(0, 120),
      email: email.slice(0, 160),
      ruolo: ruoloSicuro,
      istituto: istituto.slice(0, 160),
      messaggio: messaggio.slice(0, 1500),
      stato: "nuova",
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: "Impossibile registrare l'adesione in questo momento. Riprova tra poco.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      messaggio:
        "Grazie! Abbiamo ricevuto la tua adesione alla rete Agri-Hub Inclusione Taviano. Ti ricontatteremo al più presto.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Errore tecnico durante l'invio del modulo." },
      { status: 500 }
    );
  }
}
