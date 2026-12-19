"use client";

import Script from "next/script";
import { useRef, useState, useSyncExternalStore } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { MetaQuestViewer } from "@/components/academy/MetaQuestViewer";
import { AcademyGames } from "@/components/academy/AcademyGames";
import {
  PILLOLE_DIDATTICHE,
  type FasciaScolastica,
  type GameTabId,
  type PillolaDidattica,
} from "@/data/academy-didattica";
import {
  Volume2,
  Compass,
  ExternalLink,
  Gamepad2,
  Film,
  Sparkles,
  Leaf,
  Flower2,
  Box,
  Sprout,
  Droplets,
  Sun,
  Bug,
  Utensils,
  Footprints,
  PlayCircle,
  X,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Pause,
  Play,
} from "lucide-react";

type AcademyRoom = "pillole" | "giochi" | "esplora" | "storie";
type RegistroEta = "primaria" | "medie";

const NOTEBOOK_STORAGE_KEY = "agrihub_academy_taccuino_v1";
const EMPTY_PILLS: string[] = [];
let cachedExplored: string[] = EMPTY_PILLS;
let notebookInitialized = false;
const notebookListeners = new Set<() => void>();

function readExploredFromStorage(): string[] {
  if (typeof window === "undefined") return EMPTY_PILLS;
  if (!notebookInitialized) {
    notebookInitialized = true;
    try {
      const raw = window.localStorage.getItem(NOTEBOOK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          cachedExplored = parsed.filter(
            (x): x is string => typeof x === "string"
          );
        }
      }
    } catch {
      cachedExplored = EMPTY_PILLS;
    }
  }
  return cachedExplored;
}

function subscribeNotebook(cb: () => void) {
  notebookListeners.add(cb);
  return () => {
    notebookListeners.delete(cb);
  };
}

function toggleExploredInStorage(pillId: string) {
  const current = readExploredFromStorage();
  const next = current.includes(pillId)
    ? current.filter((id) => id !== pillId)
    : [...current, pillId];
  cachedExplored = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(NOTEBOOK_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignora errori quota
    }
  }
  notebookListeners.forEach((l) => l());
}

function clearExploredInStorage() {
  cachedExplored = EMPTY_PILLS;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(NOTEBOOK_STORAGE_KEY);
    } catch {
      // Ignora errori
    }
  }
  notebookListeners.forEach((l) => l());
}

const BEE_MODEL_URL =
  "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/bee05Sml.glb";

const THINGLINK_DINO_URL =
  "https://www.thinglink.com/view/scenario/2116786981420663270";
const THINGLINK_DINO_A11Y_URL =
  "https://www.thinglink.com/view/scenario/2116786981420663270/accessibility";
const THINGLINK_API_URL =
  "https://www.thinglink.com/view/scene/2116618473818816998";
const LEARNINGAPPS_URL = "https://learningapps.org/watch?v=p930i4q4a26";

const VIDEO_DINO_AMICI = [
  {
    id: "JKOBJXJMIfg",
    titolo: "Storia 1 — Scopriamo la campagna insieme",
  },
  {
    id: "BG6GAbl3560",
    titolo: "Storia 2 — Amici della natura e delle stagioni",
  },
  {
    id: "FVkAG1s4H00",
    titolo: "Storia 3 — I frutti buoni del nostro territorio",
  },
];

const STORIA_APE =
  "Ciao! Guarda il video qui accanto: prima sugli alberi c'erano solo bellissimi fiori bianchi. Io ci sono volata sopra con calma, e grazie al mio lavoro di impollinazione e alla cura degli agricoltori di Taviano, quei fiori sono diventati ciliegie rosse e dolcissime. Vuoi aiutarmi a proteggere la natura?";

const STORIA_NUVOLE_ROSA =
  "Il Tesoro di Dino e Rosy: Nuvole Rosa. Una mattina di primavera Dino e Rosy camminarono lungo i muretti a secco del Salento e scoprirono i peschi in fiore. Sembravano tante nuvole rosa morbide appoggiate sui rami, pronte a trasformarsi in frutti profumati d'estate.";

