export type FasciaScolastica = "primaria" | "medie" | "entrambe";

export interface PillolaDidattica {
  id: string;
  numero: number;
  categoria: string;
  fascia: FasciaScolastica;
  fasciaLabel: string;
  titolo: string;
  testoBase: string;
  testoApprofondito: string;
  audioText: string;
  sfidaPratica: string;
  accentBg: string;
  accentText: string;
  imageUrl: string;
  imageAlt: string;
  videoId?: string;
  videoTitle?: string;
  iconName:
    | "leaf"
    | "sparkles"
    | "sprout"
    | "droplets"
    | "sun"
    | "flower"
    | "bug"
    | "utensils";
}

export const PILLOLE_DIDATTICHE: PillolaDidattica[] = [
  {
    id: "km-zero",
    numero: 1,
    categoria: "Filiera Corta",
    fascia: "entrambe",
    fasciaLabel: "Primaria & Medie",
    titolo: "Perché scegliere il Km 0?",
    testoBase:
      "La frutta e gli ortaggi di Taviano non fanno lunghi viaggi in camion o aereo. Arrivano freschissimi, sono più buoni e mantengono l'aria più pulita.",
    testoApprofondito:
      "Scegliere prodotti a filiera corta riduce le emissioni di CO₂ legate al trasporto, sostiene gli agricoltori locali e preserva la freschezza nutrizionale degli alimenti raccolti a giusta maturazione.",
    audioText:
      "Pillola uno, filiera corta. Perché scegliere il chilometro zero? Perché i prodotti di Taviano non viaggiano dall'altra parte del mondo, arrivano freschissimi e aiutano l'aria e la natura.",
    sfidaPratica:
      "A casa o a mensa, guarda da dove viene la frutta che mangi oggi: è cresciuta vicino a te?",
    accentBg: "bg-[#f6ecdf]",
    accentText: "text-[#7b5120]",
    imageUrl: "/images/academy/pillola-semi-stagioni.jpg",
    imageAlt: "Cesto di frutta, ortaggi e semi locali del Salento",
    videoId: "FVkAG1s4H00",
    videoTitle: "Pillola video: I frutti buoni del nostro territorio",
    iconName: "leaf",
  },
  {
    id: "dino-eroe",
    numero: 2,
    categoria: "Dino-Eroe",
    fascia: "primaria",
    fasciaLabel: "Primo Ciclo (Primaria)",
    titolo: "Diventa un Custode della Natura",
    testoBase:
      "Mangiando frutta di stagione del nostro Salento aiuti le api, gli agricoltori del paese e tutti gli animali che vivono nelle campagne.",
    testoApprofondito:
      "Ogni scelta quotidiana ha un impatto sull'ecosistema: preferire prodotti locali di stagione protegge la biodiversità rurale e valorizza il lavoro di chi cura il paesaggio salentino.",
    audioText:
      "Pillola due, Dino Eroe. Mangiando frutta locale e di stagione aiuti le api, gli agricoltori di Taviano e tutta la natura del Salento.",
    sfidaPratica:
      "Scegli un frutto di stagione per la tua merenda e ringrazia mentalmente la terra e le api che lo hanno reso possibile.",
    accentBg: "bg-[#edf4f0]",
    accentText: "text-[#2d5a47]",
    imageUrl: "/images/salento-sensory-hero.jpg",
    imageAlt: "Paesaggio naturale e campagna del Salento",
    videoId: "JKOBJXJMIfg",
    videoTitle: "Pillola video: Scopriamo la campagna insieme",
    iconName: "sparkles",
  },
  {
    id: "suolo-vivo",
    numero: 3,
    categoria: "Suolo Vivo",
    fascia: "primaria",
    fasciaLabel: "Primo Ciclo (Primaria)",
    titolo: "La terra non è sporco: è un mondo vivo!",
    testoBase:
      "Sotto i nostri piedi vivono milioni di piccoli amici: lombrichi, radici e batteri buoni. Insieme trasformano le foglie secche in nutrimento per le piante.",
    testoApprofondito:
      "Un solo cucchiaino di suolo fertile contiene più microrganismi degli esseri umani sulla Terra. Lombrichi, funghi micorrizici e humus rendono il terreno soffice, capace di trattenere acqua e nutrire le colture senza chimica eccessiva.",
    audioText:
      "Pillola tre, suolo vivo. La terra non è sporco, è un mondo vivo! Sotto i nostri piedi lavorano lombrichi, radici e piccoli organismi che nutrono le piante ogni giorno.",
    sfidaPratica:
      "Tocca con calma un po' di terra di un vaso o di un giardino: senti com'è fresca, soffice o profumata?",
    accentBg: "bg-[#f3eee4]",
    accentText: "text-[#6b4c2a]",
    imageUrl: "/images/academy/pillola-suolo-vivo.jpg",
    imageAlt: "Illustrazione del suolo fertile con germoglio, radici e lombrico sorridente",
    iconName: "sprout",
  },
  {
    id: "acqua-muretti",
    numero: 4,
    categoria: "Acqua & Paesaggio",
    fascia: "entrambe",
    fasciaLabel: "Primaria & Medie",
    titolo: "Il segreto dell'acqua e dei muretti a secco",
    testoBase:
      "Nel Salento d'estate fa caldo e piove poco. I muretti a secco riparano le piante dal vento, custodiscono l'umidità e offrono casa a lucertole e insetti utili.",
    testoApprofondito:
      "I muretti a secco (Patrimonio UNESCO) e le antiche cisterne rappresentano ingegneria ecologica: rallentano il deflusso dell'acqua piovana, prevengono l'erosione del suolo e creano microhabitat fondamentali per la fauna rurale.",
    audioText:
      "Pillola quattro, acqua e paesaggio. Nel Salento i muretti a secco riparano le piante dal vento, aiutano la terra a trattenere l'umidità e ospitano tanti piccoli animali utili.",
    sfidaPratica:
      "Quando annaffi una pianta, fallo la mattina presto o la sera: così l'acqua non evapora subito al sole.",
    accentBg: "bg-[#e9f2f6]",
    accentText: "text-[#2d5366]",
    imageUrl: "/images/academy/pillola-muretti-acqua.jpg",
    imageAlt: "Illustrazione di muretti a secco salentini, ulivi e orto irrigato con cura",
    iconName: "droplets",
  },
  {
    id: "stagionalita",
    numero: 5,
    categoria: "Ritmo delle Stagioni",
    fascia: "primaria",
    fasciaLabel: "Primo Ciclo (Primaria)",
    titolo: "Perché le fragole non crescono a gennaio?",
    testoBase:
      "Ogni pianta ha il suo tempo, proprio come noi. In inverno riposa sotto la terra fredda, in primavera fiorisce e in estate regala frutti dolci grazie al sole.",
    testoApprofondito:
      "Rispettare la stagionalità significa seguire il ciclo biologico naturale delle colture senza forzarle in serre riscaldate ad alto consumo energetico. Frutta e verdura di stagione hanno anche più vitamine e sapore.",
    audioText:
      "Pillola cinque, ritmo delle stagioni. Ogni pianta ha il suo tempo: d'inverno riposa, in primavera fiorisce e con il sole matura frutti dolci e ricchi di vitamine.",
    sfidaPratica:
      "Chiedi a un nonno o a un familiare qual era il suo frutto preferito d'estate quando aveva la tua età.",
    accentBg: "bg-[#fdf3e3]",
    accentText: "text-[#8a5a19]",
    imageUrl: "/images/agropia-fico-india.jpg",
    imageAlt: "Piante e frutti di stagione del territorio salentino",
    videoId: "BG6GAbl3560",
    videoTitle: "Pillola video: Amici della natura e delle stagioni",
    iconName: "sun",
  },
  {
    id: "impollinatori",
    numero: 6,
    categoria: "Impollinatori",
    fascia: "entrambe",
    fasciaLabel: "Primaria & Medie",
    titolo: "Il patto silenzioso tra fiori, api e cibo",
    testoBase:
      "Senza api, farfalle e bombi non avremmo ciliegie, pomodori, zucchine o pesche. Volando di fiore in fiore portano il polline e fanno nascere i frutti.",
    testoApprofondito:
      "Circa il 75% delle colture alimentari mondiali dipende almeno in parte dagli insetti impollinatori. Lasciare fasce di fiori spontanei ai bordi dei campi e ridurre i pesticidi è essenziale per la sicurezza alimentare.",
    audioText:
      "Pillola sei, impollinatori. Senza api, farfalle e bombi non avremmo gran parte della nostra frutta e verdura. Proteggere i fiori spontanei vuol dire proteggere il nostro cibo.",
    sfidaPratica:
      "Pianta sul balcone o nell'orto scolastico un vasetto di rosmarino, lavanda o basilico: le api lo adorano!",
    accentBg: "bg-[#f8efe2]",
    accentText: "text-[#7b5120]",
    imageUrl: "/images/academy/pillola-api-fiori.jpg",
    imageAlt: "Illustrazione di un'ape che impollina fiori bianchi di ciliegio e rosmarino",
    videoId: "2DjRrZNAIT0",
    videoTitle: "Pillola video: Dai fiori bianchi alle ciliegie con l'Ape",
    iconName: "bug",
  },
  {
    id: "semi-biodiversita",
    numero: 7,
    categoria: "Semi & Biodiversità",
    fascia: "medie",
    fasciaLabel: "Scuole Medie",
    titolo: "Ogni seme è una memoria antica del territorio",
    testoBase:
      "Esistono tanti tipi diversi di pomodori, ulivi e legumi locali. Custodire i semi antichi aiuta le piante a resistere meglio al caldo e alle malattie.",
    testoApprofondito:
      "L'agrobiodiversità è la nostra assicurazione contro i cambiamenti climatici: le varietà locali salentine (come il pomodoro regina, i legumi di Zollino o gli antichi fichi) si sono adattate per secoli a terreni aridi e ventosi.",
    audioText:
      "Pillola sette, semi e biodiversità. Custodire i semi antichi del Salento protegge varietà locali abituate al nostro clima caldo e rende l'agricoltura più forte e sostenibile.",
    sfidaPratica:
      "Fai una piccola ricerca in classe su un ortaggio o un frutto tipico del tuo comune e scopri la sua storia.",
    accentBg: "bg-[#edf4f0]",
    accentText: "text-[#2d5a47]",
    imageUrl: "/images/academy/pillola-semi-stagioni.jpg",
    imageAlt: "Illustrazione di semi locali, pomodori, olive e frutta del Salento",
    iconName: "flower",
  },
  {
    id: "zero-spreco",
    numero: 8,
    categoria: "Cibo & Rispetto",
    fascia: "medie",
    fasciaLabel: "Scuole Medie",
    titolo: "Dal campo alla mensa: il valore di ciò che mangiamo",
    testoBase:
      "Dietro ogni frutto ci sono mesi di sole, acqua e lavoro delle persone. Non sprecare il cibo significa rispettare la terra e chi la coltiva.",
    testoApprofondito:
      "Quando buttiamo cibo, sprechiamo anche l'acqua, il suolo fertile e l'energia usati per produrlo. Un'agricoltura inclusiva e sociale unisce tutela ambientale, dignità del lavoro e riduzione degli sprechi alimentari.",
    audioText:
      "Pillola otto, cibo e rispetto. Dietro ogni frutto ci sono acqua, sole e il lavoro degli agricoltori. Ridurre gli sprechi è il primo gesto per rispettare la terra.",
    sfidaPratica:
      "Osserva per una settimana se avanzi cibo: prova a chiedere porzioni giuste e trasforma la frutta matura in frullati.",
    accentBg: "bg-[#f3eef8]",
    accentText: "text-[#513b6e]",
    imageUrl: "/images/academy/pillola-muretti-acqua.jpg",
    imageAlt: "Orto coltivato con cura tra i muretti a secco del Salento",
    iconName: "utensils",
  },
];

