import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { CONTI_FALLBACK, SCENARI_FALLBACK } from "@/data/contabilita-fallback";
import type { ContoContabile, ScenarioContabile } from "@/types/inclusione";

function isNumericOrUuid(value: unknown): boolean {
  if (typeof value === "number" && Number.isFinite(value)) return true;
  if (typeof value !== "string") return false;
  return (
    /^\d+$/.test(value) ||
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
  );
}

export async function GET() {
  const sb = getSupabaseAdmin();
  if (!sb) {
    return NextResponse.json({
      ok: true,
      fonte: "fallback",
      pianoId: null,
      pianoNome: "Piano Didattico Agricolo Taviano (Locale)",
      conti: CONTI_FALLBACK,
      scenari: SCENARI_FALLBACK,
    });
  }

  try {
    const { data: piani } = await sb
      .from("piani_conti")
      .select("id,codice,nome,forma_giuridica,settore,regime_iva,livello_didattico")
      .eq("attivo", true)
      .order("created_at", { ascending: true })
      .limit(5);

    const piano = piani?.[0] ?? null;

    if (!piano) {
      return NextResponse.json({
        ok: true,
        fonte: "fallback",
        pianoId: null,
        pianoNome: "Piano Didattico Agricolo Taviano",
        conti: CONTI_FALLBACK,
        scenari: SCENARI_FALLBACK,
      });
    }

    const [{ data: contiDb }, { data: scenariDb }] = await Promise.all([
      sb
        .from("conti")
        .select(
          "id,codice,nome,nome_breve,natura,sezione_bilancio,gruppo,visibile_curioso,visibile_studente,note_didattiche"
        )
        .eq("piano_id", piano.id)
        .order("ordine", { ascending: true }),
      sb
        .from("scenari")
        .select("id,codice,titolo,descrizione,hint,difficolta,profili")
        .eq("piano_id", piano.id)
        .eq("attivo", true)
        .order("ordine", { ascending: true }),
    ]);

    const conti: ContoContabile[] =
      contiDb && contiDb.length >= 3
        ? contiDb.map((c: Record<string, unknown>) => ({
            id: String(c.id ?? c.codice ?? ""),
            codice: String(c.codice ?? ""),
            nome: String(c.nome ?? ""),
            nome_breve: String(c.nome_breve ?? c.nome ?? ""),
            natura: String(c.natura ?? "economico"),
            sezione_bilancio: c.sezione_bilancio ? String(c.sezione_bilancio) : undefined,
            gruppo: c.gruppo ? String(c.gruppo) : undefined,
            note_didattiche: c.note_didattiche ? String(c.note_didattiche) : undefined,
            visibile_base: Boolean(c.visibile_curioso),
          }))
        : CONTI_FALLBACK;

    const scenari: ScenarioContabile[] =
      scenariDb && scenariDb.length > 0
        ? scenariDb.map((s: Record<string, unknown>) => ({
            id: String(s.id ?? s.codice ?? ""),
            codice: String(s.codice ?? "SC"),
            titolo: String(s.titolo ?? "Scenario Agricolo"),
            descrizione: String(s.descrizione ?? ""),
            descrizione_base: String(s.descrizione ?? ""),
            hint: String(
              s.hint ??
                "Controlla da dove entrano o escono i soldi e metti lo stesso totale in Dare e Avere."
            ),
            difficolta:
              String(s.difficolta ?? "").toLowerCase().includes("avanz") ||
              String(s.difficolta ?? "").toLowerCase().includes("alt")
                ? "avanzato"
                : "base",
            importo_suggerito: 100,
            conti_suggeriti_dare: [],
            conti_suggeriti_avere: [],
          }))
        : SCENARI_FALLBACK;

    return NextResponse.json({
      ok: true,
      fonte: contiDb && contiDb.length >= 3 ? "supabase" : "fallback",
      pianoId: piano.id,
      pianoNome: String(piano.nome ?? "Piano Contabile Agricolo"),
      conti,
      scenari,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      fonte: "fallback",
      pianoId: null,
      pianoNome: "Piano Didattico Agricolo Taviano",
      conti: CONTI_FALLBACK,
      scenari: SCENARI_FALLBACK,
    });
  }
}

