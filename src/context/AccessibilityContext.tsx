"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  useState,
} from "react";
import type { TextScale, UserLevel } from "@/types/inclusione";

export interface AccessibilityPrefs {
  level: UserLevel;
  calmMode: boolean;
  dyslexiaFont: boolean;
  textScale: TextScale;
  speechRate: number;
}

const DEFAULT_PREFS: AccessibilityPrefs = {
  level: "base",
  calmMode: false,
  dyslexiaFont: false,
  textScale: "normal",
  speechRate: 0.82,
};

const STORAGE_KEY = "agrihub_inclusione_a11y_v1";

let cachedPrefs: AccessibilityPrefs = DEFAULT_PREFS;
let initializedFromStorage = false;
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((l) => l());
}

function readPrefsFromStorage(): AccessibilityPrefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  if (!initializedFromStorage) {
    initializedFromStorage = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AccessibilityPrefs>;
        cachedPrefs = {
          level: parsed.level === "avanzato" ? "avanzato" : "base",
          calmMode: Boolean(parsed.calmMode),
          dyslexiaFont: Boolean(parsed.dyslexiaFont),
          textScale:
            parsed.textScale === "large" || parsed.textScale === "xlarge"
              ? parsed.textScale
              : "normal",
          speechRate: parsed.speechRate === 1.0 ? 1.0 : 0.82,
        };
      }
    } catch {
      cachedPrefs = DEFAULT_PREFS;
    }
  }
  return cachedPrefs;
}

function updateStoredPrefs(updater: (prev: AccessibilityPrefs) => AccessibilityPrefs) {
  const current = readPrefsFromStorage();
  const next = updater(current);
  cachedPrefs = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignora errori quota localStorage
    }
  }
  emitChange();
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

interface AccessibilityContextValue extends AccessibilityPrefs {
  setLevel: (level: UserLevel) => void;
  toggleCalmMode: () => void;
  toggleDyslexiaFont: () => void;
  cycleTextScale: () => void;
  toggleSpeechRate: () => void;
  resetPrefs: () => void;
  isSpeaking: boolean;
  isPaused: boolean;
  speechSupported: boolean;
  speakText: (text: string) => void;
  speakMainPage: () => void;
  togglePauseSpeech: () => void;
  stopSpeech: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const prefs = useSyncExternalStore(
    subscribe,
    readPrefsFromStorage,
    () => DEFAULT_PREFS
  );

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const speechSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  // Sincronizza gli attributi CSS sulla radice <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.calm = prefs.calmMode ? "true" : "false";
    root.dataset.dsa = prefs.dyslexiaFont ? "true" : "false";
    root.dataset.text = prefs.textScale;
  }, [prefs.calmMode, prefs.dyslexiaFont, prefs.textScale]);

  // Pulizia sintesi vocale allo smontaggio
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
  }, []);

  const speakText = useCallback(
    (rawText: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      const clean = rawText.replace(/\s+/g, " ").trim();
      if (!clean) return;

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = "it-IT";
      utterance.rate = prefs.speechRate;
      utterance.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const italianVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith("it")) ?? null;
      if (italianVoice) {
        utterance.voice = italianVoice;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };

      window.speechSynthesis.speak(utterance);
    },
    [prefs.speechRate]
  );

  const speakMainPage = useCallback(() => {
    if (typeof document === "undefined") return;
    const mainEl = document.getElementById("main-content");
    const text = mainEl?.innerText ?? document.body.innerText ?? "";
    speakText(text.slice(0, 4500));
  }, [speakText]);

  const togglePauseSpeech = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, []);

  const setLevel = useCallback((level: UserLevel) => {
    updateStoredPrefs((prev) => ({ ...prev, level }));
  }, []);

  const toggleCalmMode = useCallback(() => {
    updateStoredPrefs((prev) => ({ ...prev, calmMode: !prev.calmMode }));
  }, []);

  const toggleDyslexiaFont = useCallback(() => {
    updateStoredPrefs((prev) => ({ ...prev, dyslexiaFont: !prev.dyslexiaFont }));
  }, []);

  const cycleTextScale = useCallback(() => {
    updateStoredPrefs((prev) => ({
      ...prev,
      textScale:
        prev.textScale === "normal"
          ? "large"
          : prev.textScale === "large"
            ? "xlarge"
            : "normal",
    }));
  }, []);

  const toggleSpeechRate = useCallback(() => {
    updateStoredPrefs((prev) => ({
      ...prev,
      speechRate: prev.speechRate === 0.82 ? 1.0 : 0.82,
    }));
  }, []);

  const resetPrefs = useCallback(() => {
    updateStoredPrefs(() => DEFAULT_PREFS);
    stopSpeech();
  }, [stopSpeech]);

  return (
    <AccessibilityContext.Provider
      value={{
        ...prefs,
        setLevel,
        toggleCalmMode,
        toggleDyslexiaFont,
        cycleTextScale,
        toggleSpeechRate,
        resetPrefs,
        isSpeaking,
        isPaused,
        speechSupported,
        speakText,
        speakMainPage,
        togglePauseSpeech,
        stopSpeech,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error("useAccessibility deve essere usato dentro AccessibilityProvider");
  }
  return ctx;
}
