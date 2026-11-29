"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useAccessibility } from "@/context/AccessibilityContext";
import { Glasses, Compass, Eye, Sparkles, Volume2 } from "lucide-react";

interface PanoramaOption {
  id: string;
  titolo: string;
  sottotitolo: string;
  url: string;
  racconto: string;
}

const PANORAMI_SALENTO: PanoramaOption[] = [
  {
    id: "frutteto",
    titolo: "Frutteto di Taviano 360°",
    sottotitolo: "Foto reale immersiva del territorio salentino",
    url: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/frutteto_360.jpg",
    racconto:
      "Benvenuto nel frutteto del Salento a trecentosessanta gradi. Guardati intorno con calma: puoi osservare i rami, la luce naturale tra le foglie e la terra rossa sotto i piedi.",
  },
  {
    id: "pero",
    titolo: "Pero Selvatico 360°",
    sottotitolo: "Biodiversità spontanea delle campagne salentine",
    url: "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/pero%20selvatico.jpg",
    racconto:
      "Qui osserviamo un pero selvatico della nostra campagna: una pianta resistente che nutre gli insetti impollinatori e custodisce la memoria agricola del territorio.",
  },
];

export function MetaQuestViewer() {
  const { calmMode, speakText } = useAccessibility();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sphereRef = useRef<THREE.Mesh | null>(null);
  const arGroupRef = useRef<THREE.Group | null>(null);
  const xrSessionRef = useRef<XRSession | null>(null);

  const [scenaIdx, setScenaIdx] = useState(0);
  const [vrSupported, setVrSupported] = useState(false);
  const [arSupported, setArSupported] = useState(false);
  const [xrActive, setXrActive] = useState<"none" | "vr" | "ar">("none");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const scena = PANORAMI_SALENTO[scenaIdx] ?? PANORAMI_SALENTO[0];

  // Rileva supporto WebXR (Meta Quest Browser / visori compatibili)
  useEffect(() => {
    let active = true;
    const xr = navigator.xr;
    if (!xr) return;

    Promise.all([
      xr.isSessionSupported("immersive-vr").catch(() => false),
      xr.isSessionSupported("immersive-ar").catch(() => false),
    ]).then(([vr, ar]) => {
      if (!active) return;
      setVrSupported(vr);
      setArSupported(ar);
    });

    return () => {
      active = false;
    };
  }, []);

  // Inizializza scena Three.js (360° + oggetto calmo AR Passthrough)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      70,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, 0.01);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.xr.enabled = true;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Luce morbida per gli elementi AR
    const hemiLight = new THREE.HemisphereLight(0xf7f5ee, 0x2d5a47, 1.3);
    scene.add(hemiLight);
    const dirLight = new THREE.DirectionalLight(0xfff6e5, 0.9);
    dirLight.position.set(2, 4, 3);
    scene.add(dirLight);

    // Sfera 360° equirettangolare
    const sphereGeo = new THREE.SphereGeometry(28, 48, 32);
    sphereGeo.scale(-1, 1, 1);
    const sphereMat = new THREE.MeshBasicMaterial({ color: 0xe6e2d5 });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphere);
    sphereRef.current = sphere;

    // Gruppo AR Passthrough: Bilancia Contabile 3D calma + Ulivo stilizzato
    const arGroup = new THREE.Group();
    arGroup.position.set(0, -0.25, -1.6);
    arGroup.visible = false;

    const baseGeo = new THREE.CylinderGeometry(0.28, 0.34, 0.08, 32);
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0xb87d3b,
      roughness: 0.65,
    });
    const base = new THREE.Mesh(baseGeo, woodMat);
    base.position.y = -0.35;
    arGroup.add(base);

    const pillarGeo = new THREE.CylinderGeometry(0.04, 0.05, 0.65, 20);
    const pillar = new THREE.Mesh(pillarGeo, woodMat);
    pillar.position.y = -0.02;
    arGroup.add(pillar);

    const beamGeo = new THREE.BoxGeometry(0.95, 0.045, 0.06);
    const sageMat = new THREE.MeshStandardMaterial({
      color: 0x2d5a47,
      roughness: 0.5,
    });
    const beam = new THREE.Mesh(beamGeo, sageMat);
    beam.position.y = 0.28;
    arGroup.add(beam);

    const panGeo = new THREE.CylinderGeometry(0.18, 0.14, 0.04, 24);
    const skyMat = new THREE.MeshStandardMaterial({
      color: 0x3b6b82,
      roughness: 0.45,
    });
    const leftPan = new THREE.Mesh(panGeo, sageMat);
    leftPan.position.set(-0.42, 0.14, 0);
    arGroup.add(leftPan);

    const rightPan = new THREE.Mesh(panGeo, skyMat);
    rightPan.position.set(0.42, 0.14, 0);
    arGroup.add(rightPan);

    scene.add(arGroup);
    arGroupRef.current = arGroup;

    // Controllo drag calmo con mouse o touch
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let lon = 0;
    let lat = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      lon -= (e.clientX - prevX) * 0.22;
      lat = Math.max(-75, Math.min(75, lat + (e.clientY - prevY) * 0.18));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      camera.aspect =
        container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    renderer.setAnimationLoop(() => {
      if (!renderer.xr.isPresenting) {
        if (!isDragging && !calmMode) {
          lon += 0.035;
        }
        const phi = THREE.MathUtils.degToRad(90 - lat);
        const theta = THREE.MathUtils.degToRad(lon);
        camera.lookAt(
          Math.sin(phi) * Math.cos(theta),
          Math.cos(phi),
          Math.sin(phi) * Math.sin(theta)
        );
      } else if (arGroup.visible && !calmMode) {
        arGroup.rotation.y += 0.004;
      }
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      if (xrSessionRef.current) {
        xrSessionRef.current.end().catch(() => {});
        xrSessionRef.current = null;
      }
      sphereGeo.dispose();
      sphereMat.dispose();
      baseGeo.dispose();
      pillarGeo.dispose();
      beamGeo.dispose();
      panGeo.dispose();
      woodMat.dispose();
      sageMat.dispose();
      skyMat.dispose();
      renderer.dispose();
    };
  }, [calmMode]);

  // Carica la texture 360° selezionata
  useEffect(() => {
    const sphere = sphereRef.current;
    if (!sphere) return;

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    let disposed = false;

    loader.load(
      scena.url,
      (texture) => {
        if (disposed) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        const mat = sphere.material as THREE.MeshBasicMaterial;
        if (mat.map) mat.map.dispose();
        mat.map = texture;
        mat.color.setHex(0xffffff);
        mat.needsUpdate = true;
      },
      undefined,
      () => {
        // Mantiene sfondo calmo se immagine non raggiungibile
      }
    );

    return () => {
      disposed = true;
    };
  }, [scena.url]);

  async function startXR(mode: "immersive-vr" | "immersive-ar") {
    const xr = navigator.xr;
    const renderer = rendererRef.current;
    if (!xr || !renderer) {
      setStatusMsg(
        "Apri questa pagina dal browser integrato del tuo visore Meta Quest (su HTTPS) per avviare la modalità immersiva."
      );
      return;
    }

    try {
      setStatusMsg(null);
      const session = await xr.requestSession(mode, {
        optionalFeatures: ["local-floor", "bounded-floor", "hand-tracking"],
      });
      xrSessionRef.current = session;

      const isAr = mode === "immersive-ar";
      if (sphereRef.current) sphereRef.current.visible = !isAr;
      if (arGroupRef.current) arGroupRef.current.visible = isAr;

      session.addEventListener("end", () => {
        xrSessionRef.current = null;
        setXrActive("none");
        if (sphereRef.current) sphereRef.current.visible = true;
        if (arGroupRef.current) arGroupRef.current.visible = false;
      });

      await renderer.xr.setSession(session);
      setXrActive(isAr ? "ar" : "vr");
    } catch {
      setStatusMsg(
        mode === "immersive-ar"
          ? "La Realtà Mista (Passthrough) richiede il browser del visore Meta Quest o un dispositivo WebXR AR."
          : "La modalità VR richiede un visore WebXR attivo (es. Meta Quest Browser)."
      );
    }
  }

  async function stopXR() {
    if (xrSessionRef.current) {
      await xrSessionRef.current.end().catch(() => {});
      xrSessionRef.current = null;
      setXrActive("none");
    }
  }

  return (
    <section className="rounded-3xl border border-[#cfe0d7] bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
            <Glasses className="h-4 w-4" aria-hidden="true" />
            <span>Compatibile Meta Quest · WebXR AR & VR 360°</span>
          </div>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
            Esplorazione 360° del Salento & Realtà Mista
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">
            Trascina con il mouse o il dito per guardarti intorno con calma. Se
            apri questa pagina dal <strong>Meta Quest Browser</strong>, puoi
            entrare nel frutteto a 360° oppure attivare la{" "}
            <strong>Realtà Mista (Passthrough)</strong> per vedere la bilancia
            3D direttamente nella tua aula.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {PANORAMI_SALENTO.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setScenaIdx(i)}
              aria-pressed={i === scenaIdx}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                i === scenaIdx
                  ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                  : "border-[#ded9cc] bg-[#f7f5ee] text-[#1f2d26] hover:bg-[#efece2]"
              }`}
            >
              {p.titolo}
            </button>
          ))}
        </div>
      </div>

      {/* Finestra 360° / WebXR */}
      <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#ded9cc] bg-[#efece2]">
        <div
          ref={containerRef}
          aria-label={`Vista 360 gradi: ${scena.titolo}`}
          className="h-[340px] w-full sm:h-[420px]"
        />
        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-[#1f2d26]/80 px-3 py-1.5 text-xs font-medium text-white">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{scena.titolo} · Trascina per esplorare</span>
        </div>
      </div>

      {/* Controlli Meta Quest WebXR + Voce Umana */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {xrActive === "none" ? (
          <>
            <button
              type="button"
              onClick={() => startXR("immersive-ar")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2d5a47] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#204335]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>
                Avvia Realtà Mista (Passthrough Meta Quest)
                {arSupported ? " · Pronto" : ""}
              </span>
            </button>

            <button
              type="button"
              onClick={() => startXR("immersive-vr")}
              className="inline-flex items-center gap-2 rounded-xl border border-[#2d5a47] bg-[#edf4f0] px-5 py-2.5 text-sm font-semibold text-[#2d5a47] hover:bg-[#dfece5]"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>
                Entra nel 360° con Visore (VR)
                {vrSupported ? " · Pronto" : ""}
              </span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={stopXR}
            className="inline-flex items-center gap-2 rounded-xl bg-[#b87d3b] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <span>Esci dalla modalità Visore</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => speakText(scena.racconto)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#3b6b82] bg-[#f4f8fa] px-4 py-2.5 text-sm font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
        >
          <Volume2 className="h-4 w-4" aria-hidden="true" />
          <span>Ascolta guida calma</span>
        </button>
      </div>

      {statusMsg && (
        <p
          role="status"
          className="mt-3 rounded-xl border border-[#dfcca9] bg-[#fcf8f0] p-3 text-xs text-[#7b5120]"
        >
          {statusMsg}
        </p>
      )}

      <p className="mt-4 text-xs text-[#5d6e65]">
        Consiglio per la classe: il visore è sempre una scelta libera. Chi
        preferisce può vivere la stessa esplorazione sullo schermo, sulla LIM o
        sul tablet con la <strong>Modalità Calma</strong> attiva.
      </p>
    </section>
  );
}
