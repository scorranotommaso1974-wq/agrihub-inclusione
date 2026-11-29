"use client";

import Link from "next/link";
import Image from "next/image";
import { useAccessibility } from "@/context/AccessibilityContext";
import {
  Leaf,
  Glasses,
  Calculator,
  Sun,
  BookOpen,
  Users,
  ShieldCheck,
  Volume2,
  ArrowRight,
  HeartHandshake,
  GraduationCap,
  Sprout,
  ArrowUpRight,
} from "lucide-react";

const PILOTA_URL =
  process.env.NEXT_PUBLIC_PILOTA_URL || "https://agrihub-pilota.vercel.app";

export function HomeClient() {
  const { level, speakText } = useAccessibility();
  const isBase = level === "base";

  const introSpeech = isBase
    ? "Benvenuto su Agri-Hub Inclusione di Taviano. Qui la terra del Salento ti accoglie con calma. Puoi ascoltare la voce delle piante, giocare con Dino e l'Ape in 3D, provare la bilancia dei conti e scoprire il fico d'India di Agropia."
    : "Benvenuto in Agri-Hub Inclusione, il polo pilota di agricoltura sociale, didattica inclusiva e orientamento al lavoro di Taviano. Puoi personalizzare l'interfaccia dalla barra in alto e accedere ai percorsi sensoriali, ad Agri-Academy con Meta Quest e Realtà Aumentata, alla contabilità agricola, ad Agropia, alla ricerca scientifica e alla rete delle aziende accoglienti.";

  const profiles = [
    {
      title: "Ragazzo / Studente",
      icon: Sprout,
      color: "bg-[#e7f0eb] text-[#2d5a47]",
      desc: isBase
        ? "Ascolta la pianta che parla, gioca con Dino e l'Ape in 3D e prova la bilancia dei conti senza fretta."
        : "Esplora i percorsi su contabilità agricola facilitata, esperienze 360°/AR su Meta Quest, filiera Agropia e custodia digitale delle radici.",
      href: "/sensoriale",
      cta: "Inizia dal percorso sensoriale",
    },
    {
      title: "Docente / Educatore",
      icon: GraduationCap,
      color: "bg-[#e5eff4] text-[#3b6b82]",
      desc: isBase
        ? "Trova schede visive pronte da stampare, storie chiare, giochi e uno spazio ordinato per seguire la classe."
        : "Accedi all'Area Docenti protetta per osservare i progressi, stampare schede visive A4 e scaricare citazioni scientifiche.",
      href: "/docenti",
      cta: "Apri Area Docenti",
    },
    {
      title: "Famiglia / Azienda",
      icon: HeartHandshake,
      color: "bg-[#f6ecdf] text-[#8a5b24]",
      desc: isBase
        ? "Scopri le aziende agricole accoglienti di Taviano e come partecipare ai laboratori sul territorio."
        : "Consulta le evidenze scientifiche, scopri le imprese agricole inclusive di Taviano e invia la tua adesione alla rete.",
      href: "/rete",
      cta: "Scopri la Rete & Aderisci",
    },
  ];

  const modules = [
    {
      href: "/sensoriale",
      icon: Leaf,
      badge: "Modulo 1 · Natura & Sensi",
      title: "La Pianta Ti Parla & Percorsi Sensoriali",
      desc: isBase
        ? "Scopri come sta la pianta oggi con i dati veri di Taviano, ascolta la sua voce calma e completa la routine in 5 passi."
        : "Integra meteo live di Taviano e sensori di campo in narrazioni calibrate (Base, Avanzato, Calma) con routine strutturata in 5 passi e mappa dei 4 sensi.",
    },
    {
      href: "/academy",
      icon: Glasses,
      badge: "Modulo 2 · 3D, AR & Meta Quest",
      title: "Agri-Academy, Dino & Visore AR/VR",
      desc: isBase
        ? "Gioca con Dino e Rosy, porta l'Ape 3D nella tua stanza, guarda i video e scopri il frutteto di Taviano a 360 gradi."
        : "Materiali completi di Academy (ThingLink, LearningApps, Ape 3D GLB, video) + esplorazione WebXR 360° e Realtà Mista Passthrough per Meta Quest.",
    },
    {
      href: "/contabilita",
      icon: Calculator,
      badge: "Modulo 3 · Autonomia Pratica",
      title: "Laboratorio Contabilità Facilitata",
      desc: isBase
        ? "Una bilancia visiva che ti aiuta a mettere in equilibrio i soldi che entrano e quelli che escono, con un tutor gentile."
        : "Partita doppia visiva Dare/Avere su scenari agricoli reali di Taviano (con IVA agricola e Mezzi Condivisi), Tutor AI empatico e Mastrini stampabili.",
    },
    {
      href: "/agropia",
      icon: Sun,
      badge: "Modulo 4 · Orientamento & Radici",
      title: "Progetto Agropia & Custodi delle Radici",
      desc: isBase
        ? "Scopri come dal fico d'India nascono marmellate e saponi e come ogni ragazzo ha un ruolo importante nella squadra."
        : "Filiera inclusiva in 4 fasi sul fico d'India salentino, valorizzazione dei punti di forza di ciascuno e custodia digitale con ITE De Viti De Marco e Amici di Nico.",
    },
    {
      href: "/ricerca",
      icon: BookOpen,
      badge: "Modulo 5 · Evidenze Peer-Reviewed",
      title: "Ricerca Bibliografica & Evidenze Scientifiche",
      desc: isBase
        ? "Gli studi di medici, educatori e università che dimostrano quanto la natura e le tradizioni facciano bene."
        : "Rassegna filtrabile di 9 fonti verificate (ISS ISTISAN 20/17, PubMed/PMC, NJAS, MDPI, Frontiers, L. 141/2015) con esportazione citazioni pronta per bandi PNRR/FSE+.",
    },
    {
      href: "/rete",
      icon: Users,
      badge: "Modulo 6 · Territorio",
      title: "Rete Aziende Inclusive & Adesioni",
      desc: isBase
        ? "Conosci le aziende agricole di Taviano pronte ad accogliere le classi e manda un messaggio per partecipare."
        : "Catalogo delle imprese salentine aderenti e modulo ufficiale di adesione per scuole, famiglie, associazioni e aziende (collegato a Supabase).",
    },
    {
      href: "/docenti",
      icon: ShieldCheck,
      badge: "Modulo 7 · Spazio Protetto",
      title: "Area Docente / Educatore",
      desc: isBase
        ? "Spazio riservato a insegnanti ed educatori per salvare appunti con codici anonimi e stampare schede per la classe."
        : "Dashboard autenticata (Supabase Auth) con riepilogo esercizi di contabilità, adesioni ricevute, diario educativo anonimo e schede A4 stampabili.",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Hero editoriale calma e accogliente */}
      <section className="overflow-hidden rounded-3xl border border-[#ded9cc] bg-white">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
            <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              Agri-Hub Taviano · Agricoltura Sociale, Scuola & Territorio
            </p>
            <h1 className="font-editorial mt-3 text-3xl leading-tight font-semibold text-[#1f2d26] sm:text-4xl">
              La Terra ci Accoglie Tutti
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4d5e55]">
              {isBase
                ? "Un luogo tranquillo dove la natura del Salento, le piante e i saperi di Taviano aiutano ogni ragazzo e ogni ragazza a imparare con i propri tempi, senza fretta e senza etichette."
                : "Percorsi sensoriali, autonomie pratiche, orientamento al lavoro e radici culturali salentine progettati secondo l'Universal Design: accoglienti per ogni modo di apprendere, senza mai raccogliere nomi o dati sensibili dei ragazzi."}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/sensoriale"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2d5a47] px-5 py-3 text-sm font-semibold text-white hover:bg-[#204335]"
              >
                <span>Esplora i percorsi</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => speakText(introSpeech)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#3b6b82] bg-[#f4f8fa] px-4 py-3 text-sm font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>Ascolta il benvenuto</span>
              </button>
            </div>

            <p className="mt-5 text-xs text-[#5d6e65]">
              Suggerimento: nella barra in alto puoi scegliere in autonomia il livello (
              <strong>Base</strong> o <strong>Avanzato</strong>), attivare la{" "}
              <strong>Modalità Calma</strong> o la <strong>Lettura Facile</strong> — zero registrazioni richieste.
            </p>
          </div>

          <div className="relative min-h-[260px] lg:col-span-6 lg:min-h-[380px]">
            <Image
              src="/images/salento-sensory-hero.jpg"
              alt="Giardino sensoriale mediterraneo nel Salento con muretti a secco, lavanda, rosmarino, fichi d'India e un ulivo nella luce calda del mattino"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Scelta immediata del profilo */}
      <section className="mt-14" aria-labelledby="profili-heading">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              Da dove vuoi iniziare?
            </p>
            <h2
              id="profili-heading"
              className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]"
            >
              Scegli il tuo punto di partenza
            </h2>
          </div>
          <span className="text-xs font-medium text-[#5d6e65]">
            Livello attivo: {isBase ? "Base (semplice)" : "Avanzato (PCTO & Lavoro)"}
          </span>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {profiles.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="flex flex-col justify-between rounded-2xl border border-[#ded9cc] bg-white p-6"
              >
                <div>
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${p.color}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-editorial mt-4 text-xl font-semibold text-[#1f2d26]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">{p.desc}</p>
                </div>
                <Link
                  href={p.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2d5a47] hover:underline"
                >
                  <span>{p.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* I 6 Moduli del Portale */}
      <section className="mt-16" aria-labelledby="moduli-heading">
        <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
          Percorso completo in 7 spazi chiari
        </p>
        <h2
          id="moduli-heading"
          className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]"
        >
          I moduli di Agri-Hub Inclusione
        </h2>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => {
            const Icon = m.icon;
            return (
              <Link
                key={m.href}
                href={m.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#ded9cc] bg-white p-6 hover:border-[#2d5a47]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#3b6b82]">{m.badge}</span>
                    <Icon
                      className="h-5 w-5 text-[#2d5a47]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-editorial mt-3 text-lg font-semibold text-[#1f2d26] group-hover:text-[#2d5a47]">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">{m.desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2d5a47]">
                  <span>Apri modulo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Ponte Ecosistema verso agrihub-pilota */}
      <section className="mt-16 rounded-2xl border border-[#d6d0c0] bg-[#efece2] p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              Un unico ecosistema territoriale
            </p>
            <h2 className="font-editorial mt-1 text-xl font-semibold text-[#1f2d26]">
              Collegato al Portale Mercati & Filiera di Taviano
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">
              I percorsi inclusivi di questa piattaforma condividono lo stesso
              database delle aziende agricole, dei Saperi Salentini e della
              filiera ortofloricola di <strong>Agri-Hub Pilota</strong>.
            </p>
          </div>
          <a
            href={PILOTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#2d5a47] px-5 py-3 text-sm font-semibold text-white hover:bg-[#204335]"
          >
            <span>Apri Agri-Hub Pilota</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
