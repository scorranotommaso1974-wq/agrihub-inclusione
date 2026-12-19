"use client";

import Script from "next/script";
import { useRef, useState } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { MetaQuestViewer } from "@/components/academy/MetaQuestViewer";
import { AcademyGames } from "@/components/academy/AcademyGames";
import {
  PILLOLE_DIDATTICHE,
  type FasciaScolastica,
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
} from "lucide-react";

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
  const { level, calmMode, speakText } = useAccessibility();
  const isBase = level === "base";

  const modelViewerRef = useRef<HTMLElement | null>(null);
  const [thinglinkTab, setThinglinkTab] = useState<"dino" | "api">("dino");
  const [arFeedback, setArFeedback] = useState<string | null>(null);
  const [fasciaFilter, setFasciaFilter] = useState<"tutte" | FasciaScolastica>(
    "tutte"
  );
  const [openVideoId, setOpenVideoId] = useState<string | null>(null);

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
      {/* Carica @google/model-viewer per 3D e AR WebXR nativo su Meta Quest e Smartphone */}
      <Script
        src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"
        type="module"
        strategy="afterInteractive"
      />

      {/* Intestazione */}
      <header className="max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
          Agri-Academy Junior & Esperienze AR / Meta Quest
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#1f2d26] sm:text-4xl">
          Esplora, Gioca e Impara in 3D con Dino, Rosy e l&apos;Ape Agritaly
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4d5e55]">
          {isBase
            ? "Qui trovi pillole semplici sulla terra, giochi tranquilli senza fretta, l'Ape in 3D che puoi portare nella tua stanza, le storie di Dino e Rosy e i tour a 360 gradi delle campagne di Taviano."
            : "Percorso didattico inclusivo per il primo ciclo (Primaria) e le Scuole Medie: pillole sul legame con la terra, mini-giochi accessibili per neurodivergenti, scenari ThingLink, modello 3D/AR WebXR compatibile con Meta Quest e video senza autoplay invasivo."}
        </p>
      </header>

      {/* 1. Pillole Didattiche sul Legame con la Terra (Primaria & Medie) */}
      <section className="mt-8" aria-label="Pillole didattiche sul legame con la terra">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#7b5120] uppercase">
              Pillole Didattiche · Legame con la Terra
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
              Scopri la Natura un Passo alla Volta
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filtra pillole per fascia scolastica"
          >
            {(
              [
                { id: "tutte", label: "Tutte le pillole" },
                { id: "primaria", label: "Primo Ciclo (Primaria)" },
                { id: "medie", label: "Scuole Medie" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={fasciaFilter === opt.id}
                onClick={() => setFasciaFilter(opt.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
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
            const isVideoOpen = openVideoId === pillola.id && Boolean(pillola.videoId);
            return (
              <article
                key={pillola.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#ded9cc] bg-white"
              >
                <div>
                  {/* Immagine illustrata o Pillola Video on-demand (zero autoplay) */}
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
                        {pillola.fasciaLabel}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-xl font-semibold text-[#1f2d26]">
                      {pillola.titolo}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">
                      {isBase ? pillola.testoBase : pillola.testoApprofondito}
                    </p>

                    <div className="mt-4 flex items-start gap-2 rounded-2xl border border-[#e6e2d6] bg-[#fbfaf6] p-3">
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

                <div className="flex flex-wrap items-center gap-2 p-6 pt-4">
                  <button
                    type="button"
                    onClick={() => speakText(pillola.audioText)}
                    className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-[#3b6b82] bg-[#f4f8fa] px-3.5 py-2 text-xs font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ascolta pillola</span>
                  </button>

                  {pillola.videoId && (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenVideoId(isVideoOpen ? null : pillola.id)
                      }
                      aria-pressed={isVideoOpen}
                      className={`inline-flex w-fit items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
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
                          <span>Guarda pillola video</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 1b. Giochini Didattici Inclusivi (Primaria & Medie, neurodivergenti-friendly) */}
      <AcademyGames />

      {/* 2. Modulo WebXR Meta Quest (360° Reale + Realtà Mista Passthrough) */}
      <div className="mt-10">
        <MetaQuestViewer />
      </div>

      {/* 3. Ape Agritaly 3D & Realtà Aumentata (model-viewer WebXR + Video ciliegie) */}
      <section className="mt-10 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#b87d3b] uppercase">
            <Box className="h-4 w-4" aria-hidden="true" />
            <span>Modello 3D Interattivo & AR · Area Kids & Scuole</span>
          </div>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
            Impara la Magia della Natura con l&apos;Ape Agritaly
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">
            Ruota l&apos;Ape 3D con il dito o il mouse, ascolta la sua storia con
            voce naturale oppure portala direttamente nella tua aula in Realtà
            Aumentata (su Meta Quest Browser, smartphone o tablet).
          </p>
        </div>

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
          {/* Modello 3D Ape su Supabase Storage */}
          <div className="rounded-3xl border border-[#e3dfd2] bg-[#fbfaf6] p-5">
            <div className="h-72 w-full sm:h-80">
              <model-viewer
                ref={modelViewerRef}
                src={BEE_MODEL_URL}
                alt="Modello 3D animato dell'Ape Agritaly"
                autoplay={!calmMode}
                animation-name="Fly"
                ar
                ar-modes="webxr scene-viewer quick-look"
                camera-controls
                auto-rotate={!calmMode}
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

            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => speakText(STORIA_APE)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2d5a47] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#204335]"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>Ascolta l&apos;Ape Agritaly</span>
              </button>

              <button
                type="button"
                onClick={handleActivateBeeAR}
                className="inline-flex items-center gap-2 rounded-xl border border-[#b87d3b] bg-[#fbf5ec] px-4 py-2.5 text-sm font-semibold text-[#7b5120] hover:bg-[#f6ecdf]"
              >
                <Box className="h-4 w-4" aria-hidden="true" />
                <span>Portami nella tua stanza (AR / Quest)</span>
              </button>
            </div>

            {arFeedback && (
              <p className="mt-3 rounded-xl border border-[#dfcca9] bg-[#fcf8f0] p-3 text-center text-xs text-[#7b5120]">
                {arFeedback}
              </p>
            )}
          </div>

          {/* Video Ciliegie (senza autoplay invasivo per rispetto sensoriale) */}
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
              Premi Play quando sei pronto: abbiamo disattivato l&apos;avvio
              automatico rumoroso così puoi guardare il video con i tuoi tempi.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Scenario Interattivo ThingLink (Dino + Apicoltura 360 + Versione Accessibile) */}
      <section className="mt-10 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Scenario Interattivo ThingLink</span>
            </div>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
              Esplora il Territorio Salentino con Dino
            </h2>
            <p className="mt-1 text-sm text-[#4d5e55]">
              Tocca i punti interattivi nell&apos;immagine per scoprire storie,
              piante e curiosità di Taviano.
            </p>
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
            src={thinglinkTab === "dino" ? THINGLINK_DINO_URL : THINGLINK_API_URL}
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

        <div className="mt-4 flex flex-wrap items-center gap-3">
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

      {/* 5. Il Tesoro di Dino e Rosy — Nuvole Rosa */}
      <section className="mt-10 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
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
                l&apos;arrivo della primavera e dei frutti buoni della nostra
                terra.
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
            <div className="overflow-hidden rounded-3xl border border-[#ded9cc] bg-[#f7f5ee]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://i.ibb.co/7tm3DHnV/Gemini-Generated-Image-ui1kedui1kedui1k.png"
                alt="Illustrazione di Dino e Rosy tra i peschi in fiore nel Salento"
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Gioco Interattivo LearningApps */}
      <section className="mt-10 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              <span>Laboratorio Gioco Interattivo</span>
            </div>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
              Gioca e Impara con LearningApps
            </h2>
          </div>
          <a
            href={LEARNINGAPPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-4 py-2 text-xs font-semibold text-[#1f2d26] hover:bg-[#efece2]"
          >
            <span>Apri a schermo intero</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-[#ded9cc] bg-[#fbfaf6]">
          <iframe
            src={LEARNINGAPPS_URL}
            title="Gioco interattivo educativo Agri-Academy su LearningApps"
            className="h-[540px] w-full border-0"
            loading="lazy"
            allowFullScreen
          />
        </div>
      </section>

      {/* 7. La TV dei Dino-Amici (3 Video YouTube da Academy.html) */}
      <section className="mt-10 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#3b6b82] uppercase">
          <Film className="h-4 w-4" aria-hidden="true" />
          <span>Videoteca Didattica</span>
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
    </div>
  );
}
