// Zone anatomiche della mappa (CT progress).
// Gli id coincidono con le parti di assets/models/corpo.bin e con il vincolo exams_zona_valida
// (migrazione 0009 del progetto Supabase condiviso con MRInsight).

export const ZONE = [
  { id: 'neuro', nome: 'Neuro', esempio: 'TC encefalo' },
  { id: 'collo', nome: 'Collo', esempio: 'TC collo' },
  { id: 'rachide', nome: 'Rachide', esempio: 'TC rachide cervicale' },
  { id: 'torace', nome: 'Torace e polmoni', esempio: 'TC torace' },
  { id: 'cuore', nome: 'Cuore e coronarie', esempio: 'Coro-TC' },
  { id: 'vasi', nome: 'Aorta e vasi', esempio: 'Angio-TC aorta' },
  { id: 'fegato', nome: 'Fegato e vie biliari', esempio: 'TC fegato trifasica' },
  { id: 'pancreas', nome: 'Pancreas', esempio: 'TC pancreas' },
  { id: 'reni', nome: 'Reni e vie urinarie', esempio: 'Uro-TC' },
  { id: 'pelvi', nome: 'Addome e pelvi', esempio: 'TC addome completo' },
  { id: 'spalla', nome: 'Spalla', esempio: 'TC spalla' },
  { id: 'gomito-polso', nome: 'Gomito, polso e mano', esempio: 'TC polso' },
  { id: 'anca', nome: 'Bacino e anca', esempio: 'TC bacino' },
  { id: 'ginocchio', nome: 'Ginocchio', esempio: 'TC ginocchio' },
  { id: 'caviglia', nome: 'Caviglia e piede', esempio: 'TC caviglia' },
];

export const zonaDa = (id) => ZONE.find((z) => z.id === id) || null;
