"use client";

import { useEffect, useRef, useState } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  Gauge,
} from "lucide-react";

interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "ground" | "muretto";
}

interface Collectible {
  id: string;
  x: number;
  y: number;
  emoji: string;
  label: string;
  fact: string;
  collected: boolean;
}

const WORLD_W = 800;
const WORLD_H = 380;
const GROUND_Y = 320;

const PLATFORMS: Platform[] = [
  { x: 0, y: GROUND_Y, w: WORLD_W, h: 60, kind: "ground" },
  { x: 110, y: 245, w: 120, h: 24, kind: "muretto" },
  { x: 270, y: 185, w: 130, h: 24, kind: "muretto" },
  { x: 450, y: 230, w: 120, h: 24, kind: "muretto" },
  { x: 590, y: 165, w: 130, h: 24, kind: "muretto" },
];

const CACTUS_ZONE = { x: 370, y: GROUND_Y - 46, w: 38, h: 46 };
const GOAL_HOUSE = { x: 715, y: GROUND_Y - 64, w: 66, h: 64 };

function createInitialItems(): Collectible[] {
  return [
    {
      id: "ciliegia",
      x: 160,
      y: 212,
      emoji: "🍒",
      label: "Ciliegie di Taviano",
      fact: "Le ciliegie nascono in primavera grazie alle api sui fiori bianchi!",
      collected: false,
    },
    {
      id: "fiore",
      x: 325,
      y: 152,
      emoji: "🌼",
      label: "Fiori per le Api",
      fact: "I fiori spontanei sui muretti a secco nutrono api e farfalle.",
      collected: false,
    },
    {
      id: "pomodoro",
      x: 500,
      y: 197,
      emoji: "🍅",
      label: "Pomodori del Salento",
      fact: "I pomodori maturano al sole d'estate e amano l'acqua alla base.",
      collected: false,
    },
    {
      id: "oliva",
      x: 645,
      y: 132,
      emoji: "🫒",
      label: "Olive secolari",
      fact: "Gli ulivi del Salento resistono al caldo con pochissima acqua!",
      collected: false,
    },
    {
      id: "arancia",
      x: 240,
      y: 288,
      emoji: "🍊",
      label: "Arance d'inverno",
      fact: "In inverno gli agrumi ci regalano tanta vitamina C.",
      collected: false,
    },
    {
      id: "seme",
      x: 560,
      y: 288,
      emoji: "🌱",
      label: "Semi antichi",
      fact: "Custodire i semi locali protegge la biodiversità della nostra terra.",
      collected: false,
    },
  ];
}

function playGentleChime(freq: number) {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    // Audio opzionale
  }
}