/* ============================================================================
   GIOCO 1: SEMINA LA STAGIONE (Primaria · Accessibile con icone e audio)
   ============================================================================ */

export type StagioneId = "primavera" | "estate" | "autunno" | "inverno";

export interface StagioneOption {
  id: StagioneId;
  label: string;
  indizio: string;
  emoji: string;
  bgClass: string;
  borderClass: string;
}

export const STAGIONI_OPTIONS: StagioneOption[] = [
  {
    id: "primavera",
    label: "Primavera",
    indizio: "Fiori, api e prime giornate tiepide",
    emoji: "🌸",
    bgClass: "bg-[#fdf2f4]",
    borderClass: "border-[#e5b8c2]",
  },
  {
    id: "estate",
    label: "Estate",
    indizio: "Sole caldo e frutti dolci e succosi",
    emoji: "☀️",
    bgClass: "bg-[#fdf6e3]",
    borderClass: "border-[#e5cf94]",
  },
  {
    id: "autunno",
    label: "Autunno",
    indizio: "Vendemmia, olive e prime piogge",
    emoji: "🍂",
    bgClass: "bg-[#f8efe6]",
    borderClass: "border-[#dfb997]",
  },
  {
    id: "inverno",
    label: "Inverno",
    indizio: "Aria fresca, agrumi e riposo della terra",
    emoji: "❄️",
    bgClass: "bg-[#edf4f8]",
    borderClass: "border-[#b5d0de]",
  },
];

