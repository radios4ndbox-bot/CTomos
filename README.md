# CTomos · by StructuRad

Hub web personale per la tomografia computerizzata: pre-referti, protocolli, appunti e score organizzati per esame. È il fratello di [MRInsight](https://github.com/radios4ndbox-bot/MRInsight) (risonanza): stesso codice di base, stesso account.

- **Frontend statico** (GitHub Pages) su **https://tc.structurad.it/**: HTML, CSS e JavaScript senza build.
- **Supabase**: lo stesso progetto di MRInsight. Stesso account, stessi telefoni-chiave, stesso codice dell'authenticator. Ogni esame ha una metodica (`'tc'` qui, `'rm'` in MRInsight) e ciascun hub vede solo i suoi.
- **Nessun contenuto privato nel repository**: qui c'è solo il codice. I contenuti stanno in Supabase, protetti da RLS.
- **Nessun dato paziente**: si salvano solo modelli generici. Il referto compilato resta nel browser e si copia nel PACS.

## Struttura

```
index.html                 app: accesso, area privata (CT progress, CT reports, Protocolli, Sicurezza)
test.html                  diagnostica di rete
assets/css/                stile StructuRad in blu
assets/js/config.js        URL progetto + chiave PUBLISHABLE (pubblici), METODICA = 'tc'
assets/js/zone.js          le 15 zone della mappa TC
assets/js/                 moduli ES (gli stessi di MRInsight)
assets/models/corpo.bin    modello 3D del corpo (BodyParts3D, CC BY 4.0)
assets/models/distretti/   modelli 3D dei 15 distretti (BodyParts3D, CC BY 4.0)
protocol-cards/            copia di Protocol Cards (tools/aggiorna-protocol-cards.mjs)
prototype/, tecnico/       vecchi indirizzi di Protocol Cards: portano a protocol-cards/
vendor/                    supabase-js e qrcode-generator in copia locale (nessun CDN)
tools/                     script di sviluppo (non servono al sito)
```

Il database (migrazioni SQL ed Edge Function) vive nel repository di MRInsight, in `supabase/`.

## Zone

Neuro, collo, rachide, torace e polmoni, cuore e coronarie, aorta e vasi, fegato e vie biliari, pancreas, reni e vie urinarie, addome e pelvi, spalla, gomito-polso-mano, bacino e anca, ginocchio, caviglia e piede. Collo, torace e vasi sono nuove rispetto a MRInsight; le altre usano gli stessi modelli 3D.

## Attivazione (una volta)

1. **Database.** In Supabase → SQL Editor incolla `supabase/migrations/0009_metodica_tc.sql` (repository MRInsight) e premi **Run**. Aggiunge la metodica agli esami (quelli esistenti diventano RM) e le zone collo, torace e vasi.
   Va eseguita **prima** di pubblicare la nuova MRInsight e CTomos: le due app filtrano per metodica.
2. **Accesso con QR.** In Supabase → Edge Functions → `accesso-qr` → incolla di nuovo `supabase/functions/accesso-qr/index.ts` (repository MRInsight) e **Deploy**: ora ammette anche `https://tc.structurad.it`.
3. **Dominio.** Il sottodominio `tc` punta già a GitHub (record CNAME `tc` → `radios4ndbox-bot.github.io`). Togli `tc.structurad.it` dal repository **Protocols_Cards** (Settings → Pages → Custom domain → Remove), poi mettilo in **CTomos** (Settings → Pages → *Deploy from a branch* `main` / `(root)`, Custom domain `tc.structurad.it`, **Enforce HTTPS**).
4. **Telefono come chiave.** Registralo anche da **tc.structurad.it**: la sessione del telefono è legata all'indirizzo del sito.
5. **Google Drive di Protocol Cards.** Nel progetto Google Cloud «Protocol Cards» l'origine resta `https://tc.structurad.it`; l'URI di reindirizzamento diventa `https://tc.structurad.it/protocol-cards/prototype/index.html`.

## Accesso unificato

Un solo accesso per MRInsight, CTomos ed ESGAR: la sessione sta nei cookie `structurad-auth.N` del dominio `.structurad.it` (`assets/js/sb.js`, identico a quello di MRInsight). Sul PC finisce chiudendo il browser o con «Esci» dal profilo in alto a destra, che esce da tutte le metodiche; nessun logout per inattività. Il telefono chiave resta collegato e approva i QR di entrambi gli hub. Dettagli nel README di MRInsight.

## Protocol Cards

La fonte è il repository Protocols_Cards. Per aggiornare la copia:

```
node "../Protocols Cards/desktop/build.js"
node tools/aggiorna-protocol-cards.mjs
```

- `protocol-cards/prototype/`: app del telefono (PWA, backup su Google Drive).
- `protocol-cards/tecnico/`: pagina dei tecnici.
- `protocol-cards/protocol-cards-pc.html`: tool del PC di reparto, da scaricare sulla chiavetta.

L'origine resta `https://tc.structurad.it`, quindi i dati salvati nel telefono valgono anche nel nuovo percorso. I vecchi indirizzi `/prototype/` e `/tecnico/` portano a quelli nuovi.

## Nuova versione (cache dei browser)

Prima di ogni pubblicazione: `node tools/versiona.mjs 0.1.1` (con il numero nuovo). Aggiunge `?v=<versione>` a tutti i moduli tramite una import map, aggiorna l'impronta nella CSP e scrive `versione.json`.

## Licenze

`vendor/supabase-js-*.umd.js` è distribuito con licenza MIT (vedi `vendor/supabase-js.LICENSE`).
`vendor/qrcode-generator-1.4.4.js` (Kazuhiko Arase) è distribuito con licenza MIT (vedi `vendor/qrcode-generator.LICENSE`).
I modelli 3D in `assets/models/` sono ricavati da BodyParts3D, © The Database Center for Life Science, licenza CC BY 4.0 (dettagli in `assets/models/ATTRIBUTION.md`).
Il logo StructuRad appartiene all'autore.
