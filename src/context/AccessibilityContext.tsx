"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
  useState,
} from "react";
import { usePathname } from "next/navigation";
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
  speechRate: 0.92,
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
          speechRate: parsed.speechRate === 1.0 ? 1.0 : 0.92,
        };
      }
    } catch {
      cachedPrefs = DEFAULT_PREFS;
    }
  }
  return cachedPrefs;
}

function updateStoredPrefs(
  updater: (prev: AccessibilityPrefs) => AccessibilityPrefs
) {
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

/**
 * Sceglie la voce italiana più naturale disponibile sul dispositivo
 * come fallback se la voce neurale server-side non è disponibile.
 */
function pickBestItalianBrowserVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return null;
  }
  const voices = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith("it"));
  if (voices.length === 0) return null;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    let score = 0;
    if (name.includes("natural") || name.includes("neural")) score += 50;
    if (name.includes("online")) score += 35;
    if (name.includes("google")) score += 30;
    if (name.includes("enhanced") || name.includes("premium") || name.includes("siri")) score += 30;
    if (name.includes("isabella") || name.includes("federica") || name.includes("alice")) score += 20;
    if (name.includes("elsa") && !name.includes("online")) score -= 10;
    return score;
  };

  voices.sort((a, b) => scoreVoice(b) - scoreVoice(a));
  return voices[0] ?? null;
}

interface AccessibilityContextValue extends AccessibilityPrefs {
  setLevel: (level: UserLevel) => void;
  toggleCalmMode: () => void;
  toggleDyslexiaFont: () => void;
  cycleTextScale: () => void;
  toggleSpeechRate: () => void;
  resetPrefs: () => void;
  isSpeaking: boolean;
  isLoadingAudio: boolean;
  isPaused: boolean;
  speechSupported: boolean;
  speakText: (text: string) => void;
  speakMainPage: () => void;
  togglePauseSpeech: () => void;
  stopSpeech: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(
  null
);

export function AccessibilityProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefs = useSyncExternalStore(
    subscribe,
    readPrefsFromStorage,
    () => DEFAULT_PREFS
  );

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const audioCacheRef = useRef<Map<string, string>>(new Map());

  const speechSupported = typeof window !== "undefined";

  // Sincronizza gli attributi CSS sulla radice <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.calm = prefs.calmMode ? "true" : "false";
    root.dataset.dsa = prefs.dyslexiaFont ? "true" : "false";
    root.dataset.text = prefs.textScale;
  }, [prefs.calmMode, prefs.dyslexiaFont, prefs.textScale]);

  // Aggiorna la velocità di riproduzione live se c'è un audio umano in ascolto
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = prefs.speechRate;
    }
  }, [prefs.speechRate]);

  // Pulizia audio e cache blob allo smontaggio
  useEffect(() => {
    const cache = audioCacheRef.current;
    return () => {
      abortRef.current?.abort();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, []);

  const pathname = usePathname();

  const stopSpeech = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsLoadingAudio(false);
    setIsSpeaking(false);
    setIsPaused(false);
  }, []);

  // Ferma la lettura vocale quando si cambia pagina
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [pathname, stopSpeech]);

  const speakWithBrowserFallback = useCallback(
    (clean: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = "it-IT";
      utterance.rate = prefs.speechRate;
      utterance.pitch = 1.0;

      const bestVoice = pickBestItalianBrowserVoice();
      if (bestVoice) {
        utterance.voice = bestVoice;
      }

      utterance.onstart = () => {
        setIsLoadingAudio(false);
        setIsSpeaking(true);
        setIsPaused(false);
      };
      utterance.onend = () => {
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        setIsPaused(false);
      };
      utterance.onerror = () => {
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        setIsPaused(false);
      };

      window.speechSynthesis.speak(utterance);
    },
    [prefs.speechRate]
  );

  const playBlobUrl = useCallback(
    (blobUrl: string) => {
      const audio = new Audio(blobUrl);
      audio.playbackRate = prefs.speechRate;
      audioRef.current = audio;

      audio.onplay = () => {
        setIsLoadingAudio(false);
        setIsSpeaking(true);
        setIsPaused(false);
      };
      audio.onended = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        audioRef.current = null;
      };
      audio.onerror = () => {
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        setIsPaused(false);
        audioRef.current = null;
      };

      audio.play().catch(() => {
        setIsLoadingAudio(false);
        setIsSpeaking(false);
      });
    },
    [prefs.speechRate]
  );

  const speakText = useCallback(
    (rawText: string) => {
      if (typeof window === "undefined") return;
      const clean = rawText.replace(/\s+/g, " ").trim().slice(0, 1600);
      if (!clean) return;

      // Ferma qualsiasi lettura precedente
      stopSpeech();

      const cacheKey = `${prefs.calmMode ? "calm" : "std"}:${clean}`;
      const cachedUrl = audioCacheRef.current.get(cacheKey);
      if (cachedUrl) {
        playBlobUrl(cachedUrl);
        return;
      }

      const controller = new AbortController();
      abortRef.current = controller;
      setIsLoadingAudio(true);

      fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: clean, calm: prefs.calmMode }),
        signal: controller.signal,
      })
        .then(async (res) => {
          if (!res.ok) {
            throw new Error("Fallback browser TTS");
          }
          const blob = await res.blob();
          if (controller.signal.aborted) return;
          const url = URL.createObjectURL(blob);
          audioCacheRef.current.set(cacheKey, url);
          playBlobUrl(url);
        })
        .catch((err) => {
          if (err?.name === "AbortError" || controller.signal.aborted) {
            setIsLoadingAudio(false);
            return;
          }
          // Fallback silenzioso alla voce italiana più naturale del dispositivo
          speakWithBrowserFallback(clean);
        });
    },
    [prefs.calmMode, playBlobUrl, speakWithBrowserFallback, stopSpeech]
  );

  const speakMainPage = useCallback(() => {
    if (typeof document === "undefined") return;
    const mainEl = document.getElementById("main-content");
    const text = mainEl?.innerText ?? document.body.innerText ?? "";
    speakText(text.slice(0, 1500));
  }, [speakText]);

  const togglePauseSpeech = useCallback(() => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play().catch(() => {});
        setIsPaused(false);
      } else {
        audioRef.current.pause();
        setIsPaused(true);
      }
      return;
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } else if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        setIsPaused(true);
      }
    }
  }, []);

  const setLevel = useCallback((level: UserLevel) => {
    updateStoredPrefs((prev) => ({ ...prev, level }));
  }, []);

  const toggleCalmMode = useCallback(() => {
    updateStoredPrefs((prev) => ({ ...prev, calmMode: !prev.calmMode }));
  }, []);

  const toggleDyslexiaFont = useCallback(() => {
    updateStoredPrefs((prev) => ({
      ...prev,
      dyslexiaFont: !prev.dyslexiaFont,
    }));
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
      speechRate: prev.speechRate === 0.92 ? 1.0 : 0.92,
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
        isLoadingAudio,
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
    throw new Error(
      "useAccessibility deve essere usato dentro AccessibilityProvider"
    );
  }
  return ctx;
}
