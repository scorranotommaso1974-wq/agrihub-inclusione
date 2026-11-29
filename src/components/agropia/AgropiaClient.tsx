"use client";

import Image from "next/image";
import Link from "next/link";
import { useAccessibility } from "@/context/AccessibilityContext";
import {
  Sun,
  QrCode,
  PackageCheck,
  Camera,
  Mic,
  HeartHandshake,
  ArrowUpRight,
  Volume2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const PILOTA_URL =
  process.env.NEXT_PUBLIC_PILOTA_URL || "https://agrihub-pilota.vercel.app";

const FASI_FILIERA = [
  {
    numero: "01",
    titolo: "Raccolta sicura al mattino",
    base: "Con guanti spessi e cesti leggeri raccogliamo i fichi d'India maturi nelle ore fresche, quando il sole è ancora dolce.",
    avanzato:
      "Raccolta mattutina con DPI dedicati e pinze ergonomiche per ridurre il rischio di glochidi, seguendo una sequenza di filari predefinita.",
  },
  {
    numero: "02",
    titolo: "Lavaggio e trasformazione",
    base: "Puliamo bene i frutti sotto l'acqua corrente e li prepariamo in laboratorio con l'aiuto degli educatori.",
    avanzato:
      "Spazzolatura ad acqua, selezione per grado di maturazione e trasformazione in piccoli lotti tracciati secondo manuale HACCP semplificato visivo.",
  },
  {
    numero: "03",
    titolo: "Etichettatura & Codice QR",
    base: "Incolliamo ogni etichetta dritta sul vasetto e controlliamo che il codice QR racconti la nostra storia.",
    avanzato:
      "Applicazione etichette con guida di allineamento, verifica lotto di tracciabilità e collegamento al passaporto digitale QR su Agri-Hub.",
  },
  {
    numero: "04",
    titolo: "Vendita etica & Comunità",
    base: "Portiamo i prodotti nei mercati e nelle botteghe amiche: ogni vasetto racconta il lavoro della nostra squadra.",
    avanzato:
      "Distribuzione a filiera corta presso botteghe del Salento, GAS e mercati locali, integrata con il modulo di Contabilità Facilitata.",
  },
];

const PRODOTTI_AGROPIA = [
  {
    nome: "Marmellata di Fico d'India",
    nota: "Ricetta tradizionale salentina a basso contenuto di zuccheri",
    dettaglio:
      "Frutti giallo-oro e rubino raccolti a Taviano e trasformati in piccoli vasetti numerati.",
  },
  {
    nome: "Olio di Semi di Fico d'India",
    nota: "Estratto a freddo · Alto valore cosmetico e nutrizionale",
    dettaglio:
      "Valorizzazione circolare dei semi normalmente scartati: economia circolare zero sprechi.",
  },
  {
    nome: "Sciroppo Naturale del Salento",
    nota: "Senza coloranti · Ottimo per gelaterie e pasticcerie locali",
    dettaglio:
      "Lavorazione lenta che conserva colore rubino naturale e profumo mediterraneo.",
  },
  {
    nome: "Sapone Artigianale alle Pale",
    nota: "Con mucillagini emollienti di Opuntia e olio d'oliva locale",
    dettaglio:
      "Laboratorio tattile e olfattivo molto apprezzato nei percorsi di autonomia manuale.",
  },
];

const RUOLI_PUNTI_FORZA = [
  {
    ruolo: "Catalogazione & Etichettatura QR",
    icon: QrCode,
    puntoForza: "Attenzione ai dettagli, precisione e amore per l'ordine",
    attivita:
      "Controllo dei numeri di lotto, allineamento etichette, verifica visiva dei vasetti e scansione dei codici QR.",
  },
  {
    ruolo: "Gestione Ordinata del Magazzino",
    icon: PackageCheck,
    puntoForza: "Memoria visiva, coerenza e routine prevedibili",
    attivita:
      "Conteggio cassette, controllo scorte di barattoli e tappi, preparazione ordinata degli ordini per la consegna.",
  },
  {
    ruolo: "Fotografia & Osservazione del Campo",
    icon: Camera,
    puntoForza: "Sguardo attento a luci, geometrie e particolari naturali",
    attivita:
      "Documentazione fotografica delle stagioni, delle piante del giardino sensoriale e dei muretti a secco.",
  },
  {
    ruolo: "Custodi Digitali delle Storie",
    icon: Mic,
    puntoForza: "Ascolto profondo, interesse autentico e cura dei racconti",
    attivita:
      "Registrazione di brevi interviste agli anziani agricoltori di Taviano da salvare nell'archivio Saperi Salentini.",
  },
];

export function AgropiaClient() {
  const { level, speakText } = useAccessibility();
  const isBase = level === "base";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Hero Agropia */}
      <section className="overflow-hidden rounded-3xl border border-[#ded9cc] bg-white">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
            <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              Modulo 3 · Orientamento al Lavoro & Custodia delle Radici
            </p>
            <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#1f2d26] sm:text-4xl">
              Progetto Agropia & Radici
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#4d5e55]">
              {isBase
                ? "Il fico d'India è una pianta forte del Salento che cresce bene anche con poca acqua. In Agropia trasformiamo i suoi frutti insieme, ognuno con un compito chiaro e importante."
                : "Un modello di impresa sociale agricola (L. 141/2015) che unisce la filiera del fico d'India salentino, la valorizzazione dei punti di forza individuali e il percorso PCTO di custodia digitale delle radici territoriali."}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  speakText(
                    "Progetto Agropia e Radici. Dal fico d'India salentino nasce un laboratorio inclusivo in quattro fasi chiare: raccolta sicura, trasformazione artigianale, etichettatura con codice QR e vendita etica. Ogni ragazzo porta il proprio talento nella squadra."
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl border border-[#3b6b82] bg-[#f4f8fa] px-4 py-2.5 text-sm font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>Ascolta presentazione</span>
              </button>
              <Link
                href="/rete"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2d5a47] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#204335]"
              >
                <span>Partecipa al progetto</span>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[240px] lg:col-span-6 lg:min-h-[340px]">
            <Image
              src="/images/agropia-fico-india.jpg"
              alt="Tavolo di laboratorio agricolo salentino con cesto di fichi d'India gialli e rossi, vasetti di marmellata artigianale con etichette in carta kraft e rametti di rosmarino sotto un ulivo"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Filiera visiva in 4 fasi */}
      <section className="mt-12" aria-labelledby="filiera-heading">
        <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
          Lavoro organizzato & prevedibile
        </p>
        <h2
          id="filiera-heading"
          className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]"
        >
          La Filiera Agropia in 4 Fasi Chiare
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FASI_FILIERA.map((fase) => (
            <div
              key={fase.numero}
              className="rounded-2xl border border-[#ded9cc] bg-white p-5"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf4f0] text-sm font-bold text-[#2d5a47]">
                {fase.numero}
              </span>
              <h3 className="mt-3 text-base font-bold text-[#1f2d26]">
                {fase.titolo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">
                {isBase ? fase.base : fase.avanzato}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* I 4 Prodotti Simbolo */}
      <section className="mt-12 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#b87d3b] uppercase">
          <Sun className="h-4 w-4" aria-hidden="true" />
          <span>Economia Circolare del Fico d&apos;India</span>
        </div>
        <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
          I 4 Prodotti Simbolo del Laboratorio
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {PRODOTTI_AGROPIA.map((prod) => (
            <div
              key={prod.nome}
              className="rounded-2xl border border-[#e3dfd2] bg-[#fbfaf6] p-5"
            >
              <h3 className="text-base font-bold text-[#1f2d26]">{prod.nome}</h3>
              <p className="mt-1 text-xs font-semibold text-[#2d5a47]">
                {prod.nota}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#4d5e55]">
                {prod.dettaglio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Schede Mansioni: Chi fa cosa (Strengths-based neurodiversity approach) */}
      <section className="mt-12" aria-labelledby="ruoli-heading">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Approccio basato sui punti di forza</span>
        </div>
        <h2
          id="ruoli-heading"
          className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]"
        >
          Chi Fa Cosa: Ogni Profilo Ha un Valore Unico
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4d5e55]">
          Invece di chiedere a tutti di fare la stessa cosa, Agropia organizza le
          mansioni valorizzando le inclinazioni naturali di ciascun ragazzo.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {RUOLI_PUNTI_FORZA.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.ruolo}
                className="rounded-2xl border border-[#ded9cc] bg-white p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4f0] text-[#2d5a47]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-[#1f2d26]">{r.ruolo}</h3>
                </div>
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#f6ecdf] px-3 py-1 text-xs font-semibold text-[#7b5120]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Punto di forza: {r.puntoForza}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4d5e55]">
                  {r.attivita}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Progetto Radici — Ponte con ITE De Viti De Marco, Amici di Nico e Saperi Salentini */}
      <section className="mt-14 rounded-3xl border border-[#cfe0d7] bg-[#edf4f0] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>Progetto Radici · Giovani Custodi Digitali</span>
            </div>
            <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#1f2d26]">
              ITE De Viti De Marco × Amici di Nico × Agricoltori di Taviano
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2d3d35]">
              {isBase
                ? "I ragazzi incontrano gli anziani agricoltori del Salento, fanno foto ai campi e registrano le loro storie per non dimenticare i segreti della nostra terra."
                : "Un percorso intergenerazionale che integra fotografia territoriale, interviste audio agli agricoltori custodi e schedatura digitale delle cultivar storiche salentine: le memorie raccolte alimentano direttamente l'Archivio dei Saperi Salentini del portale gemello Agri-Hub Pilota."}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
            <a
              href={`${PILOTA_URL}/saperi`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2d5a47] px-5 py-3 text-sm font-semibold text-white hover:bg-[#204335]"
            >
              <span>Apri Archivio Saperi Salentini</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/ricerca"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2d5a47] bg-white px-5 py-3 text-sm font-semibold text-[#2d5a47] hover:bg-[#f4f8f5]"
            >
              <span>Leggi le evidenze sulle Radici</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
