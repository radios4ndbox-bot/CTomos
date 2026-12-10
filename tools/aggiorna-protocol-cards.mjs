// Copia Protocol Cards (repository Protocols_Cards) nella cartella protocol-cards/ di CTomos,
// pubblicata su https://tc.structurad.it/protocol-cards/ (stessa origine di CTomos).
// Uso: node tools/aggiorna-protocol-cards.mjs [cartella del repository]
//      (predefinita: ../Protocols Cards accanto alla cartella CTomos)
// La fonte resta il repository di Protocol Cards: qui non si modifica nulla a mano.
// Prima di copiare ricostruisci il tool del PC nella fonte: node desktop/build.js

import fs from 'node:fs';
import path from 'node:path';

const radice = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const fonte = path.resolve(process.argv[2] || path.join(radice, '..', 'Protocols Cards'));
const destinazione = path.join(radice, 'protocol-cards');

const app = path.join(fonte, 'prototype', 'index.html');
if (!fs.existsSync(app)) {
  console.error(`Protocol Cards non trovato in ${fonte}`);
  process.exit(1);
}
const html = fs.readFileSync(app, 'utf8');
if (!html.includes("tc.structurad.it/protocol-cards/tecnico/")) {
  console.error('Questa versione di Protocol Cards non conosce ancora l\'indirizzo tc.structurad.it/protocol-cards/.');
  process.exit(1);
}

fs.rmSync(destinazione, { recursive: true, force: true });
fs.mkdirSync(destinazione, { recursive: true });
// app del telefono (senza i test) e pagina dei tecnici (senza il README)
fs.cpSync(path.join(fonte, 'prototype'), path.join(destinazione, 'prototype'), {
  recursive: true, filter: (f) => !f.includes(`${path.sep}test`),
});
fs.mkdirSync(path.join(destinazione, 'tecnico'));
fs.copyFileSync(path.join(fonte, 'tecnico', 'index.html'), path.join(destinazione, 'tecnico', 'index.html'));
// moduli condivisi che l'app del telefono carica da ../desktop/
const CONDIVISI = ['protocolli.js', 'canale.js', 'vendor/qrcode.js', 'vendor/LICENSE-qrcode-generator.txt'];
fs.mkdirSync(path.join(destinazione, 'desktop', 'vendor'), { recursive: true });
for (const f of CONDIVISI) fs.copyFileSync(path.join(fonte, 'desktop', f), path.join(destinazione, 'desktop', f));
const mancanti = [...html.matchAll(/<script src="\.\.\/desktop\/([^"]+)"/g)].map((m) => m[1]).filter((f) => !CONDIVISI.includes(f));
if (mancanti.length) { console.error(`L'app del telefono carica file non copiati: ${mancanti.join(', ')}`); process.exit(1); }
// tool del PC: un file solo, da scaricare sulla chiavetta
fs.copyFileSync(path.join(fonte, 'desktop', 'protocol-cards-pc.html'), path.join(destinazione, 'protocol-cards-pc.html'));
// /protocol-cards/ porta all'app del telefono, conservando il frammento (#...) dell'abbinamento
fs.writeFileSync(path.join(destinazione, 'index.html'), `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Protocol Cards · CTomos</title>
<meta http-equiv="refresh" content="0; url=./prototype/">
<link rel="icon" type="image/svg+xml" href="prototype/favicon.svg">
<script src="vai.js"></script>
</head>
<body><p>Apro <a href="./prototype/">Protocol Cards</a>…</p></body>
</html>
`);
fs.writeFileSync(path.join(destinazione, 'vai.js'), "location.replace('./prototype/' + location.hash);\n");
// i vecchi indirizzi tc.structurad.it/prototype/ e /tecnico/ (cartelle di CTomos) portano qui,
// conservando il frammento: l'origine è la stessa, quindi i dati dell'app restano
fs.writeFileSync(path.join(destinazione, 'sposta.js'),
  "location.replace(location.pathname.replace(/^\\/(prototype|tecnico)\\//, '/protocol-cards/$1/') + location.search + location.hash);\n");

let n = 0;
const conta = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) f.isDirectory() ? conta(path.join(d, f.name)) : n++; };
conta(destinazione);
console.log(`protocol-cards/ aggiornata da ${fonte}: ${n} file`);