export function DinoMurettiGame() {
  const { calmMode, speakText } = useAccessibility();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [speedMode, setSpeedMode] = useState<"calma" | "normale">("calma");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [collectedCount, setCollectedCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    "Usa le frecce o i pulsanti grandi qui sotto per guidare Dino sui muretti a secco e raccogliere i 6 tesori del Salento!"
  );

  // Stato mutabile del loop di gioco (ref per 60fps senza re-render)
  const gameRef = useRef({
    player: { x: 36, y: GROUND_Y - 40, vx: 0, vy: 0, w: 30, h: 40, onGround: false },
    keys: { left: false, right: false, jump: false },
    items: createInitialItems(),
    cactusCooldown: 0,
    won: false,
  });

  const speedRef = useRef(speedMode);
  const soundRef = useRef(soundEnabled);
  const calmRef = useRef(calmMode);

  useEffect(() => {
    speedRef.current = speedMode;
  }, [speedMode]);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    calmRef.current = calmMode;
  }, [calmMode]);

  function resetGame() {
    gameRef.current = {
      player: { x: 36, y: GROUND_Y - 40, vx: 0, vy: 0, w: 30, h: 40, onGround: false },
      keys: { left: false, right: false, jump: false },
      items: createInitialItems(),
      cactusCooldown: 0,
      won: false,
    };
    setCollectedCount(0);
    setFinished(false);
    setStatusMessage(
      "Ripartiamo con calma! Raccogli i 6 tesori del Salento e raggiungi la casetta dell'orto."
    );
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        gameRef.current.keys.left = true;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        gameRef.current.keys.right = true;
      }
      if (
        e.key === "ArrowUp" ||
        e.key === "w" ||
        e.key === "W" ||
        e.key === " "
      ) {
        if (
          document.activeElement?.tagName !== "BUTTON" &&
          document.activeElement?.tagName !== "INPUT"
        ) {
          e.preventDefault();
        }
        gameRef.current.keys.jump = true;
      }
    }

    function onKeyUp(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        gameRef.current.keys.left = false;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        gameRef.current.keys.right = false;
      }
      if (
        e.key === "ArrowUp" ||
        e.key === "w" ||
        e.key === "W" ||
        e.key === " "
      ) {
        gameRef.current.keys.jump = false;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const loop = () => {
      const g = gameRef.current;
      const p = g.player;
      const isCalmSpeed = speedRef.current === "calma";
      const moveSpeed = isCalmSpeed ? 2.6 : 4.0;
      const gravity = isCalmSpeed ? 0.36 : 0.48;
      const jumpPower = isCalmSpeed ? -9.8 : -11.2;

      // Movimento orizzontale
      if (g.keys.left) p.vx = -moveSpeed;
      else if (g.keys.right) p.vx = moveSpeed;
      else p.vx *= 0.72;

      // Salto morbido
      if (g.keys.jump && p.onGround) {
        p.vy = jumpPower;
        p.onGround = false;
        if (soundRef.current) playGentleChime(392);
      }

      p.vy += gravity;
      p.x += p.vx;
      p.y += p.vy;

      // Limiti mondo
      if (p.x < 8) p.x = 8;
      if (p.x + p.w > WORLD_W - 8) p.x = WORLD_W - 8 - p.w;

      // Collisioni piattaforme (solo dall'alto per salti gentili)
      p.onGround = false;
      for (const plat of PLATFORMS) {
        const withinX = p.x + p.w > plat.x + 4 && p.x < plat.x + plat.w - 4;
        const landing =
          p.vy >= 0 &&
          p.y + p.h >= plat.y &&
          p.y + p.h - p.vy <= plat.y + 12;
        if (withinX && landing) {
          p.y = plat.y - p.h;
          p.vy = 0;
          p.onGround = true;
        }
      }

      // Interazione gentile con il Fico d'India (nessun Game Over!)
      if (g.cactusCooldown > 0) g.cactusCooldown -= 1;
      const hitCactus =
        p.x + p.w > CACTUS_ZONE.x + 6 &&
        p.x < CACTUS_ZONE.x + CACTUS_ZONE.w - 6 &&
        p.y + p.h > CACTUS_ZONE.y + 8 &&
        p.y < CACTUS_ZONE.y + CACTUS_ZONE.h;

      if (hitCactus && g.cactusCooldown === 0) {
        g.cactusCooldown = 50;
        p.x = Math.max(20, p.x - 36);
        p.vy = -4.5;
        setStatusMessage(
          "Attenzione alle spine del Fico d'India! È una pianta del Salento che vive di sole: osservala con cura senza toccarla."
        );
      }

      // Raccolta tesori
      let countNow = 0;
      for (const item of g.items) {
        if (!item.collected) {
          const dx = p.x + p.w / 2 - item.x;
          const dy = p.y + p.h / 2 - item.y;
          if (Math.hypot(dx, dy) < 28) {
            item.collected = true;
            if (soundRef.current) playGentleChime(523);
            setStatusMessage(`${item.emoji} ${item.label}: ${item.fact}`);
          }
        }
        if (item.collected) countNow += 1;
      }
      setCollectedCount(countNow);

      // Traguardo casetta dell'orto
      const atGoal =
        p.x + p.w > GOAL_HOUSE.x &&
        p.x < GOAL_HOUSE.x + GOAL_HOUSE.w &&
        p.y + p.h >= GOAL_HOUSE.y;
      if (atGoal && countNow === g.items.length && !g.won) {
        g.won = true;
        setFinished(true);
        if (soundRef.current) playGentleChime(659);
        setStatusMessage(
          "Complimenti! Hai raccolto tutti i 6 tesori del Salento e li hai portati nella casetta dell'orto!"
        );
      }

      // ---- DISEGNO SCENA ----
      // Cielo calmo del Salento
      ctx.fillStyle = "#eef6f3";
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // Sole caldo morbido
      ctx.fillStyle = "#f9e3a8";
      ctx.beginPath();
      ctx.arc(710, 62, 34, 0, Math.PI * 2);
      ctx.fill();

      // Colline e ulivi sullo sfondo
      ctx.fillStyle = "#dcebe2";
      ctx.beginPath();
      ctx.ellipse(220, GROUND_Y, 260, 75, 0, Math.PI, 0);
      ctx.ellipse(610, GROUND_Y, 240, 65, 0, Math.PI, 0);
      ctx.fill();

      // Piattaforme (terra rossa + muretti a secco)
      for (const plat of PLATFORMS) {
        if (plat.kind === "ground") {
          ctx.fillStyle = "#7c9a6d";
          ctx.fillRect(plat.x, plat.y, plat.w, 12);
          ctx.fillStyle = "#b57a50";
          ctx.fillRect(plat.x, plat.y + 12, plat.w, plat.h - 12);
        } else {
          ctx.fillStyle = "#e6dfd0";
          ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
          ctx.strokeStyle = "#b8ae99";
          ctx.lineWidth = 2;
          ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);
          // Pietre del muretto a secco
          for (let sx = plat.x + 24; sx < plat.x + plat.w - 10; sx += 26) {
            ctx.beginPath();
            ctx.moveTo(sx, plat.y);
            ctx.lineTo(sx, plat.y + plat.h);
            ctx.stroke();
          }
        }
      }

      // Fico d'India educativo
      ctx.fillStyle = "#4d7c59";
      ctx.beginPath();
      ctx.ellipse(CACTUS_ZONE.x + 19, CACTUS_ZONE.y + 30, 14, 18, 0, 0, Math.PI * 2);
      ctx.ellipse(CACTUS_ZONE.x + 8, CACTUS_ZONE.y + 16, 9, 12, -0.3, 0, Math.PI * 2);
      ctx.ellipse(CACTUS_ZONE.x + 29, CACTUS_ZONE.y + 14, 9, 12, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d97b38";
      ctx.beginPath();
      ctx.arc(CACTUS_ZONE.x + 29, CACTUS_ZONE.y + 3, 4, 0, Math.PI * 2);
      ctx.fill();

      // Casetta dell'Orto (Traguardo)
      ctx.fillStyle = "#f4efe4";
      ctx.fillRect(GOAL_HOUSE.x, GOAL_HOUSE.y + 18, GOAL_HOUSE.w, GOAL_HOUSE.h - 18);
      ctx.strokeStyle = "#b8ae99";
      ctx.strokeRect(GOAL_HOUSE.x, GOAL_HOUSE.y + 18, GOAL_HOUSE.w, GOAL_HOUSE.h - 18);
      ctx.fillStyle = "#b87d3b";
      ctx.beginPath();
      ctx.moveTo(GOAL_HOUSE.x - 6, GOAL_HOUSE.y + 20);
      ctx.lineTo(GOAL_HOUSE.x + GOAL_HOUSE.w / 2, GOAL_HOUSE.y);
      ctx.lineTo(GOAL_HOUSE.x + GOAL_HOUSE.w + 6, GOAL_HOUSE.y + 20);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#2d5a47";
      ctx.fillRect(GOAL_HOUSE.x + 23, GOAL_HOUSE.y + 38, 20, 26);

      // Tesori da raccogliere
      ctx.font = "24px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const bob = calmRef.current ? 0 : Math.sin(Date.now() / 360) * 3;
      for (const item of g.items) {
        if (!item.collected) {
          ctx.fillText(item.emoji, item.x, item.y + bob);
        }
      }

      // Personaggio Dino (cappellino verde da custode della terra)
      ctx.fillStyle = "#2d5a47";
      ctx.fillRect(p.x + 4, p.y + 14, p.w - 8, p.h - 14);
      ctx.fillStyle = "#f2cfa8";
      ctx.beginPath();
      ctx.arc(p.x + p.w / 2, p.y + 11, 10, 0, Math.PI * 2);
      ctx.fill();
      // Cappellino
      ctx.fillStyle = "#b87d3b";
      ctx.fillRect(p.x + 4, p.y + 1, p.w - 8, 6);

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="mt-6 rounded-3xl border border-[#e3dfd2] bg-[#fbfaf6] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-[#edf4f0] px-3 py-1 text-xs font-bold text-[#2d5a47]">
            Tesori raccolti: {collectedCount} / 6
          </span>
          <span className="rounded-lg bg-[#f6ecdf] px-3 py-1 text-xs font-semibold text-[#7b5120]">
            Zero timer · Nessun Game Over
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              setSpeedMode((prev) => (prev === "calma" ? "normale" : "calma"))
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-white px-3 py-1.5 text-xs font-semibold text-[#1f2d26] hover:bg-[#f2efe6]"
          >
            <Gauge className="h-3.5 w-3.5 text-[#2d5a47]" aria-hidden="true" />
            <span>
              Velocità: {speedMode === "calma" ? "Calma" : "Normale"}
            </span>
          </button>

          <button
            type="button"
            aria-pressed={soundEnabled}
            onClick={() => setSoundEnabled((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-white px-3 py-1.5 text-xs font-semibold text-[#1f2d26] hover:bg-[#f2efe6]"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#2d5a47]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#5b6b62]" aria-hidden="true" />
            )}
            <span>Suoni: {soundEnabled ? "Attivi" : "Spenti"}</span>
          </button>

          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-white px-3 py-1.5 text-xs font-semibold text-[#45554d] hover:bg-[#f2efe6]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ricomincia</span>
          </button>
        </div>
      </div>

      {/* Canvas di gioco responsivo */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-[#ded9cc] bg-[#eef6f3]">
        <canvas
          ref={canvasRef}
          width={WORLD_W}
          height={WORLD_H}
          className="h-auto w-full touch-none select-none"
          aria-label="Gioco Dino tra i Muretti a Secco: guida Dino sui muretti a secco per raccogliere i 6 tesori del Salento"
        />
      </div>

      {/* Comandi grandi touch/mouse (accessibili su tablet, LIM e motorio) */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onPointerDown={() => {
            gameRef.current.keys.left = true;
          }}
          onPointerUp={() => {
            gameRef.current.keys.left = false;
          }}
          onPointerLeave={() => {
            gameRef.current.keys.left = false;
          }}
          className="inline-flex min-h-[52px] min-w-[110px] items-center justify-center gap-2 rounded-2xl border border-[#2d5a47] bg-white px-4 py-3 text-sm font-bold text-[#2d5a47] active:bg-[#edf4f0]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>Sinistra</span>
        </button>

        <button
          type="button"
          onPointerDown={() => {
            gameRef.current.keys.jump = true;
          }}
          onPointerUp={() => {
            gameRef.current.keys.jump = false;
          }}
          onPointerLeave={() => {
            gameRef.current.keys.jump = false;
          }}
          className="inline-flex min-h-[52px] min-w-[120px] items-center justify-center gap-2 rounded-2xl bg-[#2d5a47] px-5 py-3 text-sm font-bold text-white active:bg-[#204335]"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
          <span>Salta</span>
        </button>

        <button
          type="button"
          onPointerDown={() => {
            gameRef.current.keys.right = true;
          }}
          onPointerUp={() => {
            gameRef.current.keys.right = false;
          }}
          onPointerLeave={() => {
            gameRef.current.keys.right = false;
          }}
          className="inline-flex min-h-[52px] min-w-[110px] items-center justify-center gap-2 rounded-2xl border border-[#2d5a47] bg-white px-4 py-3 text-sm font-bold text-[#2d5a47] active:bg-[#edf4f0]"
        >
          <span>Destra</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Messaggio educativo live */}
      <div
        role="status"
        aria-live="polite"
        className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 text-sm font-medium ${
          finished
            ? "border-[#2d5a47] bg-[#edf7f1] text-[#1f4535]"
            : "border-[#ded9cc] bg-white text-[#1f2d26]"
        }`}
      >
        <div className="flex items-center gap-2">
          {finished && (
            <Sparkles className="h-5 w-5 shrink-0 text-[#2d5a47]" aria-hidden="true" />
          )}
          <p>{statusMessage}</p>
        </div>
        <button
          type="button"
          onClick={() => speakText(statusMessage)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#2d5366] bg-[#f4f8fa] px-3 py-1.5 text-xs font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
        >
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ascolta</span>
        </button>
      </div>
    </div>
  );
}