export interface StagioneItem {
  id: string;
  nome: string;
  emoji: string;
  indizio: string;
  stagioneCorretta: StagioneId;
  spiegazione: string;
}

export const GIOCO_STAGIONI_ITEMS: StagioneItem[] = [
  {
    id: "peschi-fiore",
    nome: "Peschi in fiore (Nuvole Rosa)",
    emoji: "🌷",
    indizio: "I rami si riempiono di fiori rosa e le api tornano a volare.",
    stagioneCorretta: "primavera",
    spiegazione:
      "Bravissimo! In primavera i peschi del Salento fioriscono e preparano i frutti per l'estate.",
  },
  {
    id: "pomodori-pesche",
    nome: "Pomodori rossi e Pesche dolci",
    emoji: "🍅",
    indizio: "Hanno bisogno di tanto sole caldo per diventare rossi e zuccherini.",
    stagioneCorretta: "estate",
    spiegazione:
      "Esatto! In estate il sole salentino matura pomodori, pesche, angurie e fichi.",
  },
  {
    id: "olive-uva",
    nome: "Raccolta delle Olive e dell'Uva",
    emoji: "🫒",
    indizio: "Le giornate si accorciano e nei frantoi nasce l'olio nuovo.",
    stagioneCorretta: "autunno",
    spiegazione:
      "Perfetto! In autunno si raccolgono le olive e l'uva, veri tesori della nostra terra.",
  },
  {
    id: "arance-carciofi",
    nome: "Arance, Mandarini e Carciofi",
    emoji: "🍊",
    indizio: "Ci danno tanta vitamina C quando fa freddo e la terra riposa.",
    stagioneCorretta: "inverno",
    spiegazione:
      "Ben fatto! Gli agrumi e i carciofi crescono d'inverno per darci energia nei mesi freddi.",
  },
  {
    id: "ciliegie",
    nome: "Ciliegie di Taviano",
    emoji: "🍒",
    indizio: "Nascono subito dopo i fiori bianchi, tra maggio e l'inizio del caldo.",
    stagioneCorretta: "primavera",
    spiegazione:
      "Ottimo! Le ciliegie arrivano in tarda primavera grazie al lavoro delle api sui fiori bianchi.",
  },
];

