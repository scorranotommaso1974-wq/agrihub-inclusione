"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient, isSupabaseClientConfigured } from "@/lib/supabase/client";
import { ShieldCheck, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nomeDocente, setNomeDocente] = useState("");
  const [istituto, setIstituto] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const configured = isSupabaseClientConfigured();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!configured) {
      setMessage({
        ok: false,
        text: "Configura NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local o su Vercel.",
      });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const supabase = createClient();

      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          setMessage({
            ok: false,
            text: "Credenziali non valide o email non ancora confermata.",
          });
        } else {
          router.push("/docenti");
          router.refresh();
        }
      } else if (mode === "signup") {
        if (password.length < 8) {
          setMessage({
            ok: false,
            text: "La password deve contenere almeno 8 caratteri.",
          });
          setLoading(false);
          return;
        }
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              nome_docente: nomeDocente.trim() || "Docente / Educatore",
              istituto: istituto.trim() || "Rete Agri-Hub Inclusione",
            },
          },
        });
        if (error) {
          setMessage({ ok: false, text: error.message });
        } else {
          setMessage({
            ok: true,
            text: "Account creato! Conferma la tua email (se richiesto) e accedi all'Area Docenti.",
          });
          setMode("login");
        }
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/login`,
        });
        if (error) {
          setMessage({ ok: false, text: error.message });
        } else {
          setMessage({
            ok: true,
            text: "Ti abbiamo inviato un link sicuro via email per reimpostare la password.",
          });
        }
      }
    } catch (err) {
      setMessage({
        ok: false,
        text:
          err instanceof Error
            ? err.message
            : "Errore durante l'autenticazione.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-[#ded9cc] bg-white p-7 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>Accesso Protetto · Supabase Auth</span>
        </div>

        <h1 className="font-editorial mt-2 text-2xl font-semibold text-[#1f2d26]">
          {mode === "login"
            ? "Area Docente / Educatore"
            : mode === "signup"
              ? "Crea Account Educatore"
              : "Recupero Password"}
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-[#4d5e55]">
          Puoi accedere con lo stesso account Supabase già attivo su Agri-Hub
          Pilota oppure registrare un nuovo profilo docente/educatore.
        </p>

        {!configured && (
          <div className="mt-4 rounded-xl border border-[#dfcca9] bg-[#fcf8f0] p-3 text-xs text-[#7b5120]">
            Supabase non è ancora configurato in questo ambiente locale.
            Imposta <code>NEXT_PUBLIC_SUPABASE_URL</code> e{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> su Vercel o in{" "}
            <code>.env.local</code>.
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "signup" && (
            <>
              <label className="block text-xs font-semibold text-[#1f2d26]">
                Nome e Cognome *
                <input
                  required
                  type="text"
                  value={nomeDocente}
                  onChange={(e) => setNomeDocente(e.target.value)}
                  placeholder="Es. Prof.ssa Anna Bianchi"
                  className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3.5 py-2.5 text-sm text-[#1f2d26] outline-none focus:border-[#2d5a47]"
                />
              </label>
              <label className="block text-xs font-semibold text-[#1f2d26]">
                Istituto o Associazione
                <input
                  type="text"
                  value={istituto}
                  onChange={(e) => setIstituto(e.target.value)}
                  placeholder="Es. ITE De Viti De Marco / Amici di Nico"
                  className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3.5 py-2.5 text-sm text-[#1f2d26] outline-none focus:border-[#2d5a47]"
                />
              </label>
            </>
          )}

          <label className="block text-xs font-semibold text-[#1f2d26]">
            Email *
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nome@scuola.it"
              className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3.5 py-2.5 text-sm text-[#1f2d26] outline-none focus:border-[#2d5a47]"
            />
          </label>

          {mode !== "reset" && (
            <label className="block text-xs font-semibold text-[#1f2d26]">
              Password *
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimo 8 caratteri"
                className="mt-1 w-full rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3.5 py-2.5 text-sm text-[#1f2d26] outline-none focus:border-[#2d5a47]"
              />
            </label>
          )}

          {message && (
            <div
              role="status"
              className={`rounded-xl border p-3 text-xs font-medium ${
                message.ok
                  ? "border-[#2d5a47] bg-[#edf4f0] text-[#1f4234]"
                  : "border-[#dfcca9] bg-[#fcf8f0] text-[#7b5120]"
              }`}
            >
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2d5a47] px-5 py-3 text-sm font-semibold text-white hover:bg-[#204335] disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>
              {mode === "login"
                ? "Accedi all'Area Docenti"
                : mode === "signup"
                  ? "Registrati"
                  : "Invia link di recupero"}
            </span>
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#efece2] pt-4 text-xs">
          {mode === "login" ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setMessage(null);
                }}
                className="font-semibold text-[#2d5a47] hover:underline"
              >
                Nuovo docente? Registrati
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("reset");
                  setMessage(null);
                }}
                className="text-[#4d5e55] hover:underline"
              >
                Password dimenticata?
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setMessage(null);
              }}
              className="font-semibold text-[#2d5a47] hover:underline"
            >
              Torna al login
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