function renderPillolaIcon(name: PillolaDidattica["iconName"]) {
  switch (name) {
    case "leaf":
      return <Leaf className="h-3.5 w-3.5" aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />;
    case "sprout":
      return <Sprout className="h-3.5 w-3.5" aria-hidden="true" />;
    case "droplets":
      return <Droplets className="h-3.5 w-3.5" aria-hidden="true" />;
    case "sun":
      return <Sun className="h-3.5 w-3.5" aria-hidden="true" />;
    case "flower":
      return <Flower2 className="h-3.5 w-3.5" aria-hidden="true" />;
    case "bug":
      return <Bug className="h-3.5 w-3.5" aria-hidden="true" />;
    case "utensils":
      return <Utensils className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

export function AcademyClient() {
  const { level, calmMode, dyslexiaFont, speakText, stopSpeech } =
    useAccessibility();

  const modelViewerRef = useRef<HTMLElement | null>(null);
  const [activeRoom, setActiveRoom] = useState<AcademyRoom>("pillole");
  const [registroEta, setRegistroEta] = useState<RegistroEta>(
    level === "avanzato" ? "medie" : "primaria"
  );
  const [fasciaFilter, setFasciaFilter] = useState<"tutte" | FasciaScolastica>(
    "tutte"
  );
  const [selectedGame, setSelectedGame] = useState<GameTabId>("stagioni");
  const [openVideoId, setOpenVideoId] = useState<string | null>(null);
  const [showTeacherGuide, setShowTeacherGuide] = useState(false);

  const exploredPills = useSyncExternalStore(
    subscribeNotebook,
    readExploredFromStorage,
    () => EMPTY_PILLS
  );

  // Zero autoplay anche per il modello 3D: parte fermo finché lo studente non clicca "Anima Ape"
  const [beeAnimated, setBeeAnimated] = useState(false);
  const [thinglinkTab, setThinglinkTab] = useState<"dino" | "api">("dino");
  const [arFeedback, setArFeedback] = useState<string | null>(null);

  const registroEffettivo: RegistroEta = dyslexiaFont
    ? "primaria"
    : registroEta;

  function handleSelectRoom(room: AcademyRoom) {
    stopSpeech();
    setActiveRoom(room);
  }

  function toggleExploredPill(pillId: string) {
    toggleExploredInStorage(pillId);
  }

  function handleOpenLinkedGame(gameId: GameTabId) {
    stopSpeech();
    setSelectedGame(gameId);
    setActiveRoom("giochi");
    window.scrollTo({ top: 0, behavior: calmMode ? "auto" : "smooth" });
  }

  const pilloleFiltrate = PILLOLE_DIDATTICHE.filter((p) => {
    if (fasciaFilter === "tutte") return true;
    return p.fascia === fasciaFilter || p.fascia === "entrambe";
  });

  function handleActivateBeeAR() {
    const mv = modelViewerRef.current as
      | (HTMLElement & { activateAR?: () => void })
      | null;
    if (mv && typeof mv.activateAR === "function") {
      try {
        mv.activateAR();
        setArFeedback(null);
        return;
      } catch {
        // Fallback informativo sotto
      }
    }
    setArFeedback(
      "Per portare l'Ape 3D nella tua stanza in Realtà Aumentata, apri questa pagina dal browser del visore Meta Quest oppure da uno smartphone/tablet compatibile AR."
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Carica @google/model-viewer solo quando serve o in background senza autoplay */}
      <Script
        src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"
        type="module"
        strategy="afterInteractive"
      />

      {/* Intestazione + Selettore Fascia d'Età Coerente */}
      <header className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
            Agri-Academy · Percorso Inclusivo (6–14 anni)
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#1f2d26] sm:text-4xl">
            Esplora, Gioca e Impara con la Terra — Una Cosa alla Volta
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#45554d]">
            {registroEffettivo === "primaria"
              ? "Scegli una sola attività alla volta con calma: pillole illustrate sulla terra, giochini senza timer, l'Ape 3D o le storie del Salento."
              : "Percorso modulare per la Scuola Secondaria di I grado: approfondimenti critici su suolo, acqua, filiera e biodiversità, laboratori interattivi e strumenti 3D senza sovraccarico sensoriale."}
          </p>
        </div>

        {/* Taccuino del Custode (feedback calmo e non competitivo) */}
        <div className="rounded-3xl border border-[#d6e4dc] bg-[#f4f9f6] p-4 sm:min-w-[260px]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold tracking-wide text-[#2d5a47] uppercase">
              Taccuino del Custode
            </p>
            {exploredPills.length > 0 && (
              <button
                type="button"
                onClick={clearExploredInStorage}
                className="rounded-lg border border-[#c7ddd0] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#2d5a47] hover:bg-[#edf4f0]"
              >
                Azzera
              </button>
            )}
          </div>
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="mt-1 text-sm font-semibold text-[#1f2d26]"
          >
            Pillole esplorate: {exploredPills.length} di{" "}
            {PILLOLE_DIDATTICHE.length}
          </p>
          <div
            className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#dcebe2]"
            role="progressbar"
            aria-valuenow={exploredPills.length}
            aria-valuemin={0}
            aria-valuemax={PILLOLE_DIDATTICHE.length}
            aria-label="Avanzamento pillole esplorate"
          >
            <div
              className="h-full rounded-full bg-[#2d5a47] transition-all"
              style={{
                width: `${Math.round(
                  (exploredPills.length / PILLOLE_DIDATTICHE.length) * 100
                )}%`,
              }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#4d5e55]">
            Nessuna gara o classifica: segna le schede man mano che le scopri.
          </p>
        </div>
      </header>

      {/* Barra rapida: Registro d'età + Guida Rapida per Docenti (30 sec) */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ded9cc] bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#4d5e55]">
            Stile dei testi:
          </span>
          <button
            type="button"
            aria-pressed={registroEta === "primaria"}
            onClick={() => {
              setRegistroEta("primaria");
              setFasciaFilter("primaria");
            }}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
              registroEta === "primaria"
                ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                : "border-[#ded9cc] bg-[#fbfaf6] text-[#1f2d26] hover:bg-[#f2efe6]"
            }`}
          >
            Primaria (6–10 anni)
          </button>
          <button
            type="button"
            aria-pressed={registroEta === "medie"}
            onClick={() => {
              setRegistroEta("medie");
              setFasciaFilter("medie");
            }}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
              registroEta === "medie"
                ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                : "border-[#ded9cc] bg-[#fbfaf6] text-[#1f2d26] hover:bg-[#f2efe6]"
            }`}
          >
            Scuole Medie (11–14 anni)
          </button>
        </div>

        <button
          type="button"
          aria-expanded={showTeacherGuide}
          onClick={() => setShowTeacherGuide((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#3b6b82] bg-[#f4f8fa] px-3.5 py-2 text-xs font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
        >
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
          <span>Guida rapida per Docenti & Educatori (30 sec)</span>
          {showTeacherGuide ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Pannello Guida Rapida per Docenti di Sostegno ed Educatori */}
      {showTeacherGuide && (
        <section
          className="mt-4 rounded-3xl border border-[#c8dce6] bg-[#f4f8fa] p-6"
          aria-label="Guida rapida per docenti ed educatori"
        >
          <h2 className="font-editorial text-xl font-semibold text-[#1f2d26]">
            Come usare Agri-Academy in classe o in laboratorio
          </h2>
          <p className="mt-1 text-sm text-[#3c525e]">
            Ogni sezione mostra <strong>una sola attività alla volta</strong>{" "}
            senza autoplay audio/video, per tutelare studenti sensibili agli
            stimoli (ASD, ADHD, DSA). Scegli sopra tra{" "}
            <strong>Primaria (6–10)</strong> e <strong>Medie (11–14)</strong>{" "}
            per adattare lessico e spunti di discussione.
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#c8dce6] text-[#2d5366]">
                  <th className="py-2 pr-3 font-bold">Pillola</th>
                  <th className="py-2 pr-3 font-bold">Fascia</th>
                  <th className="py-2 pr-3 font-bold">Tempo</th>
                  <th className="py-2 font-bold">Obiettivo didattico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dce8ee] text-[#1f2d26]">
                {PILLOLE_DIDATTICHE.map((p) => (
                  <tr key={p.id}>
                    <td className="py-2 pr-3 font-semibold">
                      {p.numero}. {p.categoria}
                    </td>
                    <td className="py-2 pr-3">{p.fasciaLabel}</td>
                    <td className="py-2 pr-3">{p.tempoStimato}</td>
                    <td className="py-2">{p.obiettivoDocente}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Navigazione "Una cosa alla volta" (4 stanze) */}
      <nav
        className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        aria-label="Scegli cosa fare adesso"
      >
        {(
          [
            {
              id: "pillole",
              title: "1. Pillole della Terra",
              sub: "8 schede illustrate + audio",
              icon: <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />,
            },
            {
              id: "giochi",
              title: "2. Giochini Calmi",
              sub: "3 giochi senza timer",
              icon: <Gamepad2 className="h-5 w-5 shrink-0" aria-hidden="true" />,
            },
            {
              id: "esplora",
              title: "3. Esplora 3D & 360°",
              sub: "Ape AR, Meta Quest, ThingLink",
              icon: <Compass className="h-5 w-5 shrink-0" aria-hidden="true" />,
            },
            {
              id: "storie",
              title: "4. Storie & Video",
              sub: "Racconto, TV e risorse extra",
              icon: <Film className="h-5 w-5 shrink-0" aria-hidden="true" />,
            },
          ] as const
        ).map((room) => {
          const active = activeRoom === room.id;
          return (
            <button
              key={room.id}
              type="button"
              aria-current={active ? "page" : undefined}
              onClick={() => handleSelectRoom(room.id)}
              className={`flex min-h-[64px] items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                active
                  ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                  : "border-[#ded9cc] bg-white text-[#1f2d26] hover:bg-[#f7f5ee]"
              }`}
            >
              {room.icon}
              <div>
                <p className="text-sm font-bold">{room.title}</p>
                <p
                  className={`text-xs ${
                    active ? "text-[#d9ebe1]" : "text-[#5b6b62]"
                  }`}
                >
                  {room.sub}
                </p>
              </div>
            </button>
          );
        })}
      </nav>

      {/* ====================================================================
          STANZA 1: PILLOLE DELLA TERRA
          ==================================================================== */}
      {activeRoom === "pillole" && (
        <section
          className="mt-8"
          aria-label="Pillole didattiche sul legame con la terra"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#7b5120] uppercase">
                Pillole Didattiche · Supporto Uniforme
              </p>
              <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
                Scopri la Natura un Passo alla Volta
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filtra pillole per fascia"
            >
              {(
                [
                  { id: "tutte", label: "Tutte (8)" },
                  { id: "primaria", label: "Primaria (6–10)" },
                  { id: "medie", label: "Medie (11–14)" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={fasciaFilter === opt.id}
                  onClick={() => setFasciaFilter(opt.id)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                    fasciaFilter === opt.id
                      ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                      : "border-[#ded9cc] bg-white text-[#1f2d26] hover:bg-[#f7f5ee]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {pilloleFiltrate.map((pillola) => {
              const isVideoOpen =
                openVideoId === pillola.id && Boolean(pillola.videoId);
              const isExplored = exploredPills.includes(pillola.id);
              const testoAttivo =
                registroEffettivo === "primaria"
                  ? pillola.testoPrimaria
                  : pillola.testoMedie;
              const audioAttivo =
                registroEffettivo === "primaria"
                  ? pillola.audioTextPrimaria
                  : pillola.audioTextMedie;

              return (
                <article
                  key={pillola.id}
                  className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#ded9cc] bg-white"
                >
                  <div>
                    {/* Immagine illustrata o Video on-demand (zero autoplay) */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#ece7da] bg-[#f7f5ee]">
                      {isVideoOpen && pillola.videoId ? (
                        <iframe
                          className="h-full w-full"
                          src={`https://www.youtube.com/embed/${pillola.videoId}`}
                          title={pillola.videoTitle ?? pillola.titolo}
                          loading="lazy"
                          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={pillola.imageUrl}
                          alt={pillola.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>

                    <div className="p-6 pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold ${pillola.accentBg} ${pillola.accentText}`}
                        >
                          {renderPillolaIcon(pillola.iconName)}
                          <span>
                            Pillola {pillola.numero} · {pillola.categoria}
                          </span>
                        </span>
                        <span className="rounded-lg border border-[#e5e1d5] bg-[#fbfaf6] px-2.5 py-0.5 text-[11px] font-semibold text-[#5b6b62]">
                          {pillola.fasciaLabel} · {pillola.tempoStimato}
                        </span>
                      </div>

                      <h3 className="font-editorial mt-3 text-xl font-semibold text-[#1f2d26]">
                        {pillola.titolo}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">
                        {testoAttivo}
                      </p>

                      {/* Spunto di discussione critica per le Scuole Medie */}
                      {registroEta === "medie" && (
                        <div className="mt-3 flex items-start gap-2 rounded-2xl border border-[#d6e4dc] bg-[#f4f9f6] p-3">
                          <MessageCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2d5a47]"
                            aria-hidden="true"
                          />
                          <p className="text-xs leading-relaxed text-[#244537]">
                            <strong>Spunto di discussione in classe:</strong>{" "}
                            {pillola.spuntoDiscussione}
                          </p>
                        </div>
                      )}

                      <div className="mt-3 flex items-start gap-2 rounded-2xl border border-[#e6e2d6] bg-[#fbfaf6] p-3">
                        <Footprints
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2d5a47]"
                          aria-hidden="true"
                        />
                        <p className="text-xs leading-relaxed text-[#33463d]">
                          <strong>Piccola sfida reale:</strong>{" "}
                          {pillola.sfidaPratica}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Azioni uniformi su tutte le 8 pillole */}
                  <div className="flex flex-wrap items-center gap-2 p-6 pt-4">
                    <button
                      type="button"
                      onClick={() => speakText(audioAttivo)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#3b6b82] bg-[#f4f8fa] px-3 py-2 text-xs font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ascolta</span>
                    </button>

                    {pillola.videoId ? (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenVideoId(isVideoOpen ? null : pillola.id)
                        }
                        aria-pressed={isVideoOpen}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
                          isVideoOpen
                            ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                            : "border-[#b87d3b] bg-[#fbf5ec] text-[#7b5120] hover:bg-[#f6ecdf]"
                        }`}
                      >
                        {isVideoOpen ? (
                          <>
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Chiudi video</span>
                          </>
                        ) : (
                          <>
                            <PlayCircle
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Guarda video</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          handleOpenLinkedGame(pillola.giocoCollegato)
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#b87d3b] bg-[#fbf5ec] px-3 py-2 text-xs font-semibold text-[#7b5120] hover:bg-[#f6ecdf]"
                      >
                        <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{pillola.giocoLabel}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      aria-pressed={isExplored}
                      onClick={() => toggleExploredPill(pillola.id)}
                      className={`ml-auto inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
                        isExplored
                          ? "border-[#2d5a47] bg-[#edf4f0] text-[#2d5a47]"
                          : "border-[#ded9cc] bg-[#fbfaf6] text-[#4d5e55] hover:bg-[#f2efe6]"
                      }`}
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>{isExplored ? "Esplorata" : "Segna letta"}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ====================================================================
          STANZA 2: GIOCHINI CALMI
          ==================================================================== */}
      {activeRoom === "giochi" && (
        <div className="mt-2">
          <AcademyGames key={selectedGame} initialGame={selectedGame} />
        </div>
      )}

      {/* ====================================================================
          STANZA 3: ESPLORA IN 3D & 360° (ZERO AUTOPLAY)
          ==================================================================== */}
      {activeRoom === "esplora" && (
        <div className="mt-8 space-y-10">
          {/* Ape Agritaly 3D & Realtà Aumentata */}
          <section className="rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#b87d3b] uppercase">
                <Box className="h-4 w-4" aria-hidden="true" />
                <span>Modello 3D Interattivo & AR · Zero Autoplay</span>
              </div>
              <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
                Impara la Magia della Natura con l&apos;Ape Agritaly
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">
                Il modello 3D parte fermo per rispettare la calma visiva. Ruota
                l&apos;Ape con il dito o il mouse, attiva il volo solo quando
                vuoi oppure portala in aula in Realtà Aumentata.
              </p>
            </div>

            <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-[#e3dfd2] bg-[#fbfaf6] p-5">
                <div className="h-72 w-full sm:h-80">
                  <model-viewer
                    ref={modelViewerRef}
                    src={BEE_MODEL_URL}
                    alt="Modello 3D dell'Ape Agritaly"
                    autoplay={beeAnimated && !calmMode}
                    animation-name="Fly"
                    ar
                    ar-modes="webxr scene-viewer quick-look"
                    camera-controls
                    auto-rotate={beeAnimated && !calmMode}
                    shadow-intensity="0.8"
                    shadow-softness="1"
                    environment-image="neutral"
                    exposure="1.25"
                    style={{
                      width: "100%",
                      height: "100%",
                      backgroundColor: "transparent",
                    }}
                  />
                </div>

                <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setBeeAnimated((prev) => !prev)}
                    aria-pressed={beeAnimated}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-white px-4 py-2 text-xs font-semibold text-[#1f2d26] hover:bg-[#f2efe6]"
                  >
                    {beeAnimated ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Ferma movimento</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Anima Ape</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => speakText(STORIA_APE)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#2d5a47] px-4 py-2 text-xs font-semibold text-white hover:bg-[#204335]"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ascolta l&apos;Ape</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleActivateBeeAR}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#b87d3b] bg-[#fbf5ec] px-4 py-2 text-xs font-semibold text-[#7b5120] hover:bg-[#f6ecdf]"
                  >
                    <Box className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Apri in AR / Quest</span>
                  </button>
                </div>

                {arFeedback && (
                  <p className="mt-3 rounded-xl border border-[#dfcca9] bg-[#fcf8f0] p-3 text-center text-xs text-[#7b5120]">
                    {arFeedback}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <div className="aspect-video overflow-hidden rounded-2xl border border-[#ded9cc] bg-[#efece2]">
                  <iframe
                    className="h-full w-full"
                    src="https://www.youtube.com/embed/2DjRrZNAIT0"
                    title="Video educativo: dai fiori bianchi alle ciliegie con l'Ape Agritaly"
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <p className="text-xs leading-relaxed text-[#4d5e55]">
                  Premi Play quando sei pronto: nessun audio o video parte mai
                  in automatico.
                </p>
              </div>
            </div>
          </section>

          {/* Modulo WebXR Meta Quest */}
          <MetaQuestViewer />

          {/* Scenario Interattivo ThingLink */}
          <section className="rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Scenario Interattivo ThingLink</span>
                </div>
                <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
                  Esplora il Territorio Salentino con Dino
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setThinglinkTab("dino")}
                  aria-pressed={thinglinkTab === "dino"}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                    thinglinkTab === "dino"
                      ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                      : "border-[#ded9cc] bg-[#f7f5ee] text-[#1f2d26]"
                  }`}
                >
                  Scenario di Dino
                </button>
                <button
                  type="button"
                  onClick={() => setThinglinkTab("api")}
                  aria-pressed={thinglinkTab === "api"}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                    thinglinkTab === "api"
                      ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                      : "border-[#ded9cc] bg-[#f7f5ee] text-[#1f2d26]"
                  }`}
                >
                  Tour 360° Apicoltura
                </button>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#ded9cc] bg-[#f7f5ee]">
              <iframe
                src={
                  thinglinkTab === "dino"
                    ? THINGLINK_DINO_URL
                    : THINGLINK_API_URL
                }
                title={
                  thinglinkTab === "dino"
                    ? "Scenario interattivo ThingLink: Esplora con Dino"
                    : "Tour 360 Apicoltura ThingLink"
                }
                className="h-[460px] w-full sm:h-[520px]"
                loading="lazy"
                allowFullScreen
              />
            </div>

            <div className="mt-4">
              <a
                href={THINGLINK_DINO_A11Y_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#2d5a47] bg-[#edf4f0] px-4 py-2 text-xs font-semibold text-[#2d5a47] hover:bg-[#dfece5]"
              >
                <span>Apri versione accessibile dello scenario</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      )}

      {/* ====================================================================
          STANZA 4: STORIE, VIDEO & RISORSE ESTERNE
          ==================================================================== */}
      {activeRoom === "storie" && (
        <div className="mt-8 space-y-10">
          {/* Il Tesoro di Dino e Rosy — Nuvole Rosa (immagine ospitata localmente) */}
          <section className="rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#b87d3b] uppercase">
                  <Flower2 className="h-4 w-4" aria-hidden="true" />
                  <span>Racconto Illustrato del Salento</span>
                </div>
                <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#1f2d26] sm:text-3xl">
                  Il Tesoro di Dino e Rosy: Nuvole Rosa
                </h2>
                <div className="mt-4 rounded-2xl border-l-4 border-[#b87d3b] bg-[#fbfaf6] p-5">
                  <p className="text-base leading-relaxed text-[#1f2d26]">
                    Dino e Rosy scoprirono i peschi in fiore nel Salento! Tante
                    nuvole rosa morbide tra i muretti a secco che annunciano
                    l&apos;arrivo della primavera e dei frutti buoni della
                    nostra terra.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakText(STORIA_NUVOLE_ROSA)}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#3b6b82] bg-[#f4f8fa] px-4 py-2.5 text-sm font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  <span>Ascolta la storia</span>
                </button>
              </div>

              <div className="lg:col-span-6">
                <figure className="overflow-hidden rounded-3xl border border-[#ded9cc] bg-[#f7f5ee]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/academy/nuvole-rosa.jpg"
                    alt="Illustrazione ad acquerello di peschi in fiore rosa lungo i muretti a secco del Salento in primavera"
                    loading="lazy"
                    className="h-auto w-full object-cover"
                  />
                  <figcaption className="border-t border-[#e5e1d5] bg-[#fbfaf6] px-4 py-2.5 text-xs text-[#4d5e55]">
                    Peschi in fiore lungo i muretti a secco salentini: i fiori
                    rosa di primavera preparano i frutti dell&apos;estate.
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* La TV dei Dino-Amici */}
          <section className="rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#3b6b82] uppercase">
              <Film className="h-4 w-4" aria-hidden="true" />
              <span>Videoteca Didattica · Senza Autoplay</span>
            </div>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
              La TV dei Dino-Amici
            </h2>
            <p className="mt-1 text-sm text-[#4d5e55]">
              Tre brevi video scelti per conoscere la campagna e la frutta del
              territorio con calma.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {VIDEO_DINO_AMICI.map((v) => (
                <div
                  key={v.id}
                  className="rounded-2xl border border-[#e3dfd2] bg-[#fbfaf6] p-3"
                >
                  <div className="aspect-video overflow-hidden rounded-xl bg-[#efece2]">
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube.com/embed/${v.id}`}
                      title={v.titolo}
                      loading="lazy"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <p className="mt-3 text-xs font-semibold text-[#1f2d26]">
                    {v.titolo}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Risorsa Esterna Opzionale: LearningApps */}
          <section className="rounded-3xl border border-[#ded9cc] bg-[#fbfaf6] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-wider text-[#5b6b62] uppercase">
                  Risorsa Esterna Opzionale
                </p>
                <h2 className="font-editorial mt-1 text-xl font-semibold text-[#1f2d26]">
                  Gioco aggiuntivo su LearningApps
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#4d5e55]">
                  Questa attività è ospitata su una piattaforma esterna e
                  potrebbe avere un livello di accessibilità diverso rispetto ai
                  nostri <strong>Giochini Calmi</strong> nativi.
                </p>
              </div>
              <a
                href={LEARNINGAPPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#2d5a47] bg-white px-4 py-2.5 text-xs font-semibold text-[#2d5a47] hover:bg-[#edf4f0]"
              >
                <span>Apri su LearningApps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
