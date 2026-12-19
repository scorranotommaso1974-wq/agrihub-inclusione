"use client";

import { useState } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import type { MeteoCampoTaviano } from "@/types/inclusione";
import {
  Leaf,
  Volume2,
  Thermometer,
  Droplets,
  Wind,
  CloudSun,
  CheckCircle2,
  Circle,
  RotateCcw,
  Loader2,
  Printer,
  Flower2,
  Hand,
  Ear,
  Eye,
} from "lucide-react";

type ModalitaPianta = "bambini" | "ragazzi" | "calma";
type StagioneKey = "primavera" | "estate" | "autunno" | "inverno";

type PiantaId = "ulivo" | "rosmarino" | "fico_india" | "garofano";

interface PassoRoutine {
  numero: number;
  titolo: string;
  base: string;
  avanzato: string;
}

const PIANTE: { id: PiantaId; label: string }[] = [
  { id: "ulivo", label: "Ulivo del Salento" },
  { id: "rosmarino", label: "Rosmarino" },
  { id: "fico_india", label: "Fico d'India" },
  { id: "garofano", label: "Garofano di Taviano" },
];

const PASSI_PER_PIANTA: Record<PiantaId, PassoRoutine[]> = {
  ulivo: [
    {
      numero: 1,
      titolo: "Mi fermo e osservo le foglie argentee",
      base: "Guardo i rami e le foglie dell'ulivo senza fretta: sono verdi sopra e argentate sotto, sane e forti?",
      avanzato:
        "Osservazione visiva iniziale: controllo il vigore della chioma, i germogli e l'eventuale presenza di parassiti.",
    },
    {
      numero: 2,
      titolo: "Controllo la terra alla base",
      base: "Osservo il terreno intorno al tronco: l'ulivo ama la terra asciutta e non vuole pozzanghere.",
      avanzato:
        "Verifica del drenaggio del suolo: l'ulivo è una specie mediterranea xerofila che teme i ristagni idrici.",
    },
    {
      numero: 3,
      titolo: "Valuto se serve acqua (quasi mai!)",
      base: "L'ulivo adulto resiste bene al caldo con la sola pioggia. Do poca acqua solo agli ulivi giovani in piena estate molto secca.",
      avanzato:
        "Irrigazione solo di soccorso nei mesi estivi più aridi o su giovani impianti, localizzata alla base nelle ore fresche.",
    },
    {
      numero: 4,
      titolo: "Pulisco intorno al tronco con cura",
      base: "Tolgo i rametti secchi caduti vicino alla base e li metto nel secchio del verde.",
      avanzato:
        "Pulizia della zona del colletto e raccolta dei residui vegetali per pacciamatura o compostaggio.",
    },
    {
      numero: 5,
      titolo: "Saluto e segno sul diario",
      base: "Faccio un bel respiro profondo e metto la spunta: ho fatto un ottimo lavoro oggi!",
      avanzato:
        "Registrazione dell'attività svolta (data, meteo, intervento) per continuità con il gruppo successivo.",
    },
  ],
  rosmarino: [
    {
      numero: 1,
      titolo: "Osservo e annuso piano gli aghi",
      base: "Guardo i rametti di rosmarino: gli aghi sono verdi e profumati? Ci sono piccoli fiori azzurri visitati dalle api?",
      avanzato:
        "Osservazione della chioma aromatica: controllo la lignificazione dei rami e la fioritura utile agli impollinatori.",
    },
    {
      numero: 2,
      titolo: "Tocco la terra per sentire se è ben asciutta",
      base: "Appoggio due dita sul terreno: il rosmarino preferisce la terra asciutta e tanto sole.",
      avanzato:
        "Controllo dell'umidità nei primi centimetri: specie xerofila mediterranea che soffre l'eccesso di umidità.",
    },
    {
      numero: 3,
      titolo: "Do pochissima acqua solo se serve",
      base: "Se il terreno è molto secco da tanti giorni (soprattutto in vaso), verso poca acqua alla base senza bagnare le foglie.",
      avanzato:
        "Irrigazione parca e distanziata solo in caso di siccità prolungata, evitando ristagni nel sottovaso.",
    },
    {
      numero: 4,
      titolo: "Tolgo i rametti secchi",
      base: "Rimuovo con delicatezza le parti secche alla base così la pianta respira meglio.",
      avanzato:
        "Rimozione del secco basale per favorire l'arieggiamento e prevenire muffe radicali.",
    },
    {
      numero: 5,
      titolo: "Saluto e segno sul diario",
      base: "Sento il profumo sulle dita, faccio un bel respiro e metto la spunta!",
      avanzato:
        "Annotazione dell'intervento e dello stato della pianta aromatica sul registro di laboratorio.",
    },
  ],
  fico_india: [
    {
      numero: 1,
      titolo: "Osservo le pale (cladodi) a distanza sicura",
      base: "Guardo le pale verdi e spesse del fico d'India senza toccarle a mani nude: hanno spine sottili che proteggono la pianta!",
      avanzato:
        "Osservazione visiva di sicurezza (senza contatto diretto per via dei glochidi): verifico il turgore dei cladodi e lo stato dei frutti.",
    },
    {
      numero: 2,
      titolo: "Controllo il terreno con i guanti",
      base: "Osservo che la terra intorno sia asciutta e ben drenata: il fico d'India ama i sassi e il sole del Salento.",
      avanzato:
        "Verifica del drenaggio del substrato: Opuntia ficus-indica è una succulenta xerofila che accumula acqua nei cladodi.",
    },
    {
      numero: 3,
      titolo: "Non annaffio di routine (si arrangia con la pioggia!)",
      base: "Il fico d'India conserva già l'acqua dentro le sue pale spesse: in terra piena non serve annaffiarlo! Solo in vaso d'estate si dà un goccio d'acqua se è arido da settimane.",
      avanzato:
        "Nessuna irrigazione di routine: l'eccesso idrico causa marciumi radicali. In campo aperto vive con le sole piogge; irrigazione eccezionale solo in vaso durante estati torride.",
    },
    {
      numero: 4,
      titolo: "Pulisco intorno solo con guanti spessi",
      base: "Con l'aiuto dell'educatore e guanti spessi, tolgo eventuali erbacce o foglie cadute lontano dalle spine.",
      avanzato:
        "Manutenzione perimetrale in sicurezza con DPI (guanti antitaglio/antispina) e controllo delle erbe infestanti.",
    },
    {
      numero: 5,
      titolo: "Saluto e segno sul diario",
      base: "Tolgo i guanti con cura, faccio un bel respiro e metto la spunta: missione compiuta in sicurezza!",
      avanzato:
        "Registrazione dell'osservazione e verifica del rispetto delle norme di sicurezza del laboratorio Agropia.",
    },
  ],
  garofano: [
    {
      numero: 1,
      titolo: "Mi fermo e osservo boccioli e foglie",
      base: "Guardo gli steli e i petali del garofano di Taviano: sono dritti, colorati e profumati?",
      avanzato:
        "Osservazione visiva iniziale: controllo il turgore degli steli, lo stato dei boccioli e l'eventuale presenza di parassiti.",
    },
    {
      numero: 2,
      titolo: "Tocco piano la terra",
      base: "Appoggio due dita sul terreno: se è asciutto e chiaro il garofano ha bisogno d'acqua, se è fresco no.",
      avanzato:
        "Verifica tattile dell'umidità nei primi 3 cm di suolo (o lettura del sensore IoT di serra/campo).",
    },
    {
      numero: 3,
      titolo: "Do acqua moderata alla base",
      base: "Se la terra è asciutta, verso poca acqua vicino alle radici nelle ore fresche, senza bagnare i fiori.",
      avanzato:
        "Irrigazione localizzata alla base nelle ore fresche del mattino per prevenire malattie fungine sui petali.",
    },
    {
      numero: 4,
      titolo: "Pulisco i fiori appassiti con cura",
      base: "Tolgo i petali secchi caduti sul vaso o sul sentiero e li metto nel secchio del verde.",
      avanzato:
        "Rimozione dei fiori sfioriti (cimatura leggera) e raccolta dei residui per il compostaggio.",
    },
    {
      numero: 5,
      titolo: "Saluto e segno sul diario",
      base: "Faccio un bel respiro profondo e metto la spunta: ho fatto un ottimo lavoro oggi!",
      avanzato:
        "Registrazione dell'attività svolta (data, meteo, intervento) per continuità con il gruppo successivo.",
    },
  ],
};

