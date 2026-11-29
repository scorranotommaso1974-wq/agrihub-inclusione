"use client";

import { useState } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import type { AziendaInclusiva } from "@/types/inclusione";
import {
  Users,
  MapPin,
  Sprout,
  CheckCircle2,
  Send,
  Loader2,
  Award,
  HeartHandshake,
} from "lucide-react";

const RUOLI = [
  "Scuola / Docente",
  "Famiglia",
  "Associazione / Ente Terzo Settore",
  "Azienda Agricola",
  "Comune / Ente Pubblico",
];

const PARTNER_TERRITORIO = [
  {
    nome: "Comune di Taviano",
    ruolo: "Ente Promotore & Mercati",
    desc: "Sostegno istituzionale al progetto pilota di inclusione e valorizzazione delle filiere ortofloricole locali.",
  },
  {
    nome: "ITE De Viti De Marco (Casarano)",
    ruolo: "Scuola Partner · PCTO & Contabilità",
    desc: "Collaborazione didattica sui laboratori di contabilità facilitata, educazione economica e Progetto Radici.",
  },
  {
    nome: "Amici di Nico (Matino)",
    ruolo: "Competenza Neurodivergenza & Autismo",
    desc: "Dialogo specialistico su autonomie, inclusione lavorativa e benessere sensoriale per ragazzi nello spettro autistico.",
  },
];

