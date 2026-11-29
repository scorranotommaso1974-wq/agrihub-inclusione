import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

const MODULI_VALIDI = ["sensoriale", "contabilita", "agropia", "radici", "altro"];

async function getAuthenticatedUser() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user ?? null;
}

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Autenticazione richiesta per l'Area Docenti." },
      { status: 401 }
    );
  }

  const sb = getSupabaseAdmin();
  if (!sb) {
    return NextResponse.json({
      ok: true,
      sessioni: [],
      primaNota: [],
      adesioni: [],
      avvisoMigrazione: false,
    });
  }

  const [sessioniRes, primaNotaRes, adesioniRes] = await Promise.all([
    sb
      .from("sessioni_educative")
      .select(
        "id,created_at,docente_email,pseudonimo_studente,modulo,livello,autonomia,benessere_sensoriale,nota_educativa"
      )
      .order("created_at", { ascending: false })
      .limit(40),
    sb
      .from("prima_nota")
      .select("*")
      .order("id", { ascending: false })
      .limit(40),
    sb
      .from("richieste_inclusione")
      .select("id,created_at,nome,email,ruolo,istituto,messaggio,stato")
      .order("created_at", { ascending: false })
      .limit(40),
  ]);

  return NextResponse.json({
    ok: true,
    sessioni: sessioniRes.data ?? [],
    primaNota: primaNotaRes.data ?? [],
    adesioni: adesioniRes.data ?? [],
    avvisoMigrazione: Boolean(sessioniRes.error),
  });
}

export async function POST(req: NextRequest) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Autenticazione richiesta." },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as {
      pseudonimo_studente?: string;
      modulo?: string;
      livello?: string;
      autonomia?: number;
      benessere_sensoriale?: number;
      nota_educativa?: string;
    };

    const pseudonimo = String(body.pseudonimo_studente || "").trim();
    const nota = String(body.nota_educativa || "").trim();
    const modulo = MODULI_VALIDI.includes(String(body.modulo))
      ? String(body.modulo)
      : "sensoriale";
    const livello = body.livello === "avanzato" ? "avanzato" : "base";
    const autonomia = Math.min(5, Math.max(1, Number(body.autonomia ?? 3)));
    const benessere = Math.min(
      5,
      Math.max(1, Number(body.benessere_sensoriale ?? 4))
    );

    if (pseudonimo.length < 2 || nota.length < 5) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Inserisci una sigla/pseudonimo (es. Studente A1) e una breve nota educativa.",
        },
        { status: 400 }
      );
    }

    const sb = getSupabaseAdmin();
    if (!sb) {
      return NextResponse.json(
        { ok: false, error: "Database non configurato." },
        { status: 503 }
      );
    }

    const { data, error } = await sb
      .from("sessioni_educative")
      .insert({
        docente_id: user.id,
        docente_email: user.email ?? null,
        pseudonimo_studente: pseudonimo.slice(0, 40),
        modulo,
        livello,
        autonomia,
        benessere_sensoriale: benessere,
        nota_educativa: nota.slice(0, 800),
      })
      .select(
        "id,created_at,docente_email,pseudonimo_studente,modulo,livello,autonomia,benessere_sensoriale,nota_educativa"
      )
      .single();

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Tabella sessioni_educative non ancora creata su Supabase: esegui supabase/001_inclusione_extra.sql nel SQL Editor.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, sessione: data });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Errore tecnico nel salvataggio della nota." },
      { status: 500 }
    );
  }
}