const STAGIONI: {
  id: StagioneKey;
  label: string;
  olfatto: { base: string; avanzato: string };
  tatto: { base: string; avanzato: string };
  udito: { base: string; avanzato: string };
  vista: { base: string; avanzato: string };
}[] = [
  {
    id: "primavera",
    label: "Primavera",
    olfatto: {
      base: "Profumo dolce di fiori di garofano, rosmarino fiorito ed erba fresca dopo la rugiada.",
      avanzato:
        "Oli essenziali di rosmarino in fioritura, garofani delle serre di Taviano e zagara degli agrumi.",
    },
    tatto: {
      base: "Foglie tenere e nuove, petali morbidi e pietra calda del mattino.",
      avanzato:
        "Contrasto tattile graduato tra germogli teneri, terra rossa umida e pietra calcarea dei muretti a secco.",
    },
    udito: {
      base: "Cinguettio leggero al mattino presto e il ronzio gentile delle api sui fiori.",
      avanzato:
        "Paesaggio sonoro naturale a bassa intensità: impollinatori attivi e brezza moderata tra gli ulivi.",
    },
    vista: {
      base: "Verde brillante dei germogli, piccoli fiori viola di lavanda e cielo azzurro chiaro.",
      avanzato:
        "Fioritura delle essenze mediterranee e risveglio vegetativo nelle campagne del Basso Salento.",
    },
  },
  {
    id: "estate",
    label: "Estate",
    olfatto: {
      base: "Odore caldo di fico maturo, salvia, timo e brezza che arriva dal mare Ionio.",
      avanzato:
        "Aromi intensificati dal sole su macchia mediterranea (timo, origano, fico) e salsedine da Mancaversa.",
    },
    tatto: {
      base: "Corteccia rugosa dell'ulivo all'ombra e foglie fresche di menta bagnate d'acqua.",
      avanzato:
        "Esplorazione sicura all'ombra delle pergole: tronchi secolari, foglie aromatiche e frutti lisci da raccogliere con guanti.",
    },
    udito: {
      base: "Il ritmo costante delle foglie mosse dal vento nelle ore fresche del mattino.",
      avanzato:
        "Attività consigliate tra le 8:00 e le 10:30 per godere del silenzio fresco prima del picco sonoro delle cicale.",
    },
    vista: {
      base: "Giallo caldo dei fichi d'India maturi e verde argento delle foglie d'ulivo.",
      avanzato:
        "Maturazione dei frutti di Opuntia (fico d'India) per il laboratorio Agropia e riflessi argentei degli uliveti.",
    },
  },
  {
    id: "autunno",
    label: "Autunno",
    olfatto: {
      base: "Profumo buono di terra rossa bagnata dopo la prima pioggia e olive appena raccolte.",
      avanzato:
        "Petrichor tipico della terra rossa salentina dopo le prime piogge e aroma erbaceo delle olive in frantoio.",
    },
    tatto: {
      base: "Olive lisce e tonde nei cesti, terra morbida da preparare per i nuovi semi.",
      avanzato:
        "Selezione manuale e ordinata delle olive, preparazione del letto di semina per ortaggi autunnali.",
    },
    udito: {
      base: "Foglie secche che scricchiolano piano sotto le scarpe e pioggerella lenta.",
      avanzato:
        "Ritmi naturali prevedibili: vento di scirocco leggero e suoni morbidi della raccolta in campagna.",
    },
    vista: {
      base: "Colori caldi ocra, verde scuro e tramonti rosa morbidi sul mare.",
      avanzato:
        "Luce radente a basso abbagliamento ideale per attività fotografiche del Progetto Radici.",
    },
  },
  {
    id: "inverno",
    label: "Inverno",
    olfatto: {
      base: "Profumo fresco di agrumi (arance e limoni) e di terra pulita dal vento di tramontana.",
      avanzato:
        "Note agrumate degli orti storici, finocchietto selvatico e aria limpida tipica delle giornate di tramontana.",
    },
    tatto: {
      base: "Bucce ruvide di arancia e legno caldo nel laboratorio al chiuso.",
      avanzato:
        "Attività protette in serra tiepida: semina in alveolo, riconoscimento tattile di semi e manutenzione attrezzi.",
    },
    udito: {
      base: "Silenzio tranquillo della serra e gocce leggere sul tetto quando piove.",
      avanzato:
        "Ambiente acusticamente ovattato in serra didattica, ottimo per sessioni di concentrazione e contabilità.",
    },
    vista: {
      base: "Arancione brillante degli agrumi, verde calmo del rosmarino sempre vivo.",
      avanzato:
        "Colture invernali resilienti (cavoli, cicorie salentine, fiori recisi in serra) e luce invernale limpida.",
    },
  },
];

