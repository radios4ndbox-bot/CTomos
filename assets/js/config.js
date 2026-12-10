// Configurazione pubblica di CTomos.
//
// Qui vanno SOLO due valori pubblici, che finiscono comunque nel browser:
//   - l'URL del progetto Supabase (https://<ref>.supabase.co)
//   - la chiave PUBLISHABLE (sb_publishable_...)
//
// MAI la chiave secret (sb_secret_...) né la legacy service_role:
// scavalcano la RLS e darebbero accesso completo ai dati.
// La sicurezza dei contenuti dipende dalla RLS + secondo fattore (aal2), non da questi valori.

export const SUPABASE_URL = 'https://dtciqxgfewjgtbsgfmsh.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_AQsLs05zBJt1h9anRyaHDQ_p98taGfC';

// Metodica di questo hub: il database è condiviso con gli altri hub StructuRad
// (migrazione 0009): ogni esame appartiene a una sola metodica.
export const METODICA = 'tc';

export const APP = {
  nome: 'CTomos',
  firma: 'by StructuRad',
  versione: '0.2.0',
};

// Strumenti esterni di CT reports (a pagina intera, nella stessa scheda), mostrati anche nella
// sezione del distretto indicato in «zona». Protocol Cards sta nella vista «Protocolli».
// Il modulo esgar.js resta per gli strumenti che entreranno con il profilo dell'account.
export const STRUMENTI = [];
