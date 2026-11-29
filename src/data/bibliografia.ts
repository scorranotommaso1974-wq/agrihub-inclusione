export type AreaTematicaRicerca =
  | "agricoltura_sociale"
  | "natura_sensoriale"
  | "radici_patrimonio"
  | "attenzione_adhd"
  | "normativa";

export interface FonteScientifica {
  id: string;
  area: AreaTematicaRicerca;
  areaLabel: string;
  anno: string;
  autori: string;
  titolo: string;
  rivistaOEnte: string;
  tipo: string;
  url: string;
  identificativo: string;
  sintesiBase: string;
  sintesiAvanzata: string;
  implicazioneAgriHub: string;
  citazioneAccademica: string;
}

export const AREE_RICERCA: { id: "tutte" | AreaTematicaRicerca; label: string }[] = [
  { id: "tutte", label: "Tutte le evidenze (9)" },
  { id: "agricoltura_sociale", label: "Agricoltura Sociale & Lavoro" },
  { id: "natura_sensoriale", label: "Natura & Regolazione Sensoriale" },
  { id: "radici_patrimonio", label: "Radici Culturali & Place Attachment" },
  { id: "attenzione_adhd", label: "Attenzione & ADHD" },
  { id: "normativa", label: "Normativa Italiana" },
];

/**
 * Tutte le fonti sono pubblicazioni peer-reviewed, rapporti dell'Istituto Superiore di Sanità
 * o leggi della Repubblica Italiana verificate su archivi pubblici (PubMed/PMC, ISS, MDPI,
 * Taylor & Francis, Frontiers, Gazzetta Ufficiale).
 */