interface SaveLine {
  contoCodice?: string;
  contoNome?: string;
  importo?: number;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      pianoId?: string | number | null;
      scenarioId?: string | number | null;
      scenarioTitolo?: string;
      pseudonimo?: string;
      livello?: string;
      dare?: SaveLine[];
      avere?: SaveLine[];
    };

    const dare = Array.isArray(body.dare) ? body.dare : [];
    const avere = Array.isArray(body.avere) ? body.avere : [];

    const totDare = dare.reduce((sum, r) => sum + (Number(r.importo) || 0), 0);
    const totAvere = avere.reduce((sum, r) => sum + (Number(r.importo) || 0), 0);

    if (totDare <= 0 || Math.abs(totDare - totAvere) > 0.01) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "La bilancia non è ancora in pareggio: controlla che il totale Dare sia uguale al totale Avere.",
        },
        { status: 400 }
      );
    }

    const pseudonimo = (body.pseudonimo || "Studente Laboratorio")
      .trim()
      .slice(0, 60);
    const scenarioTitolo = (body.scenarioTitolo || "Esercizio Guidato")
      .trim()
      .slice(0, 120);
    const dataOggi = new Date().toISOString().slice(0, 10);

    const sb = getSupabaseAdmin();
    let savedToDb = false;

    if (sb) {
      // 1. Salva nella tabella operazioni (schema compatibile con Contabilitasupabase.js)
      const opPayload = {
        piano_id: isNumericOrUuid(body.pianoId) ? body.pianoId : null,
        scenario_id: isNumericOrUuid(body.scenarioId) ? body.scenarioId : null,
        data_op: dataOggi,
        scenario_nome: scenarioTitolo,
        dettaglio: {
          dare: dare.map((d) => ({
            conto: d.contoNome || d.contoCodice,
            valore: Number(d.importo) || 0,
          })),
          avere: avere.map((a) => ({
            conto: a.contoNome || a.contoCodice,
            valore: Number(a.importo) || 0,
          })),
        },
        tot_dare: Math.round(totDare * 100) / 100,
        tot_avere: Math.round(totAvere * 100) / 100,
        profilo_utente: body.livello === "avanzato" ? "studente" : "curioso",
        azienda: "Agri-Hub Inclusione Taviano",
        forma_giuridica: "Laboratorio Didattico",
      };

      const { error: opErr } = await sb.from("operazioni").insert(opPayload);

      // 2. Salva righe in prima_nota (compatibile con lo storico docente)
      const primaNotaRows = [
        ...dare.map((d) => ({
          ragazzo: pseudonimo,
          azienda: "Agri-Hub Inclusione",
          forma_giuridica: body.livello === "avanzato" ? "PCTO" : "Base",
          scenario: scenarioTitolo,
          data_operazione: dataOggi,
          conto: d.contoNome || d.contoCodice || "Conto",
          dare: Number(d.importo) || 0,
          avere: 0,
        })),
        ...avere.map((a) => ({
          ragazzo: pseudonimo,
          azienda: "Agri-Hub Inclusione",
          forma_giuridica: body.livello === "avanzato" ? "PCTO" : "Base",
          scenario: scenarioTitolo,
          data_operazione: dataOggi,
          conto: a.contoNome || a.contoCodice || "Conto",
          dare: 0,
          avere: Number(a.importo) || 0,
        })),
      ];

      const { error: pnErr } = await sb.from("prima_nota").insert(primaNotaRows);
      savedToDb = !opErr || !pnErr;
    }

    return NextResponse.json({
      ok: true,
      savedToDb,
      totale: Math.round(totDare * 100) / 100,
      data: dataOggi,
      messaggio: savedToDb
        ? "Bravissimo! Registrazione salvata nel registro di laboratorio."
        : "Bravissimo! Registrazione completata e aggiunta al tuo riepilogo stampabile.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Errore tecnico nel salvataggio della registrazione." },
      { status: 500 }
    );
  }
}
