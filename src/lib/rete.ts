import { getSupabaseAdmin } from "@/lib/supabase/admin";
import type { AziendaInclusiva } from "@/types/inclusione";

const AZIENDE_FALLBACK: AziendaInclusiva[] = [
  {
    nome: "Laboratorio Sociale Agropia — Taviano",
    localita: "Taviano (LE)",
    prodotti: ["Fico d'India", "Marmellata", "Sapone alle Pale"],
    bio: true,
    nichelFree: true,
    bollinoComunale: true,
    percorsi: ["Raccolta guidata", "Etichettatura QR", "Contabilità pratica"],
  },
  {
    nome: "Serra Didattica Floricola Taviano",
    localita: "Taviano (LE)",
    prodotti: ["Garofano Salentino", "Piante Aromatiche", "Rosmarino"],
    bio: true,
    nichelFree: false,
    bollinoComunale: true,
    percorsi: ["Percorso olfattivo", "Routine 5 passi", "Semina in alveolo"],
  },
  {
    nome: "Orto delle Radici — Rete Basso Salento",
    localita: "Taviano / Mancaversa (LE)",
    prodotti: ["Pomodoro Giallo", "Ulivo", "Ortaggi di Stagione"],
    bio: true,
    nichelFree: true,
    bollinoComunale: true,
    percorsi: ["Progetto Radici", "Fotografia naturale", "Interviste anziani"],
  },
];

export async function fetchAziendeInclusive(): Promise<{
  aziende: AziendaInclusiva[];
  fonte: "supabase" | "fallback";
}> {
  const sb = getSupabaseAdmin();
  if (!sb) {
    return { aziende: AZIENDE_FALLBACK, fonte: "fallback" };
  }

  try {
    const { data } = await sb
      .from("vista_mercato_ortofrutta_v2")
      .select("nome,produttore,bio,nichel_free,bollino_comunale")
      .limit(120);

    if (!data || data.length === 0) {
      return { aziende: AZIENDE_FALLBACK, fonte: "fallback" };
    }

    const byFarm = new Map<string, AziendaInclusiva>();
    for (const row of data as Record<string, unknown>[]) {
      const farmName = String(row.produttore ?? "").trim();
      if (!farmName) continue;

      const existing = byFarm.get(farmName);
      const prodName = String(row.nome ?? "").trim();

      if (!existing) {
        byFarm.set(farmName, {
          nome: farmName,
          localita: "Taviano · Basso Salento (LE)",
          prodotti: prodName ? [prodName] : ["Ortofrutta del Salento"],
          bio: Boolean(row.bio),
          nichelFree: Boolean(row.nichel_free),
          bollinoComunale: Boolean(row.bollino_comunale),
          percorsi: ["Visite sensoriali guidate", "Accoglienza scuole & PCTO"],
        });
      } else {
        if (prodName && existing.prodotti.length < 4 && !existing.prodotti.includes(prodName)) {
          existing.prodotti.push(prodName);
        }
        if (row.bio) existing.bio = true;
        if (row.nichel_free) existing.nichelFree = true;
        if (row.bollino_comunale) existing.bollinoComunale = true;
      }
    }

    const list = Array.from(byFarm.values()).slice(0, 9);
    if (list.length === 0) {
      return { aziende: AZIENDE_FALLBACK, fonte: "fallback" };
    }

    return { aziende: list, fonte: "supabase" };
  } catch {
    return { aziende: AZIENDE_FALLBACK, fonte: "fallback" };
  }
}