export const FONTI_SCIENTIFICHE: FonteScientifica[] = [
  {
    id: "iss-istisan-20-17",
    area: "agricoltura_sociale",
    areaLabel: "Agricoltura Sociale & Lavoro",
    anno: "2020",
    autori: "Borgi M., Cirulli F., Ferraro M., Laghi F., Venerosi A. (a cura di)",
    titolo:
      "Modelli innovativi di welfare: il progetto individuale come strumento di inclusione sociale e lavorativa di persone con autismo",
    rivistaOEnte: "Istituto Superiore di Sanità — Rapporti ISTISAN 20/17",
    tipo: "Rapporto Istituzionale ISS",
    url: "https://www.iss.it/rapporti-istisan/-/asset_publisher/Ga8fOpve0fNN/content/rapporto-istisan-20-17-modelli-innovativi-di-welfare-il-progetto-individuale-come-strumento-di-inclusione-sociale-e-lavorativa-di-persone-con-autismo.-a-cura-di-marta-borgi-francesca-cirulli-maurizio-ferraro-fiorenzo-laghi-aldina-venerosi",
    identificativo: "ISTISAN 20/17 · ISSN 1123-3117",
    sintesiBase:
      "L'Istituto Superiore di Sanità spiega come i progetti in fattoria e in campagna aiutino i ragazzi nello spettro autistico a crescere in autonomia, imparare un mestiere vero e sentirsi parte della comunità.",
    sintesiAvanzata:
      "Il rapporto nazionale ISS documenta il ruolo dell'agricoltura sociale nel progetto di vita individuale per persone con disturbi dello spettro autistico (ASD), evidenziando come routine agricole strutturate, compiti concreti all'aperto e collaborazione tra enti pubblici, famiglie e imprese favoriscano l'inclusione socio-lavorativa.",
    implicazioneAgriHub:
      "Fonda l'impianto di Agropia e della Rete Aziende Inclusive di Taviano: mansioni prevedibili, tempi chiari e cooperazione tra Comune, scuole e aziende agricole.",
    citazioneAccademica:
      "Borgi, M., Cirulli, F., Ferraro, M., Laghi, F., & Venerosi, A. (Eds.). (2020). Modelli innovativi di welfare: il progetto individuale come strumento di inclusione sociale e lavorativa di persone con autismo (Rapporti ISTISAN 20/17). Roma: Istituto Superiore di Sanità.",
  },
  {
    id: "borgi-2019-njas",
    area: "agricoltura_sociale",
    areaLabel: "Agricoltura Sociale & Lavoro",
    anno: "2019",
    autori: "Borgi M., Marcolin M., Tomasin P., Correale C., Venerosi A., Grizzo A., Orlich R., Cirulli F.",
    titolo:
      "Social farming and work inclusion initiatives for adults with autism spectrum disorders: A pilot study",
    rivistaOEnte: "NJAS – Wageningen Journal of Life Sciences, Vol. 89",
    tipo: "Studio Pilota Peer-Reviewed",
    url: "https://www.tandfonline.com/doi/full/10.1016/j.njas.2019.02.001",
    identificativo: "DOI: 10.1016/j.njas.2019.02.001",
    sintesiBase:
      "In uno studio italiano su fattorie sociali, i giovani adulti con autismo hanno migliorato le loro capacità pratiche, la comunicazione con i compagni e la fiducia in sé stessi lavorando con le piante.",
    sintesiAvanzata:
      "Studio pilota condotto in contesti di agricoltura sociale italiani che rileva miglioramenti misurabili nelle abilità adattive, lavorative e relazionali dei partecipanti con ASD coinvolti in attività orticole e agricole strutturate, con ridotta percezione di stress rispetto ad ambienti chiusi ad alta densità sociale.",
    implicazioneAgriHub:
      "Sostiene il passaggio dai percorsi scolastici (PCTO) ai tirocini inclusivi sul fico d'India e nei laboratori di etichettatura/archiviazione di Agropia.",
    citazioneAccademica:
      "Borgi, M., Marcolin, M., Tomasin, P., Correale, C., Venerosi, A., Grizzo, A., Orlich, R., & Cirulli, F. (2019). Social farming and work inclusion initiatives for adults with autism spectrum disorders: A pilot study. NJAS - Wageningen Journal of Life Sciences, 89, 100297. https://doi.org/10.1016/j.njas.2019.02.001",
  },
  {
    id: "nbi-autism-2023-pmc",
    area: "natura_sensoriale",
    areaLabel: "Natura & Regolazione Sensoriale",
    anno: "2023",
    autori: "Friedman S. et al. (Systematic Review & Meta-Analysis)",
    titolo:
      "Nature-Based Interventions for Autistic Children: A Systematic Review and Meta-Analysis",
    rivistaOEnte: "PubMed Central / NIH — Peer-Reviewed Systematic Review",
    tipo: "Revisione Sistematica & Meta-Analisi",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10704280/",
    identificativo: "PMCID: PMC10704280",
    sintesiBase:
      "L'analisi di molti studi mostra che stare in natura, toccare la terra e curare le piante aiuta i bambini e i ragazzi autistici a sentirsi più sereni, a gestire meglio gli stimoli sensoriali e a stare bene con gli altri.",
    sintesiAvanzata:
      "Revisione sistematica con meta-analisi dedicata agli interventi basati sulla natura (NBI) per bambini e ragazzi autistici: documenta effetti positivi a breve termine sul funzionamento sensoriale, sociale e comportamentale, valorizzando contesti naturali non giudicanti e ricchi di stimoli graduabili.",
    implicazioneAgriHub:
      "Ispira la routine visiva in 5 passi e i percorsi sensoriali del modulo /sensoriale con stimoli naturali (odori, texture, suoni del Salento) esplorabili senza fretta.",
    citazioneAccademica:
      "Nature-Based Interventions for Autistic Children: A Systematic Review and Meta-Analysis. (2023). PubMed Central (NIH), PMC10704280. https://pmc.ncbi.nlm.nih.gov/articles/PMC10704280/",
  },
  {
    id: "multisensory-nd-2025-asr",
    area: "natura_sensoriale",
    areaLabel: "Natura & Regolazione Sensoriale",
    anno: "2025",
    autori: "PRISMA Systematic Review (27 studi peer-reviewed, 2013–2023)",
    titolo:
      "Perception and Experience of Multisensory Environments among Neurodivergent People",
    rivistaOEnte: "Architectural Science Review (Taylor & Francis)",
    tipo: "Revisione Sistematica PRISMA",
    url: "https://www.tandfonline.com/doi/pdf/10.1080/00038628.2025.2462569",
    identificativo: "DOI: 10.1080/00038628.2025.2462569",
    sintesiBase:
      "Questo studio analizza come vista, udito, tatto e olfatto influenzino il benessere dei ragazzi neurodivergenti: ambienti calmi, colori morbidi e assenza di rumori improvvisi riducono la fatica.",
    sintesiAvanzata:
      "Revisione PRISMA su 27 studi pubblicati tra il 2013 e il 2023 relativi alla percezione degli ambienti multisensoriali da parte di persone neurodivergenti. Identifica come il sovraccarico visivo/acustico generi fatica cognitiva e come spazi coerenti, leggibili e sensorialmente calibrati aumentino benessere e partecipazione.",
    implicazioneAgriHub:
      "Guida l'intero design visivo di agrihub-inclusione: palette salvia/crema a basso abbagliamento, Modalità Calma che disattiva le animazioni e feedback cromatici mai punitivi.",
    citazioneAccademica:
      "Perception and Experience of Multisensory Environments among Neurodivergent People. (2025). Architectural Science Review. https://doi.org/10.1080/00038628.2025.2462569",
  },
  {
    id: "sensory-asd-2025-pmc",
    area: "natura_sensoriale",
    areaLabel: "Natura & Regolazione Sensoriale",
    anno: "2025",
    autori: "Systematic Review on Sensory-Based Interventions in ASD",
    titolo:
      "Systematic Review of Sensory-Based Interventions for Children and Youth with Autism Spectrum Disorder",
    rivistaOEnte: "PubMed Central / NIH",
    tipo: "Revisione Sistematica Peer-Reviewed",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12658592/",
    identificativo: "PMCID: PMC12658592",
    sintesiBase:
      "Ogni ragazzo sente odori, suoni e luci in modo diverso: gli interventi sensoriali funzionano davvero quando sono personalizzati insieme a genitori ed educatori, dentro una routine chiara.",
    sintesiAvanzata:
      "Revisione sistematica del 2025 sugli interventi sensoriali per bambini e giovani con ASD: sottolinea che l'efficacia dipende dalla personalizzazione rispetto al profilo sensoriale individuale, dal coinvolgimento attivo di caregiver ed educatori e dall'integrazione in percorsi strutturati e osservabili.",
    implicazioneAgriHub:
      "Giustifica la presenza congiunta della Barra di Accessibilità personalizzabile e dell'Area Docenti/Educatori (/docenti) per osservare il benessere sensoriale in modo condiviso.",
    citazioneAccademica:
      "Systematic Review of Sensory-Based Interventions for Children and Youth with Autism Spectrum Disorder. (2025). PubMed Central (NIH), PMC12658592. https://pmc.ncbi.nlm.nih.gov/articles/PMC12658592/",
  },
  {
    id: "heritage-neurodev-2026-mdpi",
    area: "radici_patrimonio",
    areaLabel: "Radici Culturali & Place Attachment",
    anno: "2026",
    autori: "PRISMA Review 2015–2025 — Cultural Heritage & Neurodevelopmental Disorders",
    titolo:
      "Access to Heritage for People with Neurodevelopmental Disorders: A Systematic Review (2015–2025)",
    rivistaOEnte: "MDPI Heritage / Cultural Accessibility, Vol. 6(1):15",
    tipo: "Revisione Sistematica PRISMA",
    url: "https://www.mdpi.com/2673-8392/6/1/15",
    identificativo: "MDPI 2673-8392/6/1/15",
    sintesiBase:
      "Conoscere la storia e le tradizioni del proprio territorio rende i ragazzi più orgogliosi e partecipi, soprattutto quando i racconti usano linguaggio semplice, immagini chiare e voce guidata.",
    sintesiAvanzata:
      "Revisione PRISMA sul decennio 2015–2025 dedicata all'accesso al patrimonio culturale per persone con disturbi del neurosviluppo (ASD, ADHD, DSA). Dimostra che l'accessibilità cognitiva (linguaggio piano, anticipazione visiva, audio lento, percorsi multisensoriali) trasforma il patrimonio locale in motore di inclusione e identità.",
    implicazioneAgriHub:
      "Valida il Progetto Radici (custodia digitale delle storie e delle cultivar storiche salentine) e l'integrazione con la sintesi vocale lenta e il doppio livello Base/Avanzato.",
    citazioneAccademica:
      "Access to Heritage for People with Neurodevelopmental Disorders: A Systematic Review (2015–2025). (2026). MDPI, 6(1), 15. https://www.mdpi.com/2673-8392/6/1/15",
  },
  {
    id: "place-attachment-agency-2026",
    area: "radici_patrimonio",
    areaLabel: "Radici Culturali & Place Attachment",
    anno: "2026",
    autori: "Frontiers in Built Environment (cit. Unwin et al. 2022; Dyer et al. 2026) & Place Attachment Studies",
    titolo:
      "Sensory-Gradient Design, Learner Agency and Place Attachment in Cultural & Natural Environments for Neurodivergent Youth",
    rivistaOEnte: "Frontiers in Built Environment (2026) & ResearchGate Cultural Heritage Monograph",
    tipo: "Framework Scientifico Peer-Reviewed",
    url: "https://www.frontiersin.org/journals/built-environment/articles/10.3389/fbuil.2026.1964960/full",
    identificativo: "DOI: 10.3389/fbuil.2026.1964960",
    sintesiBase:
      "Sentirsi legati ai luoghi di casa (muretti a secco, ulivi, odori del paese) dà sicurezza; inoltre, poter scegliere da soli suoni, luci e ritmi riduce subito l'ansia.",
    sintesiAvanzata:
      "Evidenzia due meccanismi chiave per il benessere neurodivergente: il legame affettivo con i luoghi culturali e naturali (place attachment) come fonte di stabilità emotiva, e il controllo autonomo degli stimoli (learner agency, Unwin et al. 2022; Dyer et al. 2026), che riduce il sovraccarico sensoriale e aumenta la fiducia nell'apprendimento.",
    implicazioneAgriHub:
      "È la base scientifica della Barra di Accessibilità sempre sotto il controllo diretto dello studente (agency) e della Mappa Sensoriale del Salento (place attachment).",
    citazioneAccademica:
      "Sensory-Gradient Environments and Learner Agency for Neurodivergent Individuals. (2026). Frontiers in Built Environment, 1964960. https://doi.org/10.3389/fbuil.2026.1964960 (cfr. Unwin et al., 2022; Autism Spectrum Condition and the Built Environment: Place Attachment and Cultural Heritage).",
  },
  {
    id: "adhd-nature-2024-pmc",
    area: "attenzione_adhd",
    areaLabel: "Attenzione & ADHD",
    anno: "2024",
    autori: "Systematic Review — Nature Exposure & ADHD (+ Kaplan & Kaplan, 1989 ART)",
    titolo:
      "Could Nature Contribute to the Management of Attention Deficit/Hyperactivity Disorder in Children and Adolescents? A Systematic Review",
    rivistaOEnte: "Int. Journal of Environmental Research and Public Health (IJERPH) / PMC",
    tipo: "Revisione Sistematica Peer-Reviewed",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11203786/",
    identificativo: "PMCID: PMC11203786",
    sintesiBase:
      "Passare tempo nel verde e fare attività pratiche all'aria aperta aiuta i ragazzi con ADHD a ritrovare la concentrazione, scaricare la stanchezza mentale e migliorare l'umore.",
    sintesiAvanzata:
      "Revisione sistematica del 2024 che conferma, in coerenza con la Attention Restoration Theory (Kaplan & Kaplan, 1989), come l'esposizione a spazi verdi e attività a contatto con la natura contribuisca alla riduzione dei sintomi di disattenzione e affaticamento attentivo in bambini e adolescenti con ADHD.",
    implicazioneAgriHub:
      "Sostiene l'alternanza tra attività brevi digitali (Contabilità Facilitata a piccoli passi) e osservazione diretta in campo/orto sul territorio di Taviano.",
    citazioneAccademica:
      "Could Nature Contribute to the Management of Attention Deficit/Hyperactivity Disorder in Children and Adolescents? A Systematic Review. (2024). International Journal of Environmental Research and Public Health, PMC11203786. https://pmc.ncbi.nlm.nih.gov/articles/PMC11203786/",
  },
  {
    id: "legge-141-2015",
    area: "normativa",
    areaLabel: "Normativa Italiana",
    anno: "2015",
    autori: "Parlamento della Repubblica Italiana",
    titolo: "Legge 18 agosto 2015, n. 141 — Disposizioni in materia di agricoltura sociale",
    rivistaOEnte: "Gazzetta Ufficiale della Repubblica Italiana (Serie Generale n. 208 del 08-09-2015)",
    tipo: "Legge Nazionale Vigente",
    url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2015-08-18;141",
    identificativo: "L. 141/2015 · Normattiva",
    sintesiBase:
      "In Italia esiste una legge dedicata che riconosce ufficialmente le aziende agricole come luoghi educativi, terapeutici e di inserimento lavorativo per persone con disabilità o fragilità.",
    sintesiAvanzata:
      "Quadro normativo nazionale che definisce l'agricoltura sociale (art. 2), includendo inserimento socio-lavorativo, prestazioni e attività sociali per comunità locali, co-terapia con piante e animali e progetti di educazione ambientale e alimentare rivolti a scuole e persone vulnerabili.",
    implicazioneAgriHub:
      "Fornisce la cornice giuridica per protocolli d'intesa tra Comune di Taviano, scuole, ASL, cooperative sociali e aziende agricole della rete Agri-Hub Inclusione.",
    citazioneAccademica:
      "Repubblica Italiana. (2015). Legge 18 agosto 2015, n. 141 — Disposizioni in materia di agricoltura sociale. Gazzetta Ufficiale n. 208 del 8 settembre 2015. https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2015-08-18;141",
  },
];
