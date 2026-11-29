"use client";

import { useEffect, useRef, useState } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { CONTI_FALLBACK, SCENARI_FALLBACK } from "@/data/contabilita-fallback";
import type {
  ContoContabile,
  RigaPartita,
  ScenarioContabile,
} from "@/types/inclusione";
import {
  Scale,
  Plus,
  Trash2,
  CheckCircle2,
  HelpCircle,
  Volume2,
  Printer,
  Send,
  Lightbulb,
  Loader2,
  Sparkles,
} from "lucide-react";

interface RegistrazioneCompletata {
  id: string;
  ora: string;
  scenario: string;
  dare: RigaPartita[];
  avere: RigaPartita[];
  totale: number;
  salvataDb: boolean;
}

export function ContabilitaClient() {
  const { level, speakText } = useAccessibility();
  const isBase = level === "base";

  const idCounter = useRef(1);
  const nextId = (prefix: string) => {
    idCounter.current += 1;
    return `${prefix}-${idCounter.current}`;
  };

  const [pianoId, setPianoId] = useState<string | number | null>(null);
  const [pianoNome, setPianoNome] = useState("Piano Didattico Agricolo Taviano");
  const [conti, setConti] = useState<ContoContabile[]>(CONTI_FALLBACK);
  const [scenari, setScenari] = useState<ScenarioContabile[]>(SCENARI_FALLBACK);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const [pseudonimo, setPseudonimo] = useState("");
  const [righeDare, setRigheDare] = useState<RigaPartita[]>([]);
  const [righeAvere, setRigheAvere] = useState<RigaPartita[]>([]);

  const [dareConto, setDareConto] = useState("101");
  const [dareImporto, setDareImporto] = useState("");
  const [avereConto, setAvereConto] = useState("401");
  const [avereImporto, setAvereImporto] = useState("");

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    tipo: "ok" | "guida";
    testo: string;
  } | null>(null);
  const [storico, setStorico] = useState<RegistrazioneCompletata[]>([]);

  // Tutor AI Empatico
  const [domandaTutor, setDomandaTutor] = useState("");
  const [loadingTutor, setLoadingTutor] = useState(false);
  const [messaggiTutor, setMessaggiTutor] = useState<
    { ruolo: "tutor" | "studente"; testo: string }[]
  >([
    {
      ruolo: "tutor",
      testo:
        "Ciao! Sono il tuo Tutor di Contabilità. Qui non ci sono voti né fretta: scegliamo insieme i conti un passo alla volta fino a mettere la bilancia in equilibrio.",
    },
  ]);

  useEffect(() => {
    let active = true;
    fetch("/api/contabilita")
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json.ok) return;
        if (json.pianoId !== undefined) setPianoId(json.pianoId);
        if (json.pianoNome) setPianoNome(json.pianoNome);
        if (Array.isArray(json.conti) && json.conti.length >= 3) {
          setConti(json.conti);
        }
        if (Array.isArray(json.scenari) && json.scenari.length > 0) {
          setScenari(json.scenari);
        }
      })
      .catch(() => {
        // Mantiene i dati fallback locali
      });
    return () => {
      active = false;
    };
  }, []);

  const contiVisibili = isBase
    ? conti.filter((c) => c.visibile_base).length >= 3
      ? conti.filter((c) => c.visibile_base)
      : conti.slice(0, 3)
    : conti;

  const scenariVisibili = isBase
    ? scenari.filter((s) => s.difficolta === "base").length > 0
      ? scenari.filter((s) => s.difficolta === "base")
      : scenari
    : scenari;

  const scenarioCorrente =
    scenariVisibili[scenarioIndex % scenariVisibili.length] ?? scenariVisibili[0];

  const totDare = righeDare.reduce((sum, r) => sum + r.importo, 0);
  const totAvere = righeAvere.reduce((sum, r) => sum + r.importo, 0);
  const diff = Math.round(Math.abs(totDare - totAvere) * 100) / 100;
  const inEquilibrio = totDare > 0 && diff < 0.01;

  function addRiga(lato: "dare" | "avere") {
    const codice = lato === "dare" ? dareConto : avereConto;
    const rawVal = lato === "dare" ? dareImporto : avereImporto;
    const importo = Number(rawVal.replace(",", "."));
    if (!Number.isFinite(importo) || importo <= 0) {
      setFeedback({
        tipo: "guida",
        testo: "Scrivi prima un importo maggiore di 0 € (esempio: 120).",
      });
      return;
    }

    const conto =
      contiVisibili.find((c) => c.codice === codice) ?? contiVisibili[0];
    if (!conto) return;

    const nuova: RigaPartita = {
      id: nextId(lato),
      contoCodice: conto.codice,
      contoNome: isBase ? conto.nome_breve : `${conto.codice} · ${conto.nome}`,
      importo: Math.round(importo * 100) / 100,
    };

    if (lato === "dare") {
      setRigheDare((prev) => [...prev, nuova]);
      setDareImporto("");
    } else {
      setRigheAvere((prev) => [...prev, nuova]);
      setAvereImporto("");
    }
    setFeedback(null);
  }

  function removeRiga(lato: "dare" | "avere", id: string) {
    if (lato === "dare") {
      setRigheDare((prev) => prev.filter((r) => r.id !== id));
    } else {
      setRigheAvere((prev) => prev.filter((r) => r.id !== id));
    }
  }

  async function handleSalvaRegistrazione() {
    if (!inEquilibrio) {
      setFeedback({
        tipo: "guida",
        testo: `Mancano ${diff.toFixed(2)} € nella colonna ${
          totDare > totAvere ? "Avere (destra)" : "Dare (sinistra)"
        } per mettere la bilancia in equilibrio. Puoi anche chiedere un aiuto al Tutor!`,
      });
      return;
    }

    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/contabilita", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pianoId,
          scenarioId: scenarioCorrente?.id,
          scenarioTitolo: scenarioCorrente?.titolo,
          pseudonimo: pseudonimo.trim() || "Studente Laboratorio",
          livello: level,
          dare: righeDare,
          avere: righeAvere,
        }),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        setFeedback({
          tipo: "guida",
          testo:
            json.error ||
            "Controlla che la bilancia sia in equilibrio e riprova con calma.",
        });
      } else {
        const nowLabel = new Date().toLocaleTimeString("it-IT", {
          hour: "2-digit",
          minute: "2-digit",
        });
        setStorico((prev) => [
          {
            id: nextId("reg"),
            ora: nowLabel,
            scenario: scenarioCorrente?.titolo || "Esercizio",
            dare: [...righeDare],
            avere: [...righeAvere],
            totale: totDare,
            salvataDb: Boolean(json.savedToDb),
          },
          ...prev,
        ]);
        setFeedback({
          tipo: "ok",
          testo:
            json.messaggio ||
            "Bravissimo! Bilancia in equilibrio e registrazione completata.",
        });
        setRigheDare([]);
        setRigheAvere([]);
        setShowHint(false);
      }
    } catch {
      setFeedback({
        tipo: "guida",
        testo: "Connessione momentaneamente occupata. Riprova tra un secondo.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleAskTutor(e: React.FormEvent) {
    e.preventDefault();
    const q = domandaTutor.trim();
    if (!q) return;

    setMessaggiTutor((prev) => [...prev, { ruolo: "studente", testo: q }]);
    setDomandaTutor("");
    setLoadingTutor(true);

    try {
      const res = await fetch("/api/contabilita/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domanda: q,
          scenarioTitolo: scenarioCorrente?.titolo,
          scenarioDescrizione: isBase
            ? scenarioCorrente?.descrizione_base
            : scenarioCorrente?.descrizione,
          totDare,
          totAvere,
          livello: level,
        }),
      });
      const json = await res.json();
      setMessaggiTutor((prev) => [
        ...prev,
        {
          ruolo: "tutor",
          testo:
            json.risposta ||
            "Proviamo insieme: controlla quale conto riceve i soldi e quale conto spiega il motivo.",
        },
      ]);
    } catch {
      setMessaggiTutor((prev) => [
        ...prev,
        {
          ruolo: "tutor",
          testo: "Sono qui con te! Prova a rileggere lo scenario con calma e guarda l'indizio.",
        },
      ]);
    } finally {
      setLoadingTutor(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Intestazione */}
      <header className="max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
          Modulo 2 · Autonomia Pratica & Partita Doppia Visiva
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#1f2d26] sm:text-4xl">
          Laboratorio Contabilità Facilitata
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4d5e55]">
          {isBase
            ? "Qui impariamo come funzionano i soldi di un piccolo orto usando una bilancia chiara. Nessun errore in rosso: quando i due piatti hanno lo stesso peso, la bilancia diventa verde!"
            : `Piano attivo: ${pianoNome}. Registra scenari agricoli reali di Taviano (vendite, IVA agricola, noleggio mezzi condivisi) con salvataggio su Supabase e stampa Mastrini.`}
        </p>
      </header>

      {/* Scelta Scenario Agricolo */}
      <section className="mt-8 rounded-3xl border border-[#ded9cc] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              Passo 1 · Scegli una situazione reale di Taviano
            </p>
            <h2 className="font-editorial mt-1 text-xl font-semibold text-[#1f2d26]">
              {scenarioCorrente?.titolo}
            </h2>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={pseudonimo}
              onChange={(e) => setPseudonimo(e.target.value)}
              placeholder="Codice gruppo facoltativo (es. Gruppo 2B)"
              aria-label="Codice gruppo facoltativo (non inserire nomi personali)"
              className="rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2 text-xs text-[#1f2d26] outline-none focus:border-[#2d5a47]"
            />
          </div>
        </div>

        {/* Bottoni scenari */}
        <div className="no-print mt-4 flex flex-wrap gap-2">
          {scenariVisibili.map((s, idx) => (
            <button
              key={String(s.id)}
              type="button"
              onClick={() => {
                setScenarioIndex(idx);
                setShowHint(false);
                setFeedback(null);
              }}
              aria-pressed={idx === scenarioIndex % scenariVisibili.length}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                idx === scenarioIndex % scenariVisibili.length
                  ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                  : "border-[#ded9cc] bg-[#f7f5ee] text-[#1f2d26] hover:bg-[#efece2]"
              }`}
            >
              {s.codice} · {s.titolo}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-[#e3dfd2] bg-[#f7f5ee] p-5">
          <p className="text-base leading-relaxed text-[#1f2d26]">
            {isBase
              ? scenarioCorrente?.descrizione_base
              : scenarioCorrente?.descrizione}
          </p>

          <div className="no-print mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                speakText(
                  `${scenarioCorrente?.titolo}. ${
                    isBase
                      ? scenarioCorrente?.descrizione_base
                      : scenarioCorrente?.descrizione
                  }`
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#3b6b82] bg-white px-3.5 py-2 text-xs font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
            >
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ascolta scenario</span>
            </button>

            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#b87d3b] bg-[#fbf5ec] px-3.5 py-2 text-xs font-semibold text-[#7b5120] hover:bg-[#f6ecdf]"
            >
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showHint ? "Nascondi indizio" : "Mostra un indizio gentile"}</span>
            </button>
          </div>

          {showHint && (
            <div className="mt-3 rounded-xl border border-[#e3c79e] bg-[#fbf5ec] p-3.5 text-sm text-[#6d4518]">
              <strong>Indizio:</strong> {scenarioCorrente?.hint}
            </div>
          )}
        </div>
      </section>

      {/* Bilancia Visiva + Colonne Dare / Avere + Tutor */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {/* Indicatore Bilancia Visiva (Verde Salvia = Pareggio, Ambra Morbida = In lavorazione) */}
          <section
            aria-live="polite"
            className={`rounded-3xl border p-6 ${
              inEquilibrio
                ? "border-[#2d5a47] bg-[#edf4f0]"
                : "border-[#dfcca9] bg-[#fcf8f0]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Scale
                  className={`h-6 w-6 ${
                    inEquilibrio ? "text-[#2d5a47]" : "text-[#b87d3b]"
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-base font-bold text-[#1f2d26]">
                    {inEquilibrio
                      ? "Bilancia in perfetto equilibrio!"
                      : totDare === 0 && totAvere === 0
                        ? "Bilancia pronta — aggiungi la prima riga"
                        : `Quasi fatto: differenza di ${diff.toFixed(2)} €`}
                  </h2>
                  <p className="text-xs text-[#4d5e55]">
                    Regola d&apos;oro: il totale di sinistra (Dare) deve essere uguale al totale di destra (Avere).
                  </p>
                </div>
              </div>
              {inEquilibrio && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2d5a47] px-3 py-1 text-xs font-semibold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pareggio</span>
                </span>
              )}
            </div>

            {/* Piatto Sinistro vs Piatto Destro */}
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white p-4 text-center border border-[#ded9cc]">
                <span className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
                  Totale DARE (Sinistra)
                </span>
                <p className="mt-1 text-2xl font-bold text-[#1f2d26]">
                  {totDare.toFixed(2)} €
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 text-center border border-[#ded9cc]">
                <span className="text-xs font-bold tracking-wider text-[#3b6b82] uppercase">
                  Totale AVERE (Destra)
                </span>
                <p className="mt-1 text-2xl font-bold text-[#1f2d26]">
                  {totAvere.toFixed(2)} €
                </p>
              </div>
            </div>
          </section>

          {/* Colonne Operative DARE e AVERE */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* DARE */}
            <div className="rounded-3xl border border-[#ded9cc] bg-white p-5">
              <h3 className="text-sm font-bold tracking-wider text-[#2d5a47] uppercase">
                Colonna DARE (Sinistra)
              </h3>
              <p className="mt-1 text-xs text-[#4d5e55]">
                Soldi che entrano in cassa/banca oppure costi di acquisto.
              </p>

              <div className="mt-4 space-y-3">
                <label className="block text-xs font-semibold text-[#1f2d26]">
                  Conto
                  <select
                    value={dareConto}
                    onChange={(e) => setDareConto(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2.5 text-sm text-[#1f2d26]"
                  >
                    {contiVisibili.map((c) => (
                      <option key={String(c.id)} value={c.codice}>
                        {isBase ? c.nome_breve : `${c.codice} · ${c.nome}`}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs font-semibold text-[#1f2d26]">
                  Importo (€)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={dareImporto}
                    onChange={(e) => setDareImporto(e.target.value)}
                    placeholder={`Es. ${scenarioCorrente?.importo_suggerito ?? 100}`}
                    className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2.5 text-sm text-[#1f2d26]"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => addRiga("dare")}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#2d5a47] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#204335]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Aggiungi in Dare</span>
                </button>
              </div>

              <ul className="mt-4 space-y-2">
                {righeDare.map((r) => (
                  <li
                    key={r.id}
                    className="flex items-center justify-between rounded-xl border border-[#e3dfd2] bg-[#f7f5ee] px-3.5 py-2.5 text-sm"
                  >
                    <span className="font-medium text-[#1f2d26]">{r.contoNome}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#2d5a47]">
                        {r.importo.toFixed(2)} €
                      </span>
                      <button
                        type="button"
                        onClick={() => removeRiga("dare", r.id)}
                        aria-label={`Rimuovi ${r.contoNome}`}
                        className="rounded-lg p-1 text-[#4d5e55] hover:bg-white"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* AVERE */}
            <div className="rounded-3xl border border-[#ded9cc] bg-white p-5">
              <h3 className="text-sm font-bold tracking-wider text-[#3b6b82] uppercase">
                Colonna AVERE (Destra)
              </h3>
              <p className="mt-1 text-xs text-[#4d5e55]">
                Vendite effettuate, soldi che escono o debiti verso fornitori.
              </p>

              <div className="mt-4 space-y-3">
                <label className="block text-xs font-semibold text-[#1f2d26]">
                  Conto
                  <select
                    value={avereConto}
                    onChange={(e) => setAvereConto(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2.5 text-sm text-[#1f2d26]"
                  >
                    {contiVisibili.map((c) => (
                      <option key={String(c.id)} value={c.codice}>
                        {isBase ? c.nome_breve : `${c.codice} · ${c.nome}`}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs font-semibold text-[#1f2d26]">
                  Importo (€)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={avereImporto}
                    onChange={(e) => setAvereImporto(e.target.value)}
                    placeholder={`Es. ${scenarioCorrente?.importo_suggerito ?? 100}`}
                    className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2.5 text-sm text-[#1f2d26]"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => addRiga("avere")}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#3b6b82] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2d5366]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Aggiungi in Avere</span>
                </button>
              </div>

              <ul className="mt-4 space-y-2">
                {righeAvere.map((r) => (
                  <li
                    key={r.id}
                    className="flex items-center justify-between rounded-xl border border-[#e3dfd2] bg-[#f7f5ee] px-3.5 py-2.5 text-sm"
                  >
                    <span className="font-medium text-[#1f2d26]">{r.contoNome}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#3b6b82]">
                        {r.importo.toFixed(2)} €
                      </span>
                      <button
                        type="button"
                        onClick={() => removeRiga("avere", r.id)}
                        aria-label={`Rimuovi ${r.contoNome}`}
                        className="rounded-lg p-1 text-[#4d5e55] hover:bg-white"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Feedback incoraggiante e pulsante Salva */}
          {feedback && (
            <div
              role="status"
              className={`rounded-2xl border p-4 text-sm font-medium ${
                feedback.tipo === "ok"
                  ? "border-[#2d5a47] bg-[#edf4f0] text-[#1f4234]"
                  : "border-[#dfcca9] bg-[#fcf8f0] text-[#7b5120]"
              }`}
            >
              {feedback.testo}
            </div>
          )}

          <div className="no-print flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={saving}
              onClick={handleSalvaRegistrazione}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2d5a47] px-6 py-3 text-sm font-semibold text-white hover:bg-[#204335] disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Salva registrazione in equilibrio</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-[#ded9cc] bg-white px-4 py-3 text-sm font-semibold text-[#1f2d26] hover:bg-[#efece2]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Stampa Mastrini / Riepilogo</span>
            </button>
          </div>
        </div>

        {/* Colonna Destra: Tutor AI Empatico */}
        <aside className="no-print flex flex-col justify-between rounded-3xl border border-[#ded9cc] bg-white p-5 lg:col-span-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#2d5a47]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Tutor AI Empatico</span>
            </div>
            <p className="mt-1 text-xs text-[#4d5e55]">
              Hai un dubbio? Scrivi qui: ti aiuto passo passo senza giudicare.
            </p>

            <div className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1">
              {messaggiTutor.map((m, i) => (
                <div
                  key={i}
                  className={`rounded-2xl p-3.5 text-sm leading-relaxed ${
                    m.ruolo === "tutor"
                      ? "bg-[#f4f8f5] text-[#1f2d26]"
                      : "ml-6 bg-[#efece2] text-[#1f2d26]"
                  }`}
                >
                  <p>{m.testo}</p>
                  {m.ruolo === "tutor" && (
                    <button
                      type="button"
                      onClick={() => speakText(m.testo)}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#3b6b82] hover:underline"
                    >
                      <Volume2 className="h-3 w-3" aria-hidden="true" />
                      <span>Ascolta</span>
                    </button>
                  )}
                </div>
              ))}
              {loadingTutor && (
                <div className="flex items-center gap-2 rounded-2xl bg-[#f4f8f5] p-3 text-xs text-[#2d5a47]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Sto preparando un consiglio chiaro...</span>
                </div>
              )}
            </div>
          </div>

          <form onSubmit={handleAskTutor} className="mt-4 space-y-2 border-t border-[#efece2] pt-4">
            <div className="flex flex-wrap gap-1.5">
              {[
                "Dove metto la Cassa?",
                "Perché non è in pareggio?",
              ].map((quick) => (
                <button
                  key={quick}
                  type="button"
                  onClick={() => setDomandaTutor(quick)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#f7f5ee] px-2.5 py-1 text-xs font-medium text-[#4d5e55] hover:bg-[#efece2]"
                >
                  <HelpCircle className="h-3 w-3" aria-hidden="true" />
                  <span>{quick}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={domandaTutor}
                onChange={(e) => setDomandaTutor(e.target.value)}
                placeholder="Chiedi al tutor..."
                aria-label="Scrivi una domanda al tutor"
                className="flex-1 rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2 text-sm text-[#1f2d26] outline-none focus:border-[#2d5a47]"
              />
              <button
                type="submit"
                disabled={loadingTutor}
                aria-label="Invia domanda"
                className="inline-flex items-center justify-center rounded-xl bg-[#2d5a47] px-3.5 py-2 text-white hover:bg-[#204335] disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </aside>
      </div>

      {/* Riepilogo Sessione & Mastrini Stampabili */}
      <section className="print-card mt-10 rounded-3xl border border-[#ded9cc] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-editorial text-xl font-semibold text-[#1f2d26]">
              Riepilogo di Sessione & Prima Nota
            </h2>
            <p className="text-xs text-[#4d5e55]">
              Pronto da stampare o consegnare al docente al termine dell&apos;attività.
            </p>
          </div>
          <span className="rounded-full bg-[#efece2] px-3 py-1 text-xs font-semibold text-[#2d5a47]">
            {storico.length} registrazioni completate
          </span>
        </div>

        {storico.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-[#f7f5ee] p-4 text-sm text-[#4d5e55]">
            Appena completi e salvi una bilancia in equilibrio, la tua registrazione comparirà ordinata qui sotto.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {storico.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#ded9cc] bg-[#fbfaf6] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <strong className="text-[#1f2d26]">{item.scenario}</strong>
                  <span className="text-xs text-[#4d5e55]">
                    Ore {item.ora} · Totale {item.totale.toFixed(2)} €{" "}
                    {item.salvataDb ? "· Salvata su DB" : ""}
                  </span>
                </div>
                <div className="mt-3 grid gap-3 text-xs sm:grid-cols-2">
                  <div>
                    <p className="font-bold text-[#2d5a47] uppercase">Dare</p>
                    {item.dare.map((d) => (
                      <p key={d.id} className="mt-1 text-[#1f2d26]">
                        {d.contoNome}: <strong>{d.importo.toFixed(2)} €</strong>
                      </p>
                    ))}
                  </div>
                  <div>
                    <p className="font-bold text-[#3b6b82] uppercase">Avere</p>
                    {item.avere.map((a) => (
                      <p key={a.id} className="mt-1 text-[#1f2d26]">
                        {a.contoNome}: <strong>{a.importo.toFixed(2)} €</strong>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
