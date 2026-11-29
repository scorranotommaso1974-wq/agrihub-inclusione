export type UserLevel = "base" | "avanzato";
export type TextScale = "normal" | "large" | "xlarge";

export interface MeteoCampoTaviano {
  localita: string;
  temperatura: number;
  umiditaAria: number;
  pioggiaMm: number;
  ventoMs: number;
  descrizione: string;
  aggiornato: string;
  fonteSensore?: string;
  umiditaSuolo?: number | null;
  colturaSensore?: string | null;
}

export interface ContoContabile {
  id: string | number;
  codice: string;
  nome: string;
  nome_breve: string;
  natura: "finanziario" | "economico" | "patrimoniale" | string;
  sezione_bilancio?: string;
  gruppo?: string;
  note_didattiche?: string;
  visibile_base?: boolean;
}

export interface ScenarioContabile {
  id: string | number;
  codice: string;
  titolo: string;
  descrizione: string;
  descrizione_base: string;
  hint: string;
  difficolta: "base" | "avanzato";
  importo_suggerito: number;
  conti_suggeriti_dare: string[];
  conti_suggeriti_avere: string[];
}

export interface RigaPartita {
  id: string;
  contoCodice: string;
  contoNome: string;
  importo: number;
}

export interface AziendaInclusiva {
  nome: string;
  localita: string;
  prodotti: string[];
  bio: boolean;
  nichelFree: boolean;
  bollinoComunale: boolean;
  percorsi: string[];
}

export interface RichiestaInclusioneRow {
  id: number;
  created_at: string;
  nome: string;
  email: string;
  ruolo: string;
  istituto: string;
  messaggio: string;
  stato: string;
}

export interface SessioneEducativaRow {
  id: number;
  created_at: string;
  docente_email: string | null;
  pseudonimo_studente: string;
  modulo: "sensoriale" | "contabilita" | "agropia" | "radici" | "altro";
  livello: "base" | "avanzato";
  autonomia: number;
  benessere_sensoriale: number;
  nota_educativa: string;
}

export interface PrimaNotaRow {
  id?: number;
  created_at?: string;
  ragazzo?: string;
  azienda?: string;
  scenario?: string;
  data_operazione?: string;
  conto?: string;
  dare?: number;
  avere?: number;
}