/* ============================================================================
   GIOCO 2: DAL SEME AL PIATTO — METTI IN ORDINE (Primaria & Medie, tap-to-order)
   ============================================================================ */

export interface SequenzaStep {
  id: string;
  ordineCorretto: number;
  emoji: string;
  titolo: string;
  descrizione: string;
}

export interface SequenzaStoria {
  id: string;
  titolo: string;
  fascia: string;
  intro: string;
  steps: SequenzaStep[];
}

export const GIOCO_SEQUENZE: SequenzaStoria[] = [
  {
    id: "ciliegia-ape",
    titolo: "Dal Fiore alla Ciliegia con l'Ape",
    fascia: "Primo Ciclo (Primaria)",
    intro:
      "Tocca le 4 carte nell'ordine giusto per raccontare come nasce una ciliegia di Taviano.",
    steps: [
      {
        id: "cil-1",
        ordineCorretto: 1,
        emoji: "🌼",
        titolo: "Sbocciano i fiori bianchi",
        descrizione: "In primavera l'albero di ciliegio si riempie di fiori.",
      },
      {
        id: "cil-2",
        ordineCorretto: 2,
        emoji: "🐝",
        titolo: "Arriva l'Ape Agritaly",
        descrizione: "L'ape vola da un fiore all'altro e porta il polline.",
      },
      {
        id: "cil-3",
        ordineCorretto: 3,
        emoji: "🍒",
        titolo: "Matura la ciliegia rossa",
        descrizione: "Con il sole e l'acqua il fiore diventa un frutto dolce.",
      },
      {
        id: "cil-4",
        ordineCorretto: 4,
        emoji: "🧺",
        titolo: "Raccolta a Km 0",
        descrizione: "Gli agricoltori raccolgono le ciliegie fresche per noi.",
      },
    ],
  },
  {
    id: "olio-salento",
    titolo: "Dall'Ulivo all'Olio del Salento",
    fascia: "Primaria & Medie",
    intro:
      "Metti in ordine le 4 fasi che trasformano le olive degli alberi secolari in olio extravergine.",
    steps: [
      {
        id: "oli-1",
        ordineCorretto: 1,
        emoji: "🌳",
        titolo: "Cura dell'uliveto",
        descrizione: "Durante l'anno si potano i rami e si protegge il suolo.",
      },
      {
        id: "oli-2",
        ordineCorretto: 2,
        emoji: "🫒",
        titolo: "Raccolta delle olive",
        descrizione: "In autunno le olive mature vengono raccolte con delicatezza.",
      },
      {
        id: "oli-3",
        ordineCorretto: 3,
        emoji: "⚙️",
        titolo: "Spremitura in frantoio",
        descrizione: "Le olive lavate vengono spremute a freddo in poche ore.",
      },
      {
        id: "oli-4",
        ordineCorretto: 4,
        emoji: "🥖",
        titolo: "Olio buono sul pane",
        descrizione: "L'olio nuovo arriva sulle tavole del territorio.",
      },
    ],
  },
  {
    id: "pomodoro-orto",
    titolo: "Il Viaggio del Pomodoro nell'Orto",
    fascia: "Scuole Medie",
    intro:
      "Ricostruisci la filiera corta del pomodoro, dal seme custodito fino alla tavola senza sprechi.",
    steps: [
      {
        id: "pom-1",
        ordineCorretto: 1,
        emoji: "🌱",
        titolo: "Semina nel suolo fertile",
        descrizione: "Il seme locale viene piantato nella terra ricca di humus.",
      },
      {
        id: "pom-2",
        ordineCorretto: 2,
        emoji: "💧",
        titolo: "Irrigazione goccia a goccia",
        descrizione: "La pianta cresce ricevendo l'acqua giusta senza sprechi.",
      },
      {
        id: "pom-3",
        ordineCorretto: 3,
        emoji: "🍅",
        titolo: "Maturazione al sole",
        descrizione: "I pomodori diventano rossi e ricchi di nutrienti.",
      },
      {
        id: "pom-4",
        ordineCorretto: 4,
        emoji: "🥗",
        titolo: "Raccolta e consumo locale",
        descrizione: "Arrivano in cucina freschi, a Km 0, e gli scarti diventano compost.",
      },
    ],
  },
];