export function ReteClient({
  aziende,
  fonte,
}: {
  aziende: AziendaInclusiva[];
  fonte: "supabase" | "fallback";
}) {
  const { level } = useAccessibility();
  const isBase = level === "base";

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [ruolo, setRuolo] = useState(RUOLI[0]);
  const [istituto, setIstituto] = useState("");
  const [messaggio, setMessaggio] = useState("");
  const [loading, setLoading] = useState(false);
  const [esito, setEsito] = useState<{ ok: boolean; testo: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setEsito(null);

    try {
      const res = await fetch("/api/adesioni", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, ruolo, istituto, messaggio }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setEsito({
          ok: true,
          testo:
            json.messaggio ||
            "Grazie! Adesione inviata correttamente alla rete Agri-Hub Inclusione.",
        });
        setNome("");
        setEmail("");
        setIstituto("");
        setMessaggio("");
      } else {
        setEsito({
          ok: false,
          testo: json.error || "Controlla i campi e riprova.",
        });
      }
    } catch {
      setEsito({
        ok: false,
        testo: "Impossibile inviare il modulo in questo momento.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
          Modulo 5 · Comunità & Aziende Accoglienti del Salento
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#1f2d26] sm:text-4xl">
          Rete Aziende Inclusive & Adesioni
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4d5e55]">
          {isBase
            ? "Qui puoi vedere le aziende agricole e gli amici di Taviano che aprono le loro porte ai ragazzi e alle scuole, e scriverci per partecipare."
            : "Imprese agricole salentine collegate al database Agri-Hub, partner educativi del territorio e modulo ufficiale di adesione per scuole, famiglie, associazioni e aziende agricole (L. 141/2015)."}
        </p>
      </header>

      {/* Partner istituzionali ed educativi */}
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {PARTNER_TERRITORIO.map((p) => (
          <div
            key={p.nome}
            className="rounded-2xl border border-[#cfe0d7] bg-[#edf4f0] p-5"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-[#2d5a47] uppercase">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>{p.ruolo}</span>
            </div>
            <h2 className="font-editorial mt-2 text-lg font-semibold text-[#1f2d26]">
              {p.nome}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#2d3d35]">{p.desc}</p>
          </div>
        ))}
      </section>

      {/* Elenco Aziende Agricole della Rete */}
      <section className="mt-12" aria-labelledby="aziende-heading">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              Fattorie & Imprese del Territorio
            </p>
            <h2
              id="aziende-heading"
              className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]"
            >
              Aziende della Rete Agri-Hub Taviano
            </h2>
          </div>
          <span className="text-xs text-[#5d6e65]">
            {fonte === "supabase"
              ? "Elenco sincronizzato dal database Agri-Hub"
              : "Aziende pilota del territorio di Taviano"}
          </span>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aziende.map((az) => (
            <div
              key={az.nome}
              className="flex flex-col justify-between rounded-2xl border border-[#ded9cc] bg-white p-5"
            >
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {az.bollinoComunale && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#edf4f0] px-2 py-0.5 text-xs font-semibold text-[#2d5a47]">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      <span>Bollino Taviano</span>
                    </span>
                  )}
                  {az.bio && (
                    <span className="rounded-lg bg-[#f6ecdf] px-2 py-0.5 text-xs font-semibold text-[#7b5120]">
                      Bio
                    </span>
                  )}
                  {az.nichelFree && (
                    <span className="rounded-lg bg-[#e5eff4] px-2 py-0.5 text-xs font-semibold text-[#2d5366]">
                      Nichel Free
                    </span>
                  )}
                </div>

                <h3 className="font-editorial mt-3 text-lg font-semibold text-[#1f2d26]">
                  {az.nome}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#5d6e65]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{az.localita}</span>
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {az.prodotti.map((pr) => (
                    <span
                      key={pr}
                      className="rounded-lg bg-[#f7f5ee] px-2.5 py-1 text-xs text-[#2d3d35]"
                    >
                      {pr}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 border-t border-[#efece2] pt-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#2d5a47]">
                  <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{az.percorsi.join(" · ")}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modulo di Adesione collegato a public.richieste_inclusione */}
      <section
        id="adesione"
        className="mt-14 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8"
      >
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Unisciti al progetto pilota</span>
          </div>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
            Modulo di Adesione alla Rete Inclusiva
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">
            Sei una scuola, una famiglia, un&apos;associazione o un&apos;azienda
            agricola del Salento? Scrivici qui: la richiesta viene registrata in
            modo sicuro nell&apos;Area Docenti/Coordinatori.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="block text-xs font-semibold text-[#1f2d26]">
            Nome e Cognome *
            <input
              required
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Es. Prof.ssa Maria Rossi"
              className="mt-1.5 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3.5 py-2.5 text-sm text-[#1f2d26] outline-none focus:border-[#2d5a47]"
            />
          </label>

          <label className="block text-xs font-semibold text-[#1f2d26]">
            Email di contatto *
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nome@esempio.it"
              className="mt-1.5 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3.5 py-2.5 text-sm text-[#1f2d26] outline-none focus:border-[#2d5a47]"
            />
          </label>

          <label className="block text-xs font-semibold text-[#1f2d26]">
            Ruolo *
            <select
              value={ruolo}
              onChange={(e) => setRuolo(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3.5 py-2.5 text-sm text-[#1f2d26] outline-none focus:border-[#2d5a47]"
            >
              {RUOLI.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-xs font-semibold text-[#1f2d26]">
            Scuola, Associazione o Azienda (opzionale)
            <input
              type="text"
              value={istituto}
              onChange={(e) => setIstituto(e.target.value)}
              placeholder="Es. ITE De Viti De Marco / Azienda Agricola..."
              className="mt-1.5 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3.5 py-2.5 text-sm text-[#1f2d26] outline-none focus:border-[#2d5a47]"
            />
          </label>

          <label className="block text-xs font-semibold text-[#1f2d26] md:col-span-2">
            Come vorresti partecipare? *
            <textarea
              required
              rows={4}
              value={messaggio}
              onChange={(e) => setMessaggio(e.target.value)}
              placeholder="Raccontaci brevemente il percorso o laboratorio che ti interessa (visite sensoriali, PCTO, contabilità facilitata, Agropia...)"
              className="mt-1.5 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3.5 py-2.5 text-sm text-[#1f2d26] outline-none focus:border-[#2d5a47]"
            />
          </label>

          {esito && (
            <div
              role="status"
              className={`rounded-2xl border p-4 text-sm font-medium md:col-span-2 ${
                esito.ok
                  ? "border-[#2d5a47] bg-[#edf4f0] text-[#1f4234]"
                  : "border-[#dfcca9] bg-[#fcf8f0] text-[#7b5120]"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {esito.ok && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
                <span>{esito.testo}</span>
              </span>
            </div>
          )}

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2d5a47] px-6 py-3 text-sm font-semibold text-white hover:bg-[#204335] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Invia adesione alla rete</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
