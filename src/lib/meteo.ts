import type { MeteoCampoTaviano } from "@/types/inclusione";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

const TAVIANO_LAT = 40.0333;
const TAVIANO_LNG = 18.0667;

const WEATHER_DESC: Record<number, string> = {
  0: "Cielo sereno",
  1: "Prevalentemente sereno",
  2: "Parzialmente nuvoloso",
  3: "Nuvoloso",
  45: "Nebbia leggera",
  48: "Brina mattutina",
  51: "Pioggerella lieve",
  53: "Pioggerella moderata",
  61: "Pioggia debole",
  63: "Pioggia moderata",
  65: "Pioggia intensa",
  80: "Rovesci leggeri",
  95: "Temporale",
};

export async function fetchCondizioniCampoTaviano(): Promise<MeteoCampoTaviano> {
  const fallback: MeteoCampoTaviano = {
    localita: "Taviano (LE) — Basso Salento",
    temperatura: 21,
    umiditaAria: 62,
    pioggiaMm: 0,
    ventoMs: 2.8,
    descrizione: "Prevalentemente sereno",
    aggiornato: new Date().toISOString(),
    fonteSensore: "Open-Meteo Taviano",
    umiditaSuolo: null,
    colturaSensore: "Ulivo & Rosmarino del Salento",
  };

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${TAVIANO_LAT}&longitude=${TAVIANO_LNG}` +
      `&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code` +
      `&timezone=Europe%2FRome&wind_speed_unit=ms`;

    const res = await fetch(url, { next: { revalidate: 900 } });
    if (res.ok) {
      const json = await res.json();
      const c = json.current;
      if (c) {
        fallback.temperatura = Math.round(Number(c.temperature_2m ?? 21) * 10) / 10;
        fallback.umiditaAria = Math.round(Number(c.relative_humidity_2m ?? 62));
        fallback.pioggiaMm = Math.round(Number(c.precipitation ?? 0) * 10) / 10;
        fallback.ventoMs = Math.round(Number(c.wind_speed_10m ?? 2.8) * 10) / 10;
        fallback.descrizione =
          WEATHER_DESC[Number(c.weather_code)] ?? "Variabile mediterraneo";
        fallback.aggiornato = new Date().toISOString();
      }
    } else {
      fallback.fonteSensore = "Dati di riferimento offline (Open-Meteo non raggiungibile)";
    }
  } catch {
    fallback.fonteSensore = "Dati di riferimento offline (Open-Meteo non raggiungibile)";
  }

  // Arricchimento opzionale con sensori reali di campo dalla tabella Dati_Smart (se popolata)
  try {
    const sb = getSupabaseAdmin();
    if (sb) {
      const { data } = await sb
        .from("Dati_Smart")
        .select("*")
        .order("id", { ascending: false })
        .limit(1);

      if (data && data.length > 0) {
        const row = data[0] as Record<string, unknown>;
        const soil =
          row.umidita_suolo ?? row.umidita ?? row.soil_moisture ?? row.Umidita ?? null;
        const crop =
          row.coltura ?? row.pianta ?? row.Coltura ?? row.sensore ?? null;
        if (soil !== null && !Number.isNaN(Number(soil))) {
          fallback.umiditaSuolo = Math.round(Number(soil));
          fallback.fonteSensore = "Sensore IoT di campo (Dati_Smart) + Open-Meteo";
        }
        if (typeof crop === "string" && crop.trim().length > 0) {
          fallback.colturaSensore = crop.trim();
        }
      }
    }
  } catch {
    // Tabella Dati_Smart opzionale: fallback silenzioso a Open-Meteo
  }

  return fallback;
}
