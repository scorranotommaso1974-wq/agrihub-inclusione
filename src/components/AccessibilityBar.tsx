"use client";

import { useAccessibility } from "@/context/AccessibilityContext";
import {
  Volume2,
  Pause,
  Play,
  Square,
  Sparkles,
  Type,
  Eye,
  GraduationCap,
  Sprout,
  Loader2,
} from "lucide-react";

export function AccessibilityBar() {
  const {
    level,
    calmMode,
    dyslexiaFont,
    textScale,
    speechRate,
    isSpeaking,
    isLoadingAudio,
    isPaused,
    setLevel,
    toggleCalmMode,
    toggleDyslexiaFont,
    cycleTextScale,
    toggleSpeechRate,
    speakMainPage,
    togglePauseSpeech,
    stopSpeech,
  } = useAccessibility();

  const textScaleLabel =
    textScale === "normal" ? "A" : textScale === "large" ? "A+" : "A++";

  return (
    <div
      role="region"
      aria-label="Barra di Accessibilità Cognitiva e Sensoriale"
      className="no-print border-b border-[#ded9cc] bg-[#efece2] text-[#1f2d26]"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
        {/* Selettore Livello Base / Avanzato */}
        <div
          className="inline-flex items-center rounded-lg border border-[#d6d0c0] bg-[#fbfaf6] p-0.5"
          role="group"
          aria-label="Scegli il livello di difficoltà dei contenuti"
        >
          <button
            type="button"
            onClick={() => setLevel("base")}
            aria-pressed={level === "base"}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-semibold transition-colors ${
              level === "base"
                ? "bg-[#2d5a47] text-white"
                : "text-[#4d5e55] hover:bg-[#efece2]"
            }`}
          >
            <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Base</span>
            <span className="hidden sm:inline font-normal opacity-90">(6–14 anni)</span>
          </button>
          <button
            type="button"
            onClick={() => setLevel("avanzato")}
            aria-pressed={level === "avanzato"}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-semibold transition-colors ${
              level === "avanzato"
                ? "bg-[#2d5a47] text-white"
                : "text-[#4d5e55] hover:bg-[#efece2]"
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Avanzato</span>
            <span className="hidden sm:inline font-normal opacity-90">(PCTO & Lavoro)</span>
          </button>
        </div>

        {/* Strumenti Sensoriali, Lettura Facile e Sintesi Vocale */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={toggleCalmMode}
            aria-pressed={calmMode}
            title="Disattiva animazioni e rende colori e immagini più morbidi"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-semibold transition-colors ${
              calmMode
                ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                : "border-[#d6d0c0] bg-[#fbfaf6] text-[#1f2d26] hover:bg-white"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Calma</span>
          </button>

          <button
            type="button"
            onClick={toggleDyslexiaFont}
            aria-pressed={dyslexiaFont}
            title="Aumenta spaziatura tra lettere e righe per una lettura più riposante"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-semibold transition-colors ${
              dyslexiaFont
                ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                : "border-[#d6d0c0] bg-[#fbfaf6] text-[#1f2d26] hover:bg-white"
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lettura Facile</span>
          </button>

          <button
            type="button"
            onClick={cycleTextScale}
            title="Cambia la dimensione del testo (Normale, Grande, Molto Grande)"
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-semibold transition-colors ${
              textScale !== "normal"
                ? "border-[#b87d3b] bg-[#f8efe3] text-[#6d4518]"
                : "border-[#d6d0c0] bg-[#fbfaf6] text-[#1f2d26] hover:bg-white"
            }`}
          >
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{textScaleLabel}</span>
          </button>

          {/* Controlli Sintesi Vocale Naturale */}
          <div className="inline-flex items-center gap-1 rounded-lg border border-[#d6d0c0] bg-[#fbfaf6] p-0.5">
            {isLoadingAudio ? (
              <button
                type="button"
                onClick={stopSpeech}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#3b6b82] px-2.5 py-1 font-semibold text-white"
              >
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Preparo voce...</span>
              </button>
            ) : !isSpeaking ? (
              <button
                type="button"
                onClick={speakMainPage}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#3b6b82] px-2.5 py-1 font-semibold text-white hover:bg-[#2f586b]"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ascolta</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={togglePauseSpeech}
                  className="inline-flex items-center gap-1 rounded-md bg-[#3b6b82] px-2 py-1 font-semibold text-white hover:bg-[#2f586b]"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Riprendi</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pausa</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={stopSpeech}
                  aria-label="Ferma lettura vocale"
                  className="inline-flex items-center rounded-md px-2 py-1 font-semibold text-[#4d5e55] hover:bg-[#efece2]"
                >
                  <Square className="h-3 w-3" aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={toggleSpeechRate}
              title="Velocità della voce: Calma (0.92x) o Normale (1.0x)"
              className="rounded-md px-2 py-1 font-medium text-[#4d5e55] hover:bg-[#efece2]"
            >
              {speechRate < 1 ? "Calma" : "1.0x"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
