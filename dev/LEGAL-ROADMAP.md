# myDriveBase — Legal Roadmap

Preliminary compliance checklist; not legal certification.

## 1. Branding
- [x] Remove OpenAI logo and Powered by OpenAI from Dev splash.
- [x] Remove GitHub and Cloudflare logos from Dev splash.
- [x] Retain myDriveBase wordmark and seasonal artwork in Dev.
- [x] Verify and normalize wordmark glyphs against Liberation Sans Bold Italic 2.1.5 (OFL 1.1); see GRAPHICS-PROVENANCE.md.
- [ ] Verify or replace menu icons and seasonal decorative drawings.
- [ ] Search EUIPO, UIBM, WIPO and app stores for conflicting names.
- [ ] Promote verified splash changes to Testing and main.

## 2. Intellectual property
- [x] Preliminary inventory of dependencies and assets; see ASSET-LICENSE-AUDIT.md.
- [ ] Complete provenance verification for individual code fragments, fonts, icons and seasonal artwork.
- [ ] Decide repository distribution terms; no open-source license added.
- [ ] Name clearance deferred by project owner; mandatory review before public commercial launch.

## 3. Privacy and GDPR (prioritize before wider testing)
- [ ] Identify controller, contact, data flows, legal bases, retention, processors and transfers.
- [ ] Publish accurate privacy notice and implement rights/deletion procedures.
- [ ] Review storage, permissions and external mapping services.

## 4. Security
- [ ] Audit API, push, admin authentication, backups and data isolation; restrict Dev access.

## 5. Legal information
- [ ] Draft terms, safety disclaimers, plate representation notice, support contacts and required attributions.

## 6. Native apps and stores
- [ ] Native integration, device testing, store declarations, trademark and professional legal review, commercial/tax assessment.

## Dev 10 update
- [x] Adopt local Lucide icons with documented licenses and refresh seasonal drawings.
- [x] Document Mobile Only standards and add license links in settings.
- [ ] Verify remaining dynamic/legacy graphics and test on iOS/Android before promotion.
- [ ] Complete legal, GDPR and security reviews before public release.

## Dev 11 update
- [x] Preliminary data inventory and proposed legal bases (PRIVACY-DATA-AUDIT.md).
- [x] Dev privacy center, draft notice, permission status, map withdrawal, push cancellation, personal data export and scoped deletion implemented.
- [ ] Physical device testing, final controller/contact, legal bases, provider agreements/transfers/logs and production privacy notice.
- [ ] Backup encryption and Dev access restrictions; separate Testing/Stable promotion after review.

## Dev 12 update
- [x] Optional password-encrypted fleet backup and automatic legacy import; visible legacy branding removed except historical Dev changelog.
- [x] Fix dotted development version comparison.
- [ ] Run real Web Crypto and mobile end-to-end backup tests; audit CSP, APIs, XSS and deployment access.
- [ ] Dev 13: mandatory online account, separate local garage data by account, login before onboarding. No cloud garage synchronization. Review auth provider and privacy before implementation.

## Dev 16 — 25 dicembre 2026 · stato attuale
Questa sezione aggiorna le precedenti, che riportano lo storico delle versioni.
- [x] Licenza proprietaria limitata ai diritti del titolare indicato. Avvisi consultabili prima e dopo l'accesso. Rimosse le indicazioni di sponsorizzazione dallo splash.
- [x] Account obbligatorio tramite Supabase, profili e allegati locali separati. Backup completo con password facoltativa. Push sospese. La cancellazione locale non revoca iscrizioni precedenti.
- [ ] Verificare nome e logo con ricerche di identità e somiglianza in TMview, UIBM e WIPO nei territori scelti. Esistono MyGarage: Car & Bike Community e My Garage: Service Log. Verificare anche la catena dei diritti sul codice e sulla grafica.
- [ ] Verificare avvisi del pacchetto nativo e dipendenze effettivamente incluse. Chiarire con il fornitore la divergenza tra LICENSE Apache 2.0 e metadati MIT di @supabase/storage-js 2.7.1, oppure usare un client di sola autenticazione. Escludere dai pacchetti finali archivi Dev, strumenti di test e moduli obsoleti. Conservare il recupero dei dati per i tester sulla versione web.
- [ ] Prima di abilitare la ricerca indirizzi al pubblico, garantire un limite aggregato compatibile con le condizioni di Nominatim, cache e sostituibilità del servizio oppure adottare un fornitore adeguato.
- [ ] Completare informativa con identità e contatto del titolare del trattamento, basi giuridiche, conservazione, fornitori, trasferimenti e procedure di esercizio dei diritti. Verificare dichiarazioni privacy degli store.
- [ ] Consentire eliminazione account e dati associati dall’app e via web, con riautenticazione e verifica lato server. Verificare anche la necessità del login obbligatorio per un garage locale.
- [ ] Test reali iOS e Android, autenticazione, 2FA, backup, autorizzazioni e aggiornamenti. Revisionare condizioni finali e distribuzione prima dell'invio.
