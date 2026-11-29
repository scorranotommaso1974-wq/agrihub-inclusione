# Agri-Hub Inclusione — Taviano

Secondo portale dell'**Ecosistema Agri-Hub Taviano**, dedicato ad **agricoltura sociale, scuola e ragazzi neurodivergenti** (autismo, DSA, ADHD). Progettato con criteri di accessibilità cognitiva e sensoriale (*neuro-inclusive design*) e collegato allo stesso database Supabase di `agrihub-pilota`.

## Moduli inclusi

1. **Barra di Accessibilità Cognitiva Persistente** (su ogni pagina): selettore livello *Base (6–14 anni)* / *Avanzato (PCTO & Lavoro)*, *Modalità Calma* (disattiva animazioni e attenua il contrasto), *Leggibilità DSA* (`Atkinson Hyperlegible Next` + spaziatura ampia), scala font (`A / A+ / A++`) e sintesi vocale italiana lenta (`0.82x`).
2. **`/sensoriale` — La Pianta Ti Parla & Percorsi Sensoriali**: meteo live di Taviano (Open-Meteo) + sensori opzionali `Dati_Smart`, narrazione in prima persona calibrata (`Base`, `Avanzato`, `Calma`) + voce lenta, routine prevedibile TEACCH in 5 passi e Mappa Sensoriale del Salento (4 sensi × 4 stagioni).
3. **`/contabilita` — Laboratorio Contabilità Facilitata**: bilancia visiva Dare/Avere senza feedback punitivi in rosso, scenari agricoli di Taviano collegati a `piani_conti`/`conti`/`scenari`, salvataggio su `operazioni` + `prima_nota`, Tutor AI empatico e stampa Mastrini.
4. **`/agropia` — Progetto Agropia & Radici**: filiera inclusiva in 4 fasi sul fico d'India salentino, 4 prodotti simbolo, schede mansioni sui punti di forza neurodivergenti e ponte con il *Progetto Radici* (`ITE De Viti De Marco` × `Amici di Nico` × `Saperi Salentini`).
5. **`/ricerca` — Ricerca Bibliografica & Evidenze Scientifiche**: 9 fonti reali e verificate (ISS ISTISAN 20/17, PubMed/PMC, NJAS, Architectural Science Review, MDPI Heritage, Frontiers, L. 141/2015) filtrabili e pronte da esportare/stampare per bandi PNRR/FSE+.
6. **`/rete` — Rete Aziende Inclusive & Adesioni**: aziende agricole salentine da Supabase e modulo adesioni collegato a `richieste_inclusione`.
7. **`/docenti` — Area Docente / Educatore**: protetta da **Supabase Auth**, con diario educativo a pseudonimi (`sessioni_educative`, zero diagnosi cliniche), consultazione `prima_nota` e `richieste_inclusione`, e generatore di schede visive A4 stampabili per la classe.

## Deploy gratuito su Vercel (5 minuti)

1. Esegui [`supabase/001_inclusione_extra.sql`](supabase/001_inclusione_extra.sql) in **Supabase → SQL Editor → New Query → Run** (non distruttivo).
2. Carica questa cartella su un nuovo repository GitHub (es. `agrihub-inclusione`).
3. Importa il repository su **Vercel** (piano Hobby gratuito) e imposta queste **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `GEMINI_API_KEY`
   - `NEXT_PUBLIC_PILOTA_URL=https://agrihub-pilota.vercel.app`
4. Clicca **Deploy**.
