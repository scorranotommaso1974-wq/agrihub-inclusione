"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type {
  PrimaNotaRow,
  RichiestaInclusioneRow,
  SessioneEducativaRow,
} from "@/types/inclusione";
import {
  ShieldCheck,
  LogOut,
  NotebookPen,
  Calculator,
  Users,
  Printer,
  Plus,
  Loader2,
  Lock,
} from "lucide-react";

type TabDocenti = "diario" | "contabilita" | "adesioni" | "schede";
type SchedaPrintKey = "routine" | "sensi" | "bilancia";

export function DocentiClient({ userEmail }: { userEmail: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabDocenti>("diario");
  const [loading, setLoading] = useState(true);
  const [avvisoMigrazione, setAvvisoMigrazione] = useState(false);

  const [sessioni, setSessioni] = useState<SessioneEducativaRow[]>([]);
  const [primaNota, setPrimaNota] = useState<PrimaNotaRow[]>([]);
  const [adesioni, setAdesioni] = useState<RichiestaInclusioneRow[]>([]);

  // Form Diario Educativo (SOLO pseudonimi, zero diagnosi)
  const [pseudonimo, setPseudonimo] = useState("");
  const [modulo, setModulo] = useState<SessioneEducativaRow["modulo"]>("sensoriale");
  const [livello, setLivello] = useState<"base" | "avanzato">("base");
  const [autonomia, setAutonomia] = useState(3);
  const [benessere, setBenessere] = useState(4);
  const [nota, setNota] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; testo: string } | null>(null);

  // Schede A4 stampabili
  const [schedaAttiva, setSchedaAttiva] = useState<SchedaPrintKey>("routine");

  useEffect(() => {
    let active = true;
    fetch("/api/docenti")
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json.ok) return;
        setSessioni(json.sessioni ?? []);
        setPrimaNota(json.primaNota ?? []);
        setAdesioni(json.adesioni ?? []);
        setAvvisoMigrazione(Boolean(json.avvisoMigrazione));
      })
      .catch(() => {
        // Ignora errori rete iniziali
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  async function handleAddSessione(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/docenti", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pseudonimo_studente: pseudonimo,
          modulo,
          livello,
          autonomia,
          benessere_sensoriale: benessere,
          nota_educativa: nota,
        }),
      });
      const json = await res.json();
      if (res.ok && json.ok && json.sessione) {
        setSessioni((prev) => [json.sessione, ...prev]);
        setPseudonimo("");
        setNota("");
        setMsg({ ok: true, testo: "Osservazione salvata nel diario educativo." });
      } else {
        setMsg({
          ok: false,
          testo: json.error || "Impossibile salvare l'osservazione.",
        });
      }
    } catch {
      setMsg({ ok: false, testo: "Errore tecnico nel salvataggio." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Header Autenticato */}
      <header className="no-print flex flex-col justify-between gap-4 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Area Riservata · Docente / Educatore</span>
          </div>
          <h1 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26] sm:text-3xl">
            Spazio Coordinamento & Schede Classe
          </h1>
          <p className="mt-1 text-xs text-[#4d5e55]">
            Accesso attivo come <strong>{userEmail}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 self-start rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-4 py-2.5 text-xs font-semibold text-[#1f2d26] hover:bg-[#efece2] sm:self-center"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Esci</span>
        </button>
      </header>

      {/* Promemoria Privacy Minori */}
      <div className="no-print mt-5 flex items-start gap-2.5 rounded-2xl border border-[#cfe0d7] bg-[#edf4f0] p-4 text-xs text-[#1f4234]">
        <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>
          <strong>Tutela Privacy Minori (GDPR):</strong> utilizza sempre e solo{" "}
          <strong>sigle o pseudonimi</strong> (es. <em>Studente A1</em>,{" "}
          <em>Gruppo 2B</em>). Non inserire mai diagnosi cliniche o dati sanitari
          sensibili nelle note educative.
        </p>
      </div>

      {/* Tabs */}
      <div
        className="no-print mt-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Sezioni Area Docenti"
      >
        {[
          { id: "diario" as TabDocenti, label: `Diario Educativo (${sessioni.length})`, icon: NotebookPen },
          { id: "contabilita" as TabDocenti, label: `Contabilità (${primaNota.length})`, icon: Calculator },
          { id: "adesioni" as TabDocenti, label: `Adesioni Rete (${adesioni.length})`, icon: Users },
          { id: "schede" as TabDocenti, label: "Schede Visive A4", icon: Printer },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                tab === t.id
                  ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                  : "border-[#ded9cc] bg-white text-[#1f2d26] hover:bg-[#efece2]"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Diario Educativo */}
      {tab === "diario" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <section className="rounded-3xl border border-[#ded9cc] bg-white p-6 lg:col-span-5">
            <h2 className="font-editorial text-xl font-semibold text-[#1f2d26]">
              Nuova Osservazione
            </h2>
            {avvisoMigrazione && (
              <div className="mt-3 rounded-xl border border-[#dfcca9] bg-[#fcf8f0] p-3 text-xs text-[#7b5120]">
                Per salvare il diario educativo esegui prima{" "}
                <code>supabase/001_inclusione_extra.sql</code> nel SQL Editor di
                Supabase.
              </div>
            )}

            <form onSubmit={handleAddSessione} className="mt-4 space-y-3.5">
              <label className="block text-xs font-semibold text-[#1f2d26]">
                Sigla / Pseudonimo Studente o Gruppo *
                <input
                  required
                  value={pseudonimo}
                  onChange={(e) => setPseudonimo(e.target.value)}
                  placeholder="Es. Studente A1 oppure Gruppo 3C"
                  className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2 text-sm text-[#1f2d26]"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-semibold text-[#1f2d26]">
                  Modulo
                  <select
                    value={modulo}
                    onChange={(e) =>
                      setModulo(e.target.value as SessioneEducativaRow["modulo"])
                    }
                    className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2 text-sm text-[#1f2d26]"
                  >
                    <option value="sensoriale">Sensoriale</option>
                    <option value="contabilita">Contabilità</option>
                    <option value="agropia">Agropia</option>
                    <option value="radici">Progetto Radici</option>
                    <option value="altro">Altro</option>
                  </select>
                </label>

                <label className="block text-xs font-semibold text-[#1f2d26]">
                  Livello
                  <select
                    value={livello}
                    onChange={(e) =>
                      setLivello(e.target.value as "base" | "avanzato")
                    }
                    className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2 text-sm text-[#1f2d26]"
                  >
                    <option value="base">Base (6–14)</option>
                    <option value="avanzato">Avanzato (PCTO)</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-semibold text-[#1f2d26]">
                  Autonomia (1–5): <strong>{autonomia}</strong>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={autonomia}
                    onChange={(e) => setAutonomia(Number(e.target.value))}
                    className="mt-2 w-full accent-[#2d5a47]"
                  />
                </label>

                <label className="block text-xs font-semibold text-[#1f2d26]">
                  Benessere sensoriale (1–5): <strong>{benessere}</strong>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={benessere}
                    onChange={(e) => setBenessere(Number(e.target.value))}
                    className="mt-2 w-full accent-[#2d5a47]"
                  />
                </label>
              </div>

              <label className="block text-xs font-semibold text-[#1f2d26]">
                Nota educativa (punti di forza, preferenze, prossimi passi) *
                <textarea
                  required
                  rows={3}
                  value={nota}
                  onChange={(e) => setNota(e.target.value)}
                  placeholder="Es. Ha seguito tutti i 5 passi con serenità usando la Modalità Calma..."
                  className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2 text-sm text-[#1f2d26]"
                />
              </label>

              {msg && (
                <div
                  className={`rounded-xl border p-3 text-xs font-medium ${
                    msg.ok
                      ? "border-[#2d5a47] bg-[#edf4f0] text-[#1f4234]"
                      : "border-[#dfcca9] bg-[#fcf8f0] text-[#7b5120]"
                  }`}
                >
                  {msg.testo}
                </div>
              )}

              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2d5a47] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#204335] disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4" aria-hidden="true" />
                )}
                <span>Registra osservazione</span>
              </button>
            </form>
          </section>

          <section className="rounded-3xl border border-[#ded9cc] bg-white p-6 lg:col-span-7">
            <h2 className="font-editorial text-xl font-semibold text-[#1f2d26]">
              Ultime Osservazioni Registrate
            </h2>
            {loading ? (
              <p className="mt-4 text-sm text-[#4d5e55]">Caricamento in corso...</p>
            ) : sessioni.length === 0 ? (
              <p className="mt-4 rounded-2xl bg-[#f7f5ee] p-4 text-sm text-[#4d5e55]">
                Nessuna osservazione ancora registrata. Usa il modulo a sinistra
                per annotare i progressi della classe.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {sessioni.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-2xl border border-[#e3dfd2] bg-[#fbfaf6] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <strong className="text-sm text-[#1f2d26]">
                        {s.pseudonimo_studente}
                      </strong>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="rounded-md bg-[#edf4f0] px-2 py-0.5 font-semibold text-[#2d5a47] uppercase">
                          {s.modulo}
                        </span>
                        <span className="rounded-md bg-[#efece2] px-2 py-0.5 font-semibold text-[#4d5e55]">
                          Autonomia {s.autonomia}/5 · Calma {s.benessere_sensoriale}/5
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-[#2d3d35]">{s.nota_educativa}</p>
                    <p className="mt-2 text-xs text-[#5d6e65]">
                      {new Date(s.created_at).toLocaleDateString("it-IT")}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: Sessioni Contabilità (prima_nota) */}
      {tab === "contabilita" && (
        <section className="mt-6 rounded-3xl border border-[#ded9cc] bg-white p-6">
          <h2 className="font-editorial text-xl font-semibold text-[#1f2d26]">
            Ultime Registrazioni di Contabilità Facilitata (`prima_nota`)
          </h2>
          {primaNota.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-[#f7f5ee] p-4 text-sm text-[#4d5e55]">
              Nessuna registrazione recente trovata nella tabella <code>prima_nota</code>.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#ded9cc] text-xs text-[#4d5e55] uppercase">
                  <tr>
                    <th className="py-2 pr-4">Data</th>
                    <th className="py-2 pr-4">Studente / Sigla</th>
                    <th className="py-2 pr-4">Scenario</th>
                    <th className="py-2 pr-4">Conto</th>
                    <th className="py-2 pr-4 text-right">Dare (€)</th>
                    <th className="py-2 text-right">Avere (€)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efece2]">
                  {primaNota.map((row, idx) => (
                    <tr key={row.id ?? idx}>
                      <td className="py-2.5 pr-4 text-xs text-[#5d6e65]">
                        {row.data_operazione || "—"}
                      </td>
                      <td className="py-2.5 pr-4 font-semibold text-[#1f2d26]">
                        {row.ragazzo || "Laboratorio"}
                      </td>
                      <td className="py-2.5 pr-4 text-xs text-[#4d5e55]">
                        {row.scenario || "—"}
                      </td>
                      <td className="py-2.5 pr-4 text-[#1f2d26]">{row.conto || "—"}</td>
                      <td className="py-2.5 pr-4 text-right font-semibold text-[#2d5a47]">
                        {Number(row.dare || 0) > 0 ? Number(row.dare).toFixed(2) : "—"}
                      </td>
                      <td className="py-2.5 text-right font-semibold text-[#3b6b82]">
                        {Number(row.avere || 0) > 0 ? Number(row.avere).toFixed(2) : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: Adesioni Rete (richieste_inclusione) */}
      {tab === "adesioni" && (
        <section className="mt-6 rounded-3xl border border-[#ded9cc] bg-white p-6">
          <h2 className="font-editorial text-xl font-semibold text-[#1f2d26]">
            Adesioni Ricevute dalla Rete Territoriale (`richieste_inclusione`)
          </h2>
          {adesioni.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-[#f7f5ee] p-4 text-sm text-[#4d5e55]">
              Nessuna adesione ricevuta finora. Le nuove richieste inviate da{" "}
              <code>/rete</code> compariranno qui automaticamente.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {adesioni.map((a) => (
                <div
                  key={a.id}
                  className="rounded-2xl border border-[#e3dfd2] bg-[#fbfaf6] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <strong className="text-base text-[#1f2d26]">{a.nome}</strong>{" "}
                      <span className="text-xs text-[#5d6e65]">({a.email})</span>
                    </div>
                    <span className="rounded-lg bg-[#edf4f0] px-2.5 py-1 text-xs font-bold text-[#2d5a47]">
                      {a.ruolo}
                    </span>
                  </div>
                  {a.istituto && (
                    <p className="mt-1 text-xs font-semibold text-[#3b6b82]">
                      Ente / Istituto: {a.istituto}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-[#2d3d35]">{a.messaggio}</p>
                  <p className="mt-2 text-xs text-[#5d6e65]">
                    Ricevuta il {new Date(a.created_at).toLocaleDateString("it-IT")} · Stato:{" "}
                    {a.stato}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 4: Generatore Schede Visive A4 Stampabili */}
      {tab === "schede" && (
        <section className="mt-6 space-y-5">
          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ded9cc] bg-white p-4">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "routine" as SchedaPrintKey, label: "Routine 5 Passi in Campo" },
                { id: "sensi" as SchedaPrintKey, label: "Mappa dei 4 Sensi" },
                { id: "bilancia" as SchedaPrintKey, label: "Scheda Bilancia Dare/Avere" },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSchedaAttiva(s.id)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                    schedaAttiva === s.id
                      ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                      : "border-[#ded9cc] bg-[#f7f5ee] text-[#1f2d26]"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2d5a47] px-4 py-2 text-xs font-semibold text-white hover:bg-[#204335]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Stampa Scheda A4</span>
            </button>
          </div>

          <div className="print-card rounded-3xl border border-[#ded9cc] bg-white p-8">
            <div className="flex items-center justify-between border-b border-[#ded9cc] pb-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
                  Agri-Hub Inclusione Taviano · Scheda Visiva Stampabile
                </p>
                <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
                  {schedaAttiva === "routine"
                    ? "Routine Prevedibile: 5 Passi per Curare la Pianta"
                    : schedaAttiva === "sensi"
                      ? "Esplorazione Sensoriale dell'Orto Salentino"
                      : "Bilancia Visiva di Contabilità Facilitata"}
                </h2>
              </div>
              <div className="text-right text-xs text-[#4d5e55]">
                <p>Data: ____ / ____ / ______</p>
                <p className="mt-1">Gruppo / Sigla: _______________</p>
              </div>
            </div>

            {schedaAttiva === "routine" && (
              <ol className="mt-6 space-y-4">
                {[
                  "1. MI FERMO E OSSERVO — Guardo il colore delle foglie con calma.",
                  "2. TOCCO LA TERRA — Sento se la terra è asciutta o fresca.",
                  "3. DO ACQUA — Verso poca acqua vicino alle radici (solo se serve).",
                  "4. PULISCO INTORNO — Raccolgo le foglie secche nel secchio del verde.",
                  "5. RESPIRO E SEGNO — Metto la spunta: lavoro completato!",
                ].map((line) => (
                  <li
                    key={line}
                    className="flex items-center justify-between rounded-2xl border border-[#d6d0c0] p-4 text-base font-medium text-[#1f2d26]"
                  >
                    <span>{line}</span>
                    <span className="h-7 w-7 shrink-0 rounded-lg border-2 border-[#2d5a47]" />
                  </li>
                ))}
              </ol>
            )}

            {schedaAttiva === "sensi" && (
              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { titolo: "OLFATTO (Cosa profuma?)", spunto: "Rosmarino, terra bagnata, garofano, salvia..." },
                  { titolo: "TATTO (Come si sente?)", spunto: "Liscio, ruvido, morbido, fresco, tiepido..." },
                  { titolo: "UDITO (Cosa ascolto?)", spunto: "Vento tra le foglie, api, uccelli, silenzio..." },
                  { titolo: "VISTA (Quali colori vedo?)", spunto: "Verde salvia, ocra pietra, viola lavanda..." },
                ].map((box) => (
                  <div
                    key={box.titolo}
                    className="min-h-[150px] rounded-2xl border border-[#d6d0c0] p-4"
                  >
                    <h3 className="text-sm font-bold text-[#2d5a47]">{box.titolo}</h3>
                    <p className="mt-1 text-xs text-[#5d6e65]">{box.spunto}</p>
                    <div className="mt-6 space-y-5">
                      <div className="border-b border-dashed border-[#c8c1b0]" />
                      <div className="border-b border-dashed border-[#c8c1b0]" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {schedaAttiva === "bilancia" && (
              <div className="mt-6 space-y-5">
                <p className="rounded-xl bg-[#f7f5ee] p-3 text-sm text-[#1f2d26]">
                  <strong>Regola d&apos;oro:</strong> il totale della colonna{" "}
                  <strong>DARE (sinistra)</strong> deve essere uguale al totale della
                  colonna <strong>AVERE (destra)</strong>.
                </p>
                <div className="grid grid-cols-2 gap-5">
                  <div className="rounded-2xl border-2 border-[#2d5a47] p-5">
                    <h3 className="text-center text-sm font-bold text-[#2d5a47] uppercase">
                      DARE (Sinistra)
                    </h3>
                    <p className="mt-1 text-center text-xs text-[#4d5e55]">
                      Soldi che entrano / Acquisti
                    </p>
                    <div className="mt-6 space-y-6">
                      <div className="border-b border-dashed border-[#c8c1b0] pb-1 text-xs text-[#5d6e65]">
                        Conto: ___________________ € ______
                      </div>
                      <div className="border-b border-dashed border-[#c8c1b0] pb-1 text-xs text-[#5d6e65]">
                        Conto: ___________________ € ______
                      </div>
                      <p className="pt-2 font-bold text-[#1f2d26]">
                        TOTALE DARE: € __________
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border-2 border-[#3b6b82] p-5">
                    <h3 className="text-center text-sm font-bold text-[#3b6b82] uppercase">
                      AVERE (Destra)
                    </h3>
                    <p className="mt-1 text-center text-xs text-[#4d5e55]">
                      Vendite / Soldi che escono
                    </p>
                    <div className="mt-6 space-y-6">
                      <div className="border-b border-dashed border-[#c8c1b0] pb-1 text-xs text-[#5d6e65]">
                        Conto: ___________________ € ______
                      </div>
                      <div className="border-b border-dashed border-[#c8c1b0] pb-1 text-xs text-[#5d6e65]">
                        Conto: ___________________ € ______
                      </div>
                      <p className="pt-2 font-bold text-[#1f2d26]">
                        TOTALE AVERE: € __________
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
