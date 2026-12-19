export type FasciaScolastica = "primaria" | "medie" | "entrambe";
export type GameTabId = "stagioni" | "sequenze" | "custode" | "dino_muretti";

export interface PillolaDidattica {
  id: string;
  numero: number;
  categoria: string;
  fascia: FasciaScolastica;
  fasciaLabel: string;
  tempoStimato: string;
  obiettivoDocente: string;
  titolo: string;
  testoPrimaria: string;
  testoMedie: string;
  spuntoDiscussione: string;
  audioTextPrimaria: string;
  audioTextMedie: string;
  sfidaPratica: string;
  accentBg: string;
  accentText: string;
  imageUrl: string;
  imageAlt: string;
  videoId?: string;
  videoTitle?: string;
  giocoCollegato: GameTabId;
  giocoLabel: string;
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
    fasciaLabel: "Primaria & Medie (6–14 anni)",
    tempoStimato: "5–10 min",
    obiettivoDocente: "Comprendere filiera corta, stagionalità e impatto ambientale.",
    titolo: "Perché parlare di Km 0?",
    testoPrimaria:
      "La frutta e gli ortaggi di Taviano crescono vicino a casa nostra. Arrivano freschi in tavola e ci fanno conoscere il lavoro degli agricoltori del paese.",
    testoMedie:
      "Il Km 0 riduce i passaggi tra campo e tavola e sostiene l'economia locale. Dal punto di vista ambientale, però, i chilometri non sono l'unico fattore: contano molto anche la stagionalità, il metodo di coltivazione (campo aperto vs serre riscaldate) e la riduzione degli sprechi.",
    spuntoDiscussione:
      "Secondo voi, inquina meno un pomodoro coltivato a 10 km in serra riscaldata d'inverno o un'arancia di stagione coltivata all'aperto a 80 km?",
    audioTextPrimaria:
      "Pillola uno, filiera corta. La frutta e gli ortaggi di Taviano crescono vicino a casa nostra. Arrivano freschi e ci fanno conoscere chi coltiva la nostra terra.",
    audioTextMedie:
      "Pillola uno, filiera corta. Il chilometro zero sostiene gli agricoltori locali, ma l'impatto ambientale dipende anche da stagionalità, metodo di coltivazione e sprechi. Un ottimo tema su cui discutere in classe.",
    sfidaPratica:
      "A casa o a mensa, guarda l'etichetta della frutta di oggi: da dove arriva ed è di stagione?",
    accentBg: "bg-[#f6ecdf]",
    accentText: "text-[#7b5120]",
    imageUrl: "/images/academy/pillola-semi-stagioni.jpg",
    imageAlt: "Cesto di frutta, ortaggi e semi locali del Salento",
    videoId: "FVkAG1s4H00",
    videoTitle: "Pillola video: I frutti buoni del nostro territorio",
    giocoCollegato: "custode",
    giocoLabel: "Gioca: Custode della Terra",
    iconName: "leaf",
  },
  {
    id: "dino-eroe",
    numero: 2,
    categoria: "Custodi della Natura",
    fascia: "primaria",
    fasciaLabel: "Primaria (6–10 anni)",
    tempoStimato: "5 min",
    obiettivoDocente: "Avvicinare i più piccoli al rispetto della campagna locale.",
    titolo: "Diventa un Custode della Natura",
    testoPrimaria:
      "Quando scegli frutta di stagione del nostro Salento, aiuti le api, gli agricoltori del paese e tutti gli animali che vivono nelle campagne.",
    testoMedie:
      "Ogni scelta alimentare quotidiana ha effetti sull'ecosistema rurale: preferire prodotti locali di stagione protegge la biodiversità delle campagne e valorizza chi cura il paesaggio.",
    spuntoDiscussione:
      "Quali piccoli gesti quotidiani a scuola possono aiutare la natura del nostro territorio?",
    audioTextPrimaria:
      "Pillola due, Custodi della Natura. Quando scegli frutta di stagione del Salento, aiuti le api, gli agricoltori e gli animali della campagna.",
    audioTextMedie:
      "Pillola due, Custodi della Natura. Le nostre scelte quotidiane influenzano il paesaggio rurale e la biodiversità del territorio.",
    sfidaPratica:
      "Scegli un frutto di stagione per la tua merenda e scopri il suo nome e il suo profumo.",
    accentBg: "bg-[#edf4f0]",
    accentText: "text-[#2d5a47]",
    imageUrl: "/images/salento-sensory-hero.jpg",
    imageAlt: "Paesaggio naturale e campagna del Salento",
    videoId: "JKOBJXJMIfg",
    videoTitle: "Pillola video: Scopriamo la campagna insieme",
    giocoCollegato: "stagioni",
    giocoLabel: "Gioca: Semina la Stagione",
    iconName: "sparkles",
  },
  {
    id: "suolo-vivo",
    numero: 3,
    categoria: "Suolo Vivo",
    fascia: "primaria",
    fasciaLabel: "Primaria (6–10 anni)",
    tempoStimato: "5–8 min",
    obiettivoDocente: "Scoprire il suolo come ecosistema vivo (lombrichi, radici, humus).",
    titolo: "La terra non è sporco: è un mondo vivo!",
    testoPrimaria:
      "Sotto i nostri piedi vivono tanti piccoli aiutanti: lombrichi, radici e batteri buoni. Insieme trasformano le foglie secche in cibo per le piante.",
    testoMedie:
      "Un solo cucchiaino di suolo fertile ospita miliardi di microrganismi. Lombrichi, funghi micorrizici e sostanza organica (humus) mantengono il terreno poroso, trattengono l'acqua e riducono il bisogno di fertilizzanti chimici.",
    spuntoDiscussione:
      "Perché un terreno coperto di foglie ed erbe trattiene meglio l'acqua rispetto a un terreno nudo e compatto?",
    audioTextPrimaria:
      "Pillola tre, suolo vivo. La terra non è sporco, è un mondo vivo! Lombrichi e radici lavorano sotto i nostri piedi per nutrire le piante.",
    audioTextMedie:
      "Pillola tre, suolo vivo. Microrganismi, lombrichi e humus rendono il terreno fertile e capace di trattenere l'acqua in modo naturale.",
    sfidaPratica:
      "Tocca con calma un po' di terra di un vaso o di un giardino: è fresca, soffice o profumata?",
    accentBg: "bg-[#f3eee4]",
    accentText: "text-[#6b4c2a]",
    imageUrl: "/images/academy/pillola-suolo-vivo.jpg",
    imageAlt: "Illustrazione del suolo fertile con germoglio, radici e lombrico sorridente",
    giocoCollegato: "custode",
    giocoLabel: "Gioca: Missione Lombrichi",
    iconName: "sprout",
  },
  {
    id: "acqua-muretti",
    numero: 4,
    categoria: "Acqua & Paesaggio",
    fascia: "entrambe",
    fasciaLabel: "Primaria & Medie (6–14 anni)",
    tempoStimato: "8–10 min",
    obiettivoDocente: "Collegare architettura rurale salentina (muretti a secco) e risparmio idrico.",
    titolo: "Il segreto dell'acqua e dei muretti a secco",
    testoPrimaria:
      "Nel Salento d'estate fa caldo e piove poco. I muretti a secco riparano le piante dal vento, tengono la terra umida e danno casa a lucertole e insetti utili.",
    testoMedie:
      "I muretti a secco (Patrimonio UNESCO) e le antiche cisterne sono opere di ingegneria ecologica: rallentano il deflusso della pioggia, prevengono l'erosione del suolo e creano microhabitat fondamentali per la fauna locale.",
    spuntoDiscussione:
      "In un clima sempre più caldo e arido, cosa può imparare l'agricoltura moderna dalle tecniche tradizionali del Salento?",
    audioTextPrimaria:
      "Pillola quattro, acqua e paesaggio. I muretti a secco del Salento riparano le piante dal vento, custodiscono l'umidità e ospitano piccoli animali utili.",
    audioTextMedie:
      "Pillola quattro, acqua e paesaggio. I muretti a secco Patrimonio UNESCO prevengono l'erosione, rallentano l'acqua piovana e proteggono la biodiversità rurale.",
    sfidaPratica:
      "Quando annaffi una pianta, fallo la mattina presto o la sera: così l'acqua non evapora subito al sole.",
    accentBg: "bg-[#e9f2f6]",
    accentText: "text-[#2d5366]",
    imageUrl: "/images/academy/pillola-muretti-acqua.jpg",
    imageAlt: "Illustrazione di muretti a secco salentini, ulivi e orto irrigato con cura",
    giocoCollegato: "custode",
    giocoLabel: "Gioca: Risparmio Idrico",
    iconName: "droplets",
  },
  {
    id: "stagionalita",
    numero: 5,
    categoria: "Ritmo delle Stagioni",
    fascia: "primaria",
    fasciaLabel: "Primaria (6–10 anni)",
    tempoStimato: "5–8 min",
    obiettivoDocente: "Riconoscere il ciclo stagionale di frutta e ortaggi.",
    titolo: "Perché le fragole non crescono a gennaio?",
    testoPrimaria:
      "Ogni pianta ha il suo tempo, proprio come noi. In inverno riposa sotto la terra fredda, in primavera fiorisce e in estate regala frutti dolci grazie al sole.",
    testoMedie:
      "Seguire la stagionalità rispetta il ciclo biologico delle piante evitando coltivazioni forzate in serre riscaldate ad alto consumo energetico. Inoltre, la frutta raccolta nella sua stagione naturale ha un profilo nutrizionale più ricco.",
    spuntoDiscussione:
      "Perché oggi al supermercato troviamo quasi tutti i frutti tutto l'anno? Quali vantaggi e quali costi comporta?",
    audioTextPrimaria:
      "Pillola cinque, ritmo delle stagioni. Ogni pianta ha il suo tempo: d'inverno riposa, in primavera fiorisce e con il sole matura frutti dolci.",
    audioTextMedie:
      "Pillola cinque, ritmo delle stagioni. Rispettare i cicli naturali delle piante riduce il consumo energetico delle serre riscaldate e migliora la qualità nutrizionale.",
    sfidaPratica:
      "Chiedi a un nonno o a un familiare qual era il suo frutto preferito d'estate quando aveva la tua età.",
    accentBg: "bg-[#fdf3e3]",
    accentText: "text-[#8a5a19]",
    imageUrl: "/images/agropia-fico-india.jpg",
    imageAlt: "Piante e frutti di stagione del territorio salentino",
    videoId: "BG6GAbl3560",
    videoTitle: "Pillola video: Amici della natura e delle stagioni",
    giocoCollegato: "stagioni",
    giocoLabel: "Gioca: Semina la Stagione",
    iconName: "sun",
  },
  {
    id: "impollinatori",
    numero: 6,
    categoria: "Impollinatori",
    fascia: "entrambe",
    fasciaLabel: "Primaria & Medie (6–14 anni)",
    tempoStimato: "5–10 min",
    obiettivoDocente: "Comprendere il ruolo ecologico di api e insetti impollinatori.",
    titolo: "Il patto silenzioso tra fiori, api e cibo",
    testoPrimaria:
      "Senza api, farfalle e bombi non avremmo ciliegie, pomodori, zucchine o pesche. Volando di fiore in fiore portano il polline e fanno nascere i frutti.",
    testoMedie:
      "Circa il 75% delle colture alimentari mondiali dipende almeno in parte dagli impollinatori. Lasciare fasce di fiori spontanei ai bordi dei campi e ridurre i pesticidi di sintesi è decisivo per la sicurezza alimentare.",
    spuntoDiscussione:
      "Cosa succederebbe alla nostra dieta quotidiana se gli insetti impollinatori diminuissero drasticamente?",
    audioTextPrimaria:
      "Pillola sei, impollinatori. Api, farfalle e bombi portano il polline di fiore in fiore e fanno nascere tanta frutta e verdura.",
    audioTextMedie:
      "Pillola sei, impollinatori. Circa tre quarti delle colture alimentari dipendono dagli insetti impollinatori: proteggere i fiori spontanei protegge il nostro cibo.",
    sfidaPratica:
      "Pianta sul balcone o nell'orto scolastico un vasetto di rosmarino, lavanda o basilico: le api lo adorano!",
    accentBg: "bg-[#f8efe2]",
    accentText: "text-[#7b5120]",
    imageUrl: "/images/academy/pillola-api-fiori.jpg",
    imageAlt: "Illustrazione di un'ape che impollina fiori bianchi di ciliegio e rosmarino",
    videoId: "2DjRrZNAIT0",
    videoTitle: "Pillola video: Dai fiori bianchi alle ciliegie con l'Ape",
    giocoCollegato: "sequenze",
    giocoLabel: "Gioca: Dal Fiore alla Ciliegia",
    iconName: "bug",
  },
  {
    id: "semi-biodiversita",
    numero: 7,
    categoria: "Semi & Biodiversità",
    fascia: "medie",
    fasciaLabel: "Scuole Medie (11–14 anni)",
    tempoStimato: "10 min",
    obiettivoDocente: "Introdurre l'agrobiodiversità e l'adattamento climatico delle varietà locali.",
    titolo: "Ogni seme è una memoria antica del territorio",
    testoPrimaria:
      "Esistono tanti tipi diversi di pomodori, ulivi e fagioli. Custodire i semi antichi aiuta le piante a crescere bene anche quando fa molto caldo.",
    testoMedie:
      "L'agrobiodiversità è la nostra assicurazione contro i cambiamenti climatici: varietà locali salentine (come il pomodoro regina o i legumi tradizionali) si sono adattate per secoli a terreni aridi e ventosi, risultando più resilienti delle monocolture.",
    spuntoDiscussione:
      "Perché coltivare un'unica varietà identica su grandi estensioni è più rischioso rispetto a custodire molte varietà diverse?",
    audioTextPrimaria:
      "Pillola sette, semi e biodiversità. Custodire tanti semi diversi aiuta le piante a crescere forti nel nostro clima.",
    audioTextMedie:
      "Pillola sette, semi e biodiversità. Le varietà locali salentine sono il risultato di secoli di adattamento al caldo e alla siccità e rappresentano una risorsa chiave per l'agricoltura futura.",
    sfidaPratica:
      "Fai una breve ricerca in classe su un ortaggio o un frutto tipico del tuo comune e scopri la sua storia.",
    accentBg: "bg-[#edf4f0]",
    accentText: "text-[#2d5a47]",
    imageUrl: "/images/academy/pillola-semi-stagioni.jpg",
    imageAlt: "Illustrazione di semi locali, pomodori, olive e frutta del Salento",
    giocoCollegato: "sequenze",
    giocoLabel: "Gioca: Dal Seme al Piatto",
    iconName: "flower",
  },
  {
    id: "zero-spreco",
    numero: 8,
    categoria: "Cibo & Rispetto",
    fascia: "medie",
    fasciaLabel: "Scuole Medie (11–14 anni)",
    tempoStimato: "10 min",
    obiettivoDocente: "Collegare spreco alimentare, impronta idrica e agricoltura sociale.",
    titolo: "Dal campo alla mensa: il valore di ciò che mangiamo",
    testoPrimaria:
      "Dietro ogni frutto ci sono mesi di sole, acqua e lavoro delle persone. Non sprecare il cibo significa rispettare la terra e chi la coltiva.",
    testoMedie:
      "Quando sprechiamo cibo, sprechiamo anche l'acqua, il suolo fertile e l'energia usati per produrlo (impronta ecologica). L'agricoltura sociale unisce tutela ambientale, dignità del lavoro inclusivo ed economia circolare.",
    spuntoDiscussione:
      "In mensa scolastica, quali soluzioni pratiche potremmo proporre per ridurre gli avanzi senza rinunciare a mangiare bene?",
    audioTextPrimaria:
      "Pillola otto, cibo e rispetto. Dietro ogni frutto ci sono acqua, sole e il lavoro degli agricoltori. Non sprecare il cibo è un gesto di rispetto.",
    audioTextMedie:
      "Pillola otto, cibo e rispetto. Lo spreco alimentare coinvolge acqua, energia e lavoro umano. Ridurlo e trasformare gli scarti in compost chiude il cerchio in modo sostenibile.",
    sfidaPratica:
      "Osserva per una settimana se avanzi cibo: prova a chiedere porzioni giuste e trasforma la frutta matura in frullati.",
    accentBg: "bg-[#f3eef8]",
    accentText: "text-[#513b6e]",
    imageUrl: "/images/academy/pillola-muretti-acqua.jpg",
    imageAlt: "Orto coltivato con cura tra i muretti a secco del Salento",
    giocoCollegato: "custode",
    giocoLabel: "Gioca: Economia Circolare",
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
    fascia: "Primaria (6–10 anni)",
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
    fascia: "Primaria & Medie (6–14 anni)",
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
    fascia: "Scuole Medie (11–14 anni)",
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
    fascia: "Primaria & Medie (6–14 anni)",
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
    fascia: "Primaria (6–10 anni)",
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
    fascia: "Scuole Medie (11–14 anni)",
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
    fascia: "Scuole Medie (11–14 anni)",
    situazione:
      "A gennaio devi scegliere la frutta per la merenda a scuola. Quale scelta rispetta di più il ritmo della natura?",
    opzioni: [
      {
        id: "a",
        testo: "Fragole coltivate in serra riscaldata o arrivate in aereo da lontano.",
        corretta: false,
        feedback:
          "Rifletti: produrre o trasportare fragole fuori stagione consuma molta energia. C'è un'opzione di stagione!",
      },
      {
        id: "b",
        testo: "Mandarini o arance di stagione coltivati all'aperto nel territorio.",
        corretta: true,
        feedback:
          "Perfetto! Gli agrumi di gennaio sono di stagione, ricchi di vitamina C e coltivati seguendo il clima naturale.",
      },
    ],
  },
  {
    id: "scarti-compost",
    tema: "Economia Circolare",
    fascia: "Primaria & Medie (6–14 anni)",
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
