# Registro di provenienza e licenze — myDriveBase
Data: 29 novembre 2026. Baseline: 5d3bcfa5f1719fa00036f761f2dd9af80f03c148. Verifica preliminare, non certificazione legale.

| Componente | Evidenza | Stato |
|---|---|---|
| HTML/CSS/JS Dev | index.html, garage.css, garage.js, push.js: nessun import di pacchetti esterni rilevato nei file esaminati; repository senza package.json o lockfile | Inventario preliminare; provenienza dei singoli frammenti non certificata |
| Backend | worker/index.mjs e provision.mjs: API native e moduli Node incorporati | Verificare singoli frammenti, condizioni Cloudflare |
| Logo tipografico | logo.svg: tracciati verificati Liberation Sans Bold Italic 2.1.5 | Provenienza tipografica documentata, OFL 1.1 |
| Logo natalizio | Glifi verificati e lettera y normalizzata da Liberation Sans Bold Italic 2.1.5 | Font verificato; decorazione da documentare |
| Icone app e stagionali | icon.svg, icon-christmas.svg, icon-easter.svg, icon-halloween.svg, icon-newyear.svg: SVG locali | Glifi verificati; decorazioni ancora da documentare; nessuna licenza presunta |
| Icone menu | SVG inline nel codice | Fonte dei singoli disegni non accertata |
| Font interfaccia | stack di sistema, nessun @font-face/import esterno rilevato nei file esaminati | Nessuna distribuzione di font identificata |
| OpenStreetMap | iframe e attribuzione visibile, link copyright | Conservare attribuzione; verificare condizioni ODbL e servizio |
| Nominatim | richieste geocoding a nominatim.openstreetmap.org | Verificare limiti, identificazione, caching, privacy e possibilità cambio servizio prima della scala commerciale |
| Apple Mappe / Google Maps | collegamenti esterni per indicazioni | Verificare condizioni; nessuna affiliazione dichiarata |
| GitHub Pages / Cloudflare | hosting e backend, non librerie incorporate | Verificare termini, privacy, accordi trattamento |
| OpenAI | assistenza alla generazione del codice | Termini UE: output attribuito all'utente nei limiti della legge; non garantisce diritti di terzi né proteggibilità |
| Repository | nessun LICENSE presente nella baseline | Nessuna licenza open source concessa con questo aggiornamento; condizioni GitHub per repository pubblici restano applicabili |
| Nome myDriveBase | potenziali anteriorità e app omonime già rilevate | Decisione rinviata dall'utente; verifica professionale prima della pubblicazione |

## Riferimenti ufficiali
- https://openai.com/policies/eu-terms-of-use/
- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository
- https://www.openstreetmap.org/copyright
- https://operations.osmfoundation.org/policies/nominatim/

## Criteri per nuove risorse
Registrare fonte, autore, versione, licenza, URL, eventuali modifiche, obblighi di attribuzione e prova di autorizzazione prima di incorporare font, icone o librerie. Non dichiarare una licenza per risorse di provenienza ignota. Non cambiare visibilità del repository senza valutare GitHub Pages, fork già esistenti e costi. Revisione dei file di build e frammenti di terzi ancora necessaria.

## Dev 10 update
Local Lucide registry and ISC/MIT notices added; menu graphics migrated, seasonal assets refreshed. See THIRD-PARTY-NOTICES.md. Device testing and complete legacy-fragment audit remain open. No name clearance or privacy certification.