/* ============================================================================
   GIOCO 3: CUSTODE DELLA TERRA — SCELTE CONSAPEVOLI (Scuole Medie & Primaria)
   ============================================================================ */

export interface SceltaCustodeOption {
  id: string;
  testo: string;
  corretta: boolean;
  feedback: string;
}

export interface ScenarioCustode {
  id: string;
  tema: string;
  fascia: string;
  situazione: string;
  opzioni: SceltaCustodeOption[];
}

export const GIOCO_CUSTODE_SCENARI: ScenarioCustode[] = [
  {
    id: "acqua-orto",
    tema: "Risparmio Idrico",
    fascia: "Primaria & Medie",
    situazione:
      "È una giornata calda di luglio nell'orto scolastico. Quando conviene annaffiare le piantine per non sprecare acqua?",
    opzioni: [
      {
        id: "a",
        testo: "Alle 13:00 sotto il sole forte, così le foglie si rinfrescano.",
        corretta: false,
        feedback:
          "Quasi! A mezzogiorno il sole fa evaporare subito l'acqua prima che arrivi alle radici. Prova un altro orario!",
      },
      {
        id: "b",
        testo: "La mattina presto o la sera, vicino alle radici.",
        corretta: true,
        feedback:
          "Ottima scelta! Con il fresco l'acqua entra bene nel terreno e nutre le radici senza evaporare.",
      },
      {
        id: "c",
        testo: "Con tanta acqua una volta al mese finché il campo si allaga.",
        corretta: false,
        feedback:
          "Riprova con calma: troppa acqua tutta insieme soffoca le radici e si spreca.",
      },
    ],
  },
  {
    id: "lombrichi",
    tema: "Suolo Vivo",
    fascia: "Primo Ciclo (Primaria)",
    situazione:
      "Mentre prepari la terra dell'orto scolastico trovi due lombrichi. Che cosa fai?",
    opzioni: [
      {
        id: "a",
        testo: "Li lascio tranquilli nella terra: sono grandi aiutanti delle piante.",
        corretta: true,
        feedback:
          "Bravissimo Custode! I lombrichi scavano piccole gallerie che portano aria e nutrimento alle radici.",
      },
      {
        id: "b",
        testo: "Li tolgo subito perché mangiano le verdure.",
        corretta: false,
        feedback:
          "In realtà i lombrichi non mangiano le piante sane: trasformano le foglie secche in terra fertile! Riprova.",
      },
    ],
  },
  {
    id: "fiori-bordi",
    tema: "Biodiversità",
    fascia: "Scuole Medie",
    situazione:
      "Ai bordi di un campo coltivato crescono fiori spontanei come margherite, trifoglio e borragine. Qual è la scelta più amica della terra?",
    opzioni: [
      {
        id: "a",
        testo: "Usare un diserbante chimico per avere il bordo completamente vuoto.",
        corretta: false,
        feedback:
          "Attenzione: i diserbanti tolgono cibo e rifugio agli insetti utili. Prova l'altra strada!",
      },
      {
        id: "b",
        testo: "Lasciare una fascia fiorita per nutrire api, farfalle e coccinelle.",
        corretta: true,
        feedback:
          "Scelta da vero esperto! Le fasce fiorite attirano impollinatori e insetti utili che proteggono naturalmente le colture.",
      },
    ],
  },
  {
    id: "merenda-km0",
    tema: "Filiera Corta & Stagionalità",
    fascia: "Scuole Medie",
    situazione:
      "A gennaio devi scegliere la frutta per la merenda a scuola. Quale scelta rispetta di più il legame con la tua terra?",
    opzioni: [
      {
        id: "a",
        testo: "Fragole arrivate in aereo da un altro continente.",
        corretta: false,
        feedback:
          "Rifletti: trasportare fragole fuori stagione in aereo consuma molta energia. C'è un'opzione più locale!",
      },
      {
        id: "b",
        testo: "Mandarini o arance di stagione coltivati nel territorio.",
        corretta: true,
        feedback:
          "Perfetto! Gli agrumi di gennaio sono di stagione, ricchi di vitamina C, a Km 0 e aiutano gli agricoltori locali.",
      },
    ],
  },
  {
    id: "scarti-compost",
    tema: "Economia Circolare",
    fascia: "Primaria & Medie",
    situazione:
      "Dopo il laboratorio di cucina restano bucce di mela, foglie di lattuga e gusci d'uovo. Come li trasformi in una risorsa per la terra?",
    opzioni: [
      {
        id: "a",
        testo: "Li metto nella compostiera per creare terriccio naturale (compost).",
        corretta: true,
        feedback:
          "Fantastico! In natura nulla si spreca: gli scarti vegetali tornano alla terra come concime naturale.",
      },
      {
        id: "b",
        testo: "Li butto nell'indifferenziato così scompaiono prima.",
        corretta: false,
        feedback:
          "Nell'indifferenziato gli scarti organici non possono nutrire la terra. Riprova con l'opzione circolare!",
      },
    ],
  },
];
