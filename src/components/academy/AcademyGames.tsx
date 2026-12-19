"use client";

import { useState } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { DinoMurettiGame } from "@/components/academy/DinoMurettiGame";
import {
  GIOCO_CUSTODE_SCENARI,
  GIOCO_SEQUENZE,
  GIOCO_STAGIONI_ITEMS,
  STAGIONI_OPTIONS,
  type GameTabId,
  type StagioneId,
} from "@/data/academy-didattica";
import {
  Volume2,
  RotateCcw,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Sun,
  ListOrdered,
  ShieldCheck,
  ArrowRight,
  HeartHandshake,
  Gamepad2,
} from "lucide-react";

// Ordine deterministico mescolato (evita mismatch SSR/client e resta chiaro)
const SHUFFLED_INDICES = [2, 0, 3, 1];

export function AcademyGames({
  initialGame = "stagioni",
}: {
  initialGame?: GameTabId;
}) {
  const { speakText } = useAccessibility();
  const [activeGame, setActiveGame] = useState<GameTabId>(initialGame);

  /* ---- Stato Gioco 1: Semina la Stagione ---- */
  const [stagioneIdx, setStagioneIdx] = useState(0);
  const [stagioneFeedback, setStagioneFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [stagioneCompletati, setStagioneCompletati] = useState<string[]>([]);

  /* ---- Stato Gioco 2: Dal Seme al Piatto ---- */
  const [storiaIdx, setStoriaIdx] = useState(0);
  const [selectedStepIds, setSelectedStepIds] = useState<string[]>([]);
  const [sequenzaHint, setSequenzaHint] = useState<string | null>(null);
  const [sequenzaFeedback, setSequenzaFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  /* ---- Stato Gioco 3: Custode della Terra ---- */
  const [custodeIdx, setCustodeIdx] = useState(0);
  const [custodeFeedback, setCustodeFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [foglieGuadagnate, setFoglieGuadagnate] = useState<string[]>([]);

  /* ========================================================================
     HANDLERS GIOCO 1: SEMINA LA STAGIONE
     ======================================================================== */
  const currentStagioneItem = GIOCO_STAGIONI_ITEMS[stagioneIdx];
  const stagioniFinished =
    stagioneCompletati.length === GIOCO_STAGIONI_ITEMS.length;

  function handleSelectStagione(choice: StagioneId) {
    if (!currentStagioneItem) return;
    if (choice === currentStagioneItem.stagioneCorretta) {
      setStagioneFeedback({
        ok: true,
        text: currentStagioneItem.spiegazione,
      });
      if (!stagioneCompletati.includes(currentStagioneItem.id)) {
        setStagioneCompletati((prev) => [...prev, currentStagioneItem.id]);
      }
    } else {
      setStagioneFeedback({
        ok: false,
        text: `Quasi! Riprova con calma. Indizio: ${currentStagioneItem.indizio}`,
      });
    }
  }

  function handleNextStagione() {
    setStagioneFeedback(null);
    setStagioneIdx((prev) => (prev + 1) % GIOCO_STAGIONI_ITEMS.length);
  }

  function handleResetStagioni() {
    setStagioneIdx(0);
    setStagioneFeedback(null);
    setStagioneCompletati([]);
  }

  /* ========================================================================
     HANDLERS GIOCO 2: DAL SEME AL PIATTO
     ======================================================================== */
  const currentStoria = GIOCO_SEQUENZE[storiaIdx];
  const shuffledSteps = SHUFFLED_INDICES.map((i) => currentStoria.steps[i]);
  const sequenzaCompletata =
    selectedStepIds.length === currentStoria.steps.length;

  function handlePickStep(stepId: string) {
    if (selectedStepIds.includes(stepId)) return;
    const expectedOrder = selectedStepIds.length + 1;
    const picked = currentStoria.steps.find((s) => s.id === stepId);
    if (!picked) return;

    if (picked.ordineCorretto === expectedOrder) {
      const next = [...selectedStepIds, stepId];
      setSelectedStepIds(next);
      setSequenzaHint(null);
      if (next.length === currentStoria.steps.length) {
        setSequenzaFeedback({
          ok: true,
          text: `Fantastico! Hai completato "${currentStoria.titolo}" nell'ordine giusto.`,
        });
      } else {
        setSequenzaFeedback({
          ok: true,
          text: `Passo ${expectedOrder} giusto: "${picked.titolo}". Ora scegli il passo ${expectedOrder + 1}!`,
        });
      }
    } else {
      setSequenzaFeedback({
        ok: false,
        text: `Questo succede più tardi! Cerchiamo il passo numero ${expectedOrder}. Se vuoi, premi "Aiuto".`,
      });
    }
  }

  function handleSequenzaHint() {
    const expectedOrder = selectedStepIds.length + 1;
    const nextStep = currentStoria.steps.find(
      (s) => s.ordineCorretto === expectedOrder
    );
    if (nextStep) {
      const msg = `Aiuto per il passo ${expectedOrder}: cerca "${nextStep.titolo}" (${nextStep.emoji}).`;
      setSequenzaHint(msg);
    }
  }

  function handleChangeStoria(idx: number) {
    setStoriaIdx(idx);
    setSelectedStepIds([]);
    setSequenzaHint(null);
    setSequenzaFeedback(null);
  }

  /* ========================================================================
     HANDLERS GIOCO 3: CUSTODE DELLA TERRA
     ======================================================================== */
  const currentScenario = GIOCO_CUSTODE_SCENARI[custodeIdx];
  const custodeFinished =
    foglieGuadagnate.length === GIOCO_CUSTODE_SCENARI.length;

  function handleSelectCustodeOption(optionId: string) {
    const opt = currentScenario.opzioni.find((o) => o.id === optionId);
    if (!opt) return;
    setCustodeFeedback({ ok: opt.corretta, text: opt.feedback });
    if (opt.corretta && !foglieGuadagnate.includes(currentScenario.id)) {
      setFoglieGuadagnate((prev) => [...prev, currentScenario.id]);
    }
  }

  function handleNextCustode() {
    setCustodeFeedback(null);
    setCustodeIdx((prev) => (prev + 1) % GIOCO_CUSTODE_SCENARI.length);
  }

  function handleResetCustode() {
    setCustodeIdx(0);
    setCustodeFeedback(null);
    setFoglieGuadagnate([]);
  }

  return (
    <section
      className="mt-10 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8"
      aria-label="Giochi didattici inclusivi per scoprire la terra"
    >
      {/* Intestazione sezione giochi */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
            <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            <span>Giochini Didattici Inclusivi · Primaria & Medie</span>
          </div>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26] sm:text-3xl">
            Gioca con Calma e Diventa Amico della Terra
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">
            Giochi progettati per tutti, anche per studenti neurodivergenti
            (ASD, ADHD, DSA): <strong>nessun timer</strong>,{" "}
            <strong>nessuna penalità</strong>, pulsanti grandi senza
            trascinamento obbligatorio e lettura vocale su ogni scheda.
          </p>
        </div>

        {/* Badge rassicurante */}
        <div className="rounded-2xl border border-[#d6e4dc] bg-[#f4f9f6] px-4 py-2.5 text-xs font-medium text-[#2d5a47]">
          Senza fretta · Puoi riprovare quante volte vuoi
        </div>
      </div>

      {/* Selettore dei 4 giochi (uno alla volta per ridurre il sovraccarico visivo) */}
      <div
        className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        role="tablist"
        aria-label="Scegli un gioco didattico"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeGame === "stagioni"}
          onClick={() => setActiveGame("stagioni")}
          className={`flex min-h-[56px] items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
            activeGame === "stagioni"
              ? "border-[#2d5a47] bg-[#2d5a47] text-white"
              : "border-[#ded9cc] bg-[#fbfaf6] text-[#1f2d26] hover:bg-[#f2efe6]"
          }`}
        >
          <Sun className="h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold">1. Semina la Stagione</p>
            <p
              className={`text-xs ${
                activeGame === "stagioni" ? "text-[#d9ebe1]" : "text-[#5b6b62]"
              }`}
            >
              Primaria (6–10)
            </p>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeGame === "sequenze"}
          onClick={() => setActiveGame("sequenze")}
          className={`flex min-h-[56px] items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
            activeGame === "sequenze"
              ? "border-[#2d5a47] bg-[#2d5a47] text-white"
              : "border-[#ded9cc] bg-[#fbfaf6] text-[#1f2d26] hover:bg-[#f2efe6]"
          }`}
        >
          <ListOrdered className="h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold">2. Dal Seme al Piatto</p>
            <p
              className={`text-xs ${
                activeGame === "sequenze" ? "text-[#d9ebe1]" : "text-[#5b6b62]"
              }`}
            >
              Primaria & Medie
            </p>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeGame === "custode"}
          onClick={() => setActiveGame("custode")}
          className={`flex min-h-[56px] items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
            activeGame === "custode"
              ? "border-[#2d5a47] bg-[#2d5a47] text-white"
              : "border-[#ded9cc] bg-[#fbfaf6] text-[#1f2d26] hover:bg-[#f2efe6]"
          }`}
        >
          <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold">3. Custode della Terra</p>
            <p
              className={`text-xs ${
                activeGame === "custode" ? "text-[#d9ebe1]" : "text-[#5b6b62]"
              }`}
            >
              Medie & Primaria
            </p>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeGame === "dino_muretti"}
          onClick={() => setActiveGame("dino_muretti")}
          className={`flex min-h-[56px] items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
            activeGame === "dino_muretti"
              ? "border-[#2d5a47] bg-[#2d5a47] text-white"
              : "border-[#ded9cc] bg-[#fbfaf6] text-[#1f2d26] hover:bg-[#f2efe6]"
          }`}
        >
          <Gamepad2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold">4. Dino tra i Muretti</p>
            <p
              className={`text-xs ${
                activeGame === "dino_muretti"
                  ? "text-[#d9ebe1]"
                  : "text-[#5b6b62]"
              }`}
            >
              Platform Calmo 2D
            </p>
          </div>
        </button>
      </div>

      {/* ====================================================================
          PANNELLO GIOCO 1: SEMINA LA STAGIONE
          ==================================================================== */}
      {activeGame === "stagioni" && (
        <div
          role="tabpanel"
          className="mt-6 rounded-3xl border border-[#e3dfd2] bg-[#fbfaf6] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-lg bg-[#edf4f0] px-3 py-1 text-xs font-bold text-[#2d5a47]">
              Scheda {stagioneIdx + 1} di {GIOCO_STAGIONI_ITEMS.length} ·
              Completate: {stagioneCompletati.length}/
              {GIOCO_STAGIONI_ITEMS.length}
            </span>
            <button
              type="button"
              onClick={handleResetStagioni}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-white px-3 py-1.5 text-xs font-semibold text-[#4d5e55] hover:bg-[#f2efe6]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ricomincia</span>
            </button>
          </div>

          <div className="mt-5 rounded-2xl border border-[#ded9cc] bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#f7f5ee] text-3xl"
                  aria-hidden="true"
                >
                  {currentStagioneItem.emoji}
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#7b5120] uppercase">
                    In quale stagione succede?
                  </p>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-[#1f2d26]">
                    {currentStagioneItem.nome}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4d5e55]">
                    {currentStagioneItem.indizio}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  speakText(
                    `In quale stagione succede? ${currentStagioneItem.nome}. ${currentStagioneItem.indizio}`
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#3b6b82] bg-[#f4f8fa] px-3.5 py-2 text-xs font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ascolta</span>
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STAGIONI_OPTIONS.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => handleSelectStagione(st.id)}
                className={`flex min-h-[84px] flex-col items-start justify-center rounded-2xl border-2 p-4 text-left transition-colors hover:brightness-95 ${st.bgClass} ${st.borderClass}`}
              >
                <span className="text-2xl" aria-hidden="true">
                  {st.emoji}
                </span>
                <span className="mt-1 text-base font-bold text-[#1f2d26]">
                  {st.label}
                </span>
                <span className="mt-0.5 text-xs text-[#4d5e55]">
                  {st.indizio}
                </span>
              </button>
            ))}
          </div>

          {stagioneFeedback && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 ${
                stagioneFeedback.ok
                  ? "border-[#9ec4b0] bg-[#edf7f1] text-[#1f4535]"
                  : "border-[#e2cfa8] bg-[#fdf8ed] text-[#734d1d]"
              }`}
            >
              <div className="flex items-start gap-2.5 text-sm font-medium">
                {stagioneFeedback.ok ? (
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2d5a47]"
                    aria-hidden="true"
                  />
                ) : (
                  <HelpCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9c6927]"
                    aria-hidden="true"
                  />
                )}
                <p>{stagioneFeedback.text}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => speakText(stagioneFeedback.text)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-current/25 bg-white/80 px-3 py-1.5 text-xs font-semibold"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ascolta</span>
                </button>
                {stagioneFeedback.ok && (
                  <button
                    type="button"
                    onClick={handleNextStagione}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#2d5a47] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#204335]"
                  >
                    <span>Prossima scheda</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}

          {stagioniFinished && (
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#b7d6c5] bg-white p-4 text-sm font-semibold text-[#2d5a47]">
              <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                Complimenti! Hai scoperto tutte le {GIOCO_STAGIONI_ITEMS.length}{" "}
                stagioni della terra salentina!
              </span>
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
          PANNELLO GIOCO 2: DAL SEME AL PIATTO (TAP-TO-ORDER)
          ==================================================================== */}
      {activeGame === "sequenze" && (
        <div
          role="tabpanel"
          className="mt-6 rounded-3xl border border-[#e3dfd2] bg-[#fbfaf6] p-5 sm:p-6"
        >
          {/* Scelta della storia */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {GIOCO_SEQUENZE.map((storia, idx) => (
                <button
                  key={storia.id}
                  type="button"
                  onClick={() => handleChangeStoria(idx)}
                  aria-pressed={storiaIdx === idx}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                    storiaIdx === idx
                      ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                      : "border-[#ded9cc] bg-white text-[#1f2d26] hover:bg-[#f2efe6]"
                  }`}
                >
                  {storia.titolo}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleSequenzaHint}
                disabled={sequenzaCompletata}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#b87d3b] bg-[#fbf5ec] px-3 py-1.5 text-xs font-semibold text-[#7b5120] hover:bg-[#f6ecdf] disabled:opacity-50"
              >
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Aiuto</span>
              </button>
              <button
                type="button"
                onClick={() => handleChangeStoria(storiaIdx)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-white px-3 py-1.5 text-xs font-semibold text-[#4d5e55] hover:bg-[#f2efe6]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ricomincia</span>
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ded9cc] bg-white p-4">
            <div>
              <span className="text-xs font-bold text-[#2d5a47] uppercase">
                {currentStoria.fascia}
              </span>
              <h3 className="font-editorial text-lg font-semibold text-[#1f2d26]">
                {currentStoria.titolo}
              </h3>
              <p className="mt-0.5 text-sm text-[#4d5e55]">
                {currentStoria.intro}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakText(`${currentStoria.titolo}. ${currentStoria.intro}`)
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#3b6b82] bg-[#f4f8fa] px-3.5 py-2 text-xs font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
            >
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ascolta consegna</span>
            </button>
          </div>

          {/* Barra dei 4 passi ordinati */}
          <div className="mt-4 grid gap-2 sm:grid-cols-4">
            {[1, 2, 3, 4].map((slot) => {
              const stepId = selectedStepIds[slot - 1];
              const step = currentStoria.steps.find((s) => s.id === stepId);
              return (
                <div
                  key={slot}
                  className={`flex min-h-[76px] items-center gap-2.5 rounded-2xl border-2 border-dashed p-3 ${
                    step
                      ? "border-[#2d5a47] bg-[#edf7f1]"
                      : "border-[#d4cfc0] bg-white/70"
                  }`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2d5a47] text-xs font-bold text-white">
                    {slot}
                  </span>
                  {step ? (
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#1f2d26]">
                        {step.emoji} {step.titolo}
                      </p>
                    </div>
                  ) : (
                    <span className="text-xs text-[#6a7a71]">
                      Tocca il passo {slot}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Carte da toccare in ordine */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {shuffledSteps.map((step) => {
              const alreadyPicked = selectedStepIds.includes(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  disabled={alreadyPicked}
                  onClick={() => handlePickStep(step.id)}
                  className={`flex min-h-[82px] items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                    alreadyPicked
                      ? "border-[#b7d6c5] bg-[#edf7f1] opacity-60"
                      : "border-[#ded9cc] bg-white hover:border-[#2d5a47] hover:bg-[#f6faf7]"
                  }`}
                >
                  <span className="text-2xl" aria-hidden="true">
                    {step.emoji}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#1f2d26]">
                      {step.titolo}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4d5e55]">
                      {step.descrizione}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {sequenzaHint && (
            <p
              role="status"
              aria-live="polite"
              className="mt-4 rounded-2xl border border-[#dfcca9] bg-[#fcf8f0] p-3.5 text-xs font-semibold text-[#7b5120]"
            >
              {sequenzaHint}
            </p>
          )}

          {sequenzaFeedback && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 text-sm font-medium ${
                sequenzaFeedback.ok
                  ? "border-[#9ec4b0] bg-[#edf7f1] text-[#1f4535]"
                  : "border-[#e2cfa8] bg-[#fdf8ed] text-[#734d1d]"
              }`}
            >
              <p>{sequenzaFeedback.text}</p>
              <button
                type="button"
                onClick={() => speakText(sequenzaFeedback.text)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-current/25 bg-white/80 px-3 py-1.5 text-xs font-semibold"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ascolta</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
          PANNELLO GIOCO 3: CUSTODE DELLA TERRA (SCELTE CONSAPEVOLI)
          ==================================================================== */}
      {activeGame === "custode" && (
        <div
          role="tabpanel"
          className="mt-6 rounded-3xl border border-[#e3dfd2] bg-[#fbfaf6] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-lg bg-[#edf4f0] px-3 py-1 text-xs font-bold text-[#2d5a47]">
              Missione {custodeIdx + 1} di {GIOCO_CUSTODE_SCENARI.length} ·
              Foglie del Custode: {foglieGuadagnate.length}/
              {GIOCO_CUSTODE_SCENARI.length} 🌿
            </span>
            <button
              type="button"
              onClick={handleResetCustode}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-white px-3 py-1.5 text-xs font-semibold text-[#4d5e55] hover:bg-[#f2efe6]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ricomincia</span>
            </button>
          </div>

          <div className="mt-5 rounded-2xl border border-[#ded9cc] bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-[#f6ecdf] px-2.5 py-0.5 text-xs font-bold text-[#7b5120]">
                    {currentScenario.tema}
                  </span>
                  <span className="text-xs font-semibold text-[#5b6b62]">
                    {currentScenario.fascia}
                  </span>
                </div>
                <h3 className="font-editorial mt-2 text-lg font-semibold leading-snug text-[#1f2d26] sm:text-xl">
                  {currentScenario.situazione}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => speakText(currentScenario.situazione)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#3b6b82] bg-[#f4f8fa] px-3.5 py-2 text-xs font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ascolta domanda</span>
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {currentScenario.opzioni.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectCustodeOption(opt.id)}
                  className="flex min-h-[54px] w-full items-center justify-between gap-3 rounded-2xl border border-[#ded9cc] bg-[#fbfaf6] px-4 py-3.5 text-left text-sm font-medium text-[#1f2d26] transition-colors hover:border-[#2d5a47] hover:bg-[#edf4f0]"
                >
                  <span>{opt.testo}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#2d5a47]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>

          {custodeFeedback && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 ${
                custodeFeedback.ok
                  ? "border-[#9ec4b0] bg-[#edf7f1] text-[#1f4535]"
                  : "border-[#e2cfa8] bg-[#fdf8ed] text-[#734d1d]"
              }`}
            >
              <div className="flex items-start gap-2.5 text-sm font-medium">
                {custodeFeedback.ok ? (
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2d5a47]"
                    aria-hidden="true"
                  />
                ) : (
                  <HelpCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9c6927]"
                    aria-hidden="true"
                  />
                )}
                <p>{custodeFeedback.text}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => speakText(custodeFeedback.text)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-current/25 bg-white/80 px-3 py-1.5 text-xs font-semibold"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ascolta</span>
                </button>
                {custodeFeedback.ok && (
                  <button
                    type="button"
                    onClick={handleNextCustode}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#2d5a47] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#204335]"
                  >
                    <span>Prossima missione</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}

          {custodeFinished && (
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#b7d6c5] bg-white p-4 text-sm font-semibold text-[#2d5a47]">
              <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                Hai ottenuto tutte le {GIOCO_CUSTODE_SCENARI.length} Foglie del
                Custode della Terra! Grazie per prenderti cura del nostro
                territorio.
              </span>
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
          PANNELLO GIOCO 4: DINO TRA I MURETTI A SECCO (PLATFORM CALMO 2D)
          ==================================================================== */}
      {activeGame === "dino_muretti" && (
        <div role="tabpanel">
          <DinoMurettiGame />
        </div>
      )}
    </section>
  );
}
