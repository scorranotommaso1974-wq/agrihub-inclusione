"use client";

import { useState } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import {
  AREE_RICERCA,
  FONTI_SCIENTIFICHE,
  type AreaTematicaRicerca,
} from "@/data/bibliografia";
import {
  BookOpen,
  ExternalLink,
  Copy,
  Check,
  Printer,
  Volume2,
  Search,
  ShieldCheck,
} from "lucide-react";

export function RicercaClient() {
  const { level, speakText } = useAccessibility();
  const isBase = level === "base";

  const [area, setArea] = useState<"tutte" | AreaTematicaRicerca>("tutte");
  const [query, setQuery] = useState("");
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const qNorm = query.trim().toLowerCase();
  const fontiFiltrate = FONTI_SCIENTIFICHE.filter((f) => {
    const matchArea = area === "tutte" || f.area === area;
    if (!matchArea) return false;
    if (!qNorm) return true;
    const hay =
      `${f.titolo} ${f.autori} ${f.rivistaOEnte} ${f.sintesiBase} ${f.sintesiAvanzata} ${f.implicazioneAgriHub} ${f.identificativo}`.toLowerCase();
    return hay.includes(qNorm);
  });

  async function handleCopyAll() {
    const text = [
      "AGRI-HUB INCLUSIONE TAVIANO — BIBLIOGRAFIA SCIENTIFICA VERIFICATA",
      "=================================================================",
      "",
      ...fontiFiltrate.map(
        (f, i) => `${i + 1}. [${f.areaLabel}] ${f.citazioneAccademica}`
      ),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2500);
    } catch {
      // Clipboard non disponibile: fallback stampa
      window.print();
    }
  }

  async function handleCopySingle(id: string, citazione: string) {
    try {
      await navigator.clipboard.writeText(citazione);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignora
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Intestazione */}
      <header className="max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
          Modulo 4 · Evidenze Scientifiche Peer-Reviewed & Normativa
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#1f2d26] sm:text-4xl">
          Ricerca Bibliografica & Benefici Scientifici
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4d5e55]">
          {isBase
            ? "Qui raccogliamo gli studi veri di medici, università e dell'Istituto Superiore di Sanità che spiegano perché la natura, i percorsi sensoriali e le tradizioni del proprio paese aiutano i ragazzi neurodivergenti a stare meglio."
            : "Rassegna ragionata di 9 fonti verificate (PubMed/PMC, Istituto Superiore di Sanità ISTISAN 20/17, NJAS, Architectural Science Review, MDPI Heritage, Frontiers, Legge 141/2015) pronte da consultare e citare in progetti scolastici, bandi PNRR, FSE+ e protocolli con ASL/USR."}
        </p>
      </header>

      {/* Banner garanzia integrità scientifica + pulsanti export */}
      <section className="no-print mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#cfe0d7] bg-[#edf4f0] p-5 md:flex-row md:items-center">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-[#2d5a47]"
            aria-hidden="true"
          />
          <p className="text-sm text-[#1f4234]">
            <strong>100% fonti reali verificate:</strong> ogni scheda include il
            link diretto alla pubblicazione ufficiale (DOI, PMCID, ISS o
            Normattiva) e la traduzione operativa in Agri-Hub Inclusione.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2d5a47] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#204335]"
          >
            {copiedAll ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Citazioni copiate!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Esporta Bibliografia ({fontiFiltrate.length})</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2d5a47] bg-white px-4 py-2.5 text-xs font-semibold text-[#2d5a47] hover:bg-[#f4f8f5]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Stampa A4 / PDF</span>
          </button>
        </div>
      </section>

      {/* Filtri Area Tematica + Ricerca */}
      <section className="no-print mt-6 space-y-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtra per area tematica">
          {AREE_RICERCA.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setArea(a.id)}
              aria-pressed={area === a.id}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                area === a.id
                  ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                  : "border-[#ded9cc] bg-white text-[#1f2d26] hover:bg-[#efece2]"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5d6e65]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca per parola chiave (es. autismo, ADHD, radici, ISS)..."
            aria-label="Cerca nella bibliografia scientifica"
            className="w-full rounded-xl border border-[#ded9cc] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1f2d26] outline-none focus:border-[#2d5a47]"
          />
        </div>
      </section>

      {/* Elenco Schede Scientifiche */}
      <section className="mt-8 space-y-5" aria-label="Risultati della bibliografia">
        {fontiFiltrate.length === 0 ? (
          <div className="rounded-2xl border border-[#ded9cc] bg-white p-8 text-center text-sm text-[#4d5e55]">
            Nessuno studio corrisponde alla ricerca attuale. Prova a selezionare &ldquo;Tutte le evidenze&rdquo;.
          </div>
        ) : (
          fontiFiltrate.map((f) => (
            <article
              key={f.id}
              className="print-card rounded-3xl border border-[#ded9cc] bg-white p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-[#edf4f0] px-2.5 py-1 text-xs font-bold text-[#2d5a47]">
                    {f.areaLabel}
                  </span>
                  <span className="rounded-lg bg-[#efece2] px-2.5 py-1 text-xs font-semibold text-[#4d5e55]">
                    {f.tipo} · {f.anno}
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#3b6b82]">
                  {f.identificativo}
                </span>
              </div>

              <h2 className="font-editorial mt-3 text-xl font-semibold text-[#1f2d26]">
                {f.titolo}
              </h2>
              <p className="mt-1 text-xs text-[#5d6e65]">
                {f.autori} — <em>{f.rivistaOEnte}</em>
              </p>

              {/* Sintesi adattata al livello Base / Avanzato */}
              <div className="mt-4 rounded-2xl bg-[#f7f5ee] p-4">
                <p className="text-sm leading-relaxed text-[#1f2d26]">
                  {isBase ? f.sintesiBase : f.sintesiAvanzata}
                </p>
              </div>

              {/* Applicazione concreta in Agri-Hub Inclusione */}
              <div className="mt-3 flex items-start gap-2 text-sm text-[#2d5a47]">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>
                  <strong>Come lo applichiamo a Taviano:</strong>{" "}
                  {f.implicazioneAgriHub}
                </p>
              </div>

              {/* Citazione pronta */}
              <div className="mt-4 rounded-xl border border-[#e6e1d4] bg-[#fbfaf6] p-3 text-xs text-[#4d5e55]">
                <span className="font-bold text-[#1f2d26]">Citazione APA: </span>
                {f.citazioneAccademica}
              </div>

              {/* Azioni */}
              <div className="no-print mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2d5a47] px-4 py-2 text-xs font-semibold text-white hover:bg-[#204335]"
                >
                  <span>Apri fonte ufficiale</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopySingle(f.id, f.citazioneAccademica)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-white px-3.5 py-2 text-xs font-semibold text-[#1f2d26] hover:bg-[#efece2]"
                >
                  {copiedId === f.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2d5a47]" aria-hidden="true" />
                      <span>Copiata</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copia citazione</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      `${f.titolo}. ${isBase ? f.sintesiBase : f.sintesiAvanzata}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#3b6b82] bg-[#f4f8fa] px-3.5 py-2 text-xs font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ascolta sintesi</span>
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