export function SensorialeClient({
  initialMeteo,
}: {
  initialMeteo: MeteoCampoTaviano;
}) {
  const { level, calmMode, dyslexiaFont, speakText } = useAccessibility();
  const isBase = level === "base" || dyslexiaFont;

  const [meteo, setMeteo] = useState<MeteoCampoTaviano>(initialMeteo);
  const [pianta, setPianta] = useState<PiantaId>("ulivo");
  const [modalita, setModalita] = useState<ModalitaPianta>(
    calmMode ? "calma" : isBase ? "bambini" : "ragazzi"
  );
  const [narrazione, setNarrazione] = useState<string>(
    "Ciao... sono il tuo Ulivo del Salento qui a Taviano. Premi il pulsante qui sotto per ascoltare come mi sento oggi con il meteo reale del nostro territorio."
  );
  const [sorgente, setSorgente] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [stagione, setStagione] = useState<StagioneKey>("primavera");

  const passiAttivi = PASSI_PER_PIANTA[pianta];
  const piantaLabel =
    PIANTE.find((p) => p.id === pianta)?.label ?? "Ulivo del Salento";

  function handleSelectPianta(nextPianta: PiantaId) {
    setPianta(nextPianta);
    setCompletedSteps([]);
  }

  async function handleAscoltaPianta(selectedMode?: ModalitaPianta) {
    const modeToUse = selectedMode ?? modalita;
    if (selectedMode) setModalita(selectedMode);
    setLoading(true);
    try {
      const res = await fetch("/api/pianta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ modalita: modeToUse, pianta }),
      });
      const json = await res.json();
      if (json.ok && json.narrazione) {
        setNarrazione(json.narrazione);
        setSorgente(json.sorgenteAi ?? "locale");
        if (json.meteo) setMeteo(json.meteo);
      }
    } catch {
      setNarrazione(
        "Ciao... oggi preferisco restare un attimo in silenzio. Respira piano e riprova tra poco."
      );
    } finally {
      setLoading(false);
    }
  }

  function toggleStep(num: number) {
    setCompletedSteps((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  }

  const stagioneAttiva =
    STAGIONI.find((s) => s.id === stagione) ?? STAGIONI[0];

  const allDone = completedSteps.length === passiAttivi.length;

  const tempQualitativa =
    meteo.temperatura < 14
      ? "Aria fresca"
      : meteo.temperatura > 27
        ? "Giornata calda"
        : "Clima mite";
  const umiditaQualitativa =
    meteo.umiditaAria > 75
      ? "Aria umida"
      : meteo.umiditaAria < 45
        ? "Aria asciutta"
        : "Aria equilibrata";
  const ventoQualitativo =
    meteo.ventoMs > 6 ? "Vento vivace" : "Brezza leggera";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Intestazione */}
      <header className="max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
          Modulo 1 · Natura, Calma & Routine Prevedibile
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#1f2d26] sm:text-4xl">
          La Pianta Ti Parla & Percorsi Sensoriali
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#45554d]">
          {isBase
            ? "Qui puoi scoprire come stanno le piante di Taviano oggi, ascoltare la loro voce calma e fare un piccolo passo alla volta per prendertene cura."
            : "Integra dati meteorologici reali di Taviano (Open-Meteo) ed eventuali sensori di campo (Dati_Smart) in narrazioni calibrate, affiancate da una routine strutturata TEACCH in 5 passi specifici per pianta e dalla mappa sensoriale stagionale del Salento."}
        </p>
      </header>

      {/* Dati Reali del Campo di Taviano (in Modalità Calma: solo descrizioni qualitative, zero numeri) */}
      <section
        aria-label="Condizioni attuali del campo di Taviano"
        className="mt-8 rounded-2xl border border-[#ded9cc] bg-white p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#efece2] pb-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#2d5a47]">
            <CloudSun className="h-4 w-4" aria-hidden="true" />
            <span>{meteo.localita}</span>
          </div>
          <span className="text-xs font-medium text-[#45554d]">
            Fonte: {meteo.fonteSensore ?? "Open-Meteo Taviano"}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-[#f7f5ee] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#45554d]">
              <Thermometer className="h-4 w-4 text-[#b87d3b]" aria-hidden="true" />
              <span>Temperatura</span>
            </div>
            <p className="mt-1 text-lg font-bold text-[#1f2d26]">
              {calmMode ? tempQualitativa : `${meteo.temperatura} °C`}
            </p>
          </div>
          <div className="rounded-xl bg-[#f7f5ee] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#45554d]">
              <Droplets className="h-4 w-4 text-[#2d5366]" aria-hidden="true" />
              <span>Umidità aria</span>
            </div>
            <p className="mt-1 text-lg font-bold text-[#1f2d26]">
              {calmMode ? umiditaQualitativa : `${meteo.umiditaAria}%`}
            </p>
          </div>
          <div className="rounded-xl bg-[#f7f5ee] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#45554d]">
              <Wind className="h-4 w-4 text-[#2d5a47]" aria-hidden="true" />
              <span>Brezza</span>
            </div>
            <p className="mt-1 text-lg font-bold text-[#1f2d26]">
              {calmMode ? ventoQualitativo : `${meteo.ventoMs} m/s`}
            </p>
          </div>
          <div className="rounded-xl bg-[#f7f5ee] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#45554d]">
              <Leaf className="h-4 w-4 text-[#2d5a47]" aria-hidden="true" />
              <span>
                {!calmMode &&
                meteo.umiditaSuolo !== null &&
                meteo.umiditaSuolo !== undefined
                  ? "Umidità suolo"
                  : "Cielo"}
              </span>
            </div>
            <p className="mt-1 text-base font-bold text-[#1f2d26]">
              {!calmMode &&
              meteo.umiditaSuolo !== null &&
              meteo.umiditaSuolo !== undefined
                ? `${meteo.umiditaSuolo}%`
                : meteo.descrizione}
            </p>
          </div>
        </div>
      </section>

      {/* Sezione 1: La Pianta Ti Parla */}
      <section className="mt-8 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#1f2d26]">
              La Pianta Ti Parla
            </h2>
            <p className="mt-1 text-sm text-[#45554d]">
              Scegli una pianta del Salento e il modo in cui vuoi sentirla raccontare la sua giornata.
            </p>
          </div>
          {sorgente && (
            <span className="rounded-full bg-[#efece2] px-3 py-1 text-xs font-medium text-[#45554d]">
              {sorgente === "locale"
                ? "Narrazione calma integrata"
                : `Narrazione AI (${sorgente})`}
            </span>
          )}
        </div>

        {/* Scelta Pianta */}
        <div className="mt-5">
          <p className="text-xs font-bold tracking-wider text-[#45554d] uppercase">
            1. Scegli la pianta
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {PIANTE.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPianta(p.id)}
                aria-pressed={pianta === p.id}
                className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  pianta === p.id
                    ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                    : "border-[#ded9cc] bg-[#f7f5ee] text-[#1f2d26] hover:bg-[#efece2]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scelta Modalità */}
        <div className="mt-5">
          <p className="text-xs font-bold tracking-wider text-[#4d5e55] uppercase">
            2. Scegli il tono della voce
          </p>
          <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
            {[
              {
                id: "bambini" as ModalitaPianta,
                title: "Base / Semplice",
                desc: "Frasi brevi e affettuose su sole, acqua e terra.",
              },
              {
                id: "ragazzi" as ModalitaPianta,
                title: "Avanzato / Agronomia",
                desc: "Collega meteo reale e fisiologia della pianta.",
              },
              {
                id: "calma" as ModalitaPianta,
                title: "Calma Sensoriale",
                desc: "Ritmo lentissimo, zero numeri, utile per rilassarsi.",
              },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleAscoltaPianta(m.id)}
                aria-pressed={modalita === m.id}
                className={`rounded-2xl border p-4 text-left transition-colors ${
                  modalita === m.id
                    ? "border-[#2d5a47] bg-[#edf4f0]"
                    : "border-[#ded9cc] bg-[#fbfaf6] hover:bg-[#f2efe7]"
                }`}
              >
                <span className="block text-sm font-bold text-[#1f2d26]">
                  {m.title}
                </span>
                <span className="mt-1 block text-xs text-[#4d5e55]">
                  {m.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Box Narrazione + Voce Lenta */}
        <div className="mt-6 rounded-2xl border border-[#cfe0d7] bg-[#f4f8f5] p-6">
          <div role="status" aria-live="polite">
            {loading ? (
              <div className="flex items-center gap-3 py-4 text-sm text-[#2d5a47]">
                <Loader2
                  className={`h-5 w-5 ${calmMode ? "" : "animate-spin"}`}
                  aria-hidden="true"
                />
                <span>Sto ascoltando la pianta con calma...</span>
              </div>
            ) : (
              <p className="text-lg leading-relaxed text-[#1f2d26]">
                {narrazione}
              </p>
            )}
          </div>

          <div className="no-print mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={() => handleAscoltaPianta()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2d5a47] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#204335] disabled:opacity-60"
            >
              <Leaf className="h-4 w-4" aria-hidden="true" />
              <span>Genera nuova voce della pianta</span>
            </button>

            <button
              type="button"
              onClick={() => speakText(narrazione)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#2d5366] bg-white px-5 py-2.5 text-sm font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Leggi ad alta voce (lenta)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Sezione 2: Routine Visiva Prevedibile in 5 Passi (TEACCH, specifica per pianta) */}
      <section className="print-card mt-12 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
              Apprendimento strutturato · Un passo alla volta
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
              Cura di {piantaLabel} in 5 Passi Prevedibili
            </h2>
            <p className="mt-1 text-sm text-[#45554d]">
              Tocca ogni passo quando lo hai completato. I passi si adattano automaticamente alla pianta scelta sopra.
            </p>
          </div>

          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCompletedSteps([])}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2 text-xs font-semibold text-[#45554d] hover:bg-[#efece2]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ricomincia</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-[#f7f5ee] px-3 py-2 text-xs font-semibold text-[#1f2d26] hover:bg-[#efece2]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Stampa scheda</span>
            </button>
          </div>
        </div>

        {/* Barra progresso calma con annuncio screen reader */}
        <div className="mt-5">
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="flex items-center justify-between text-xs font-semibold text-[#2d5a47]"
          >
            <span>
              Passi completati: {completedSteps.length} di {passiAttivi.length}
            </span>
            {allDone && <span>Percorso completato con calma!</span>}
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#efece2]">
            <div
              className="h-full rounded-full bg-[#2d5a47] transition-all"
              style={{
                width: `${(completedSteps.length / passiAttivi.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <ol className="mt-6 space-y-3">
          {passiAttivi.map((step) => {
            const done = completedSteps.includes(step.numero);
            return (
              <li key={step.numero}>
                <button
                  type="button"
                  onClick={() => toggleStep(step.numero)}
                  aria-pressed={done}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors ${
                    done
                      ? "border-[#2d5a47] bg-[#edf4f0]"
                      : "border-[#ded9cc] bg-[#fbfaf6] hover:bg-[#f4f1e8]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      done
                        ? "bg-[#2d5a47] text-white"
                        : "border border-[#c8c1b0] bg-white text-[#2d5a47]"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      step.numero
                    )}
                  </span>
                  <div className="flex-1">
                    <span className="block text-base font-bold text-[#1f2d26]">
                      Passo {step.numero} — {step.titolo}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#45554d]">
                      {isBase ? step.base : step.avanzato}
                    </span>
                  </div>
                  <span className="mt-1 hidden text-xs font-semibold text-[#2d5a47] sm:inline-flex sm:items-center sm:gap-1">
                    {done ? (
                      "Fatto"
                    ) : (
                      <>
                        <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Segna</span>
                      </>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {allDone && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 rounded-2xl border border-[#2d5a47] bg-[#e7f0eb] p-4 text-sm font-semibold text-[#1f4234]"
          >
            Ottimo lavoro! Hai completato tutti i 5 passi con ordine e attenzione. La tua pianta ti ringrazia.
          </div>
        )}
      </section>

      {/* Sezione 3: Mappa Sensoriale del Salento (4 Sensi x 4 Stagioni) */}
      <section className="mt-12 rounded-3xl border border-[#ded9cc] bg-white p-6 sm:p-8">
        <p className="text-xs font-bold tracking-wider text-[#2d5a47] uppercase">
          Radici & Place Attachment · Taviano e Basso Salento
        </p>
        <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1f2d26]">
          Mappa Sensoriale del Salento (4 Sensi × 4 Stagioni)
        </h2>
        <p className="mt-1 text-sm text-[#4d5e55]">
          Scegli una stagione per esplorare gli odori, i materiali, i suoni e i colori tipici della nostra terra.
        </p>

        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Stagioni del Salento">
          {STAGIONI.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={stagione === s.id}
              onClick={() => setStagione(s.id)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                stagione === s.id
                  ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                  : "border-[#ded9cc] bg-[#f7f5ee] text-[#1f2d26] hover:bg-[#efece2]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            {
              nome: "Olfatto — Profumi della terra",
              icon: Flower2,
              accent: "bg-[#edf4f0] text-[#2d5a47]",
              testo: isBase
                ? stagioneAttiva.olfatto.base
                : stagioneAttiva.olfatto.avanzato,
            },
            {
              nome: "Tatto — Materiali da esplorare",
              icon: Hand,
              accent: "bg-[#f6ecdf] text-[#8a5b24]",
              testo: isBase
                ? stagioneAttiva.tatto.base
                : stagioneAttiva.tatto.avanzato,
            },
            {
              nome: "Udito — Suoni calmi del campo",
              icon: Ear,
              accent: "bg-[#e5eff4] text-[#2d5366]",
              testo: isBase
                ? stagioneAttiva.udito.base
                : stagioneAttiva.udito.avanzato,
            },
            {
              nome: "Vista — Colori del Salento",
              icon: Eye,
              accent: "bg-[#efece2] text-[#3c4d44]",
              testo: isBase
                ? stagioneAttiva.vista.base
                : stagioneAttiva.vista.avanzato,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.nome}
                className="flex flex-col justify-between rounded-2xl border border-[#ded9cc] bg-[#fbfaf6] p-5"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.accent}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-bold text-[#1f2d26]">
                      {card.nome}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#4d5e55]">
                    {card.testo}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakText(`${stagioneAttiva.label}, ${card.nome}. ${card.testo}`)
                  }
                  className="no-print mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#d6d0c0] bg-white px-3 py-1.5 text-xs font-semibold text-[#2d5366] hover:bg-[#e5eff4]"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ascolta questa scheda</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
