// Esercizi, sequenza della seduta e conti della settimana. Niente schermo qui: si prova con `node test.mjs`.
export const OBIETTIVO = 3; // sedute a settimana
export const MAX_GIRI = 4;

const S = "sedia", M = "muro";
// lati: a metà tempo si cambia lato. Testi scritti da noi, movimenti presi dalle fonti in esercizi.md
export const ESERCIZI = {
  marcia: { nome: "Marcia sul posto", testo: "Alza un piede alla volta. Muovi le braccia a ritmo, gomiti piegati." },
  talloni: { nome: "Talloni avanti", testo: "Appoggia avanti un tallone alla volta e dai un pugno leggero in avanti." },
  ginocchia: { nome: "Ginocchia alte", testo: "Porta il ginocchio verso la mano opposta. Schiena dritta." },
  spalle: { nome: "Cerchi con le spalle", testo: "Braccia morbide lungo i fianchi. Metà tempo in avanti, metà indietro." },
  piegamenti: { nome: "Piccoli piegamenti", testo: "Braccia avanti. Scendi di pochi centimetri e risali." },
  sedia: { nome: "Su dalla sedia", testo: "Siediti sul bordo. Alzati piano usando le gambe, poi torna giù piano.", oggetto: S },
  muro: { nome: "Piegamenti al muro", testo: "Mani al muro all'altezza del petto. Piega i gomiti e poi spingi. Schiena dritta.", oggetto: M },
  ponte: { nome: "Ponte", testo: "Sdraiato, ginocchia piegate. Spingi sui piedi e alza il bacino, poi scendi piano." },
  quadrupedia: { nome: "Quattro zampe", testo: "Mani sotto le spalle. Allunga un braccio, torna, poi una gamba. Uno alla volta." },
  punte: { nome: "Talloni su", testo: "Una mano sulla sedia. Sali sulle punte piano e scendi piano.", oggetto: S },
  squat: { nome: "Mini squat", testo: "Mani sullo schienale. Piega le ginocchia fin dove è comodo, schiena dritta.", oggetto: S },
  laterale: { nome: "Gamba di lato", testo: "Tieniti alla sedia. Alza la gamba di lato senza inclinare il busto.", oggetto: S, lati: true },
  plank: { nome: "Plank in ginocchio", testo: "Avambracci e ginocchia a terra, pancia stretta. Tieni per tre respiri, riposa, ripeti." },
  glutei: { nome: "Allunga i glutei", testo: "Sdraiato, una caviglia sull'altra coscia. Tira la gamba sotto verso il petto." },
  dietro: { nome: "Dietro la coscia", testo: "Sdraiato, una gamba piegata. Alza l'altra tesa e tirala verso di te, mani sotto il ginocchio." },
  davanti: { nome: "Davanti alla coscia", testo: "Sul fianco, ginocchia vicine. Porta il tallone di sopra verso il sedere." },
  polpacci: { nome: "Polpacci", testo: "Un passo avanti, mani al muro. Gamba dietro tesa, tallone verso terra.", oggetto: M },
};

const CALDO = [["marcia", 180], ["talloni", 60], ["ginocchia", 30], ["spalle", 45], ["piegamenti", 45]];
const FORZA = { A: ["sedia", "muro", "ponte", "quadrupedia", "punte"], B: ["squat", "muro", "laterale", "plank", "ponte"] };
const ALLUNGO = ["glutei", "dietro", "davanti", "polpacci"];

/** Tutti i passi di una seduta. La pausa viene prima dell'esercizio, così mostra che cosa arriva. */
export function sequenza(tipo, corta, giri = 2) {
  const passi = CALDO.map(([es, sec]) => ({ es, sec, fase: "Riscaldamento" }));
  const forza = corta ? FORZA[tipo].slice(0, 3) : Array(giri).fill(FORZA[tipo]).flat();
  for (const es of forza) passi.push({ es, sec: 20, fase: "Forza", pausa: true }, { es, sec: 40, fase: "Forza" });
  if (!corta) for (const es of ALLUNGO) for (const lato of ["Primo lato", "Secondo lato"])
    passi.push({ es, sec: 10, fase: "Stretching", pausa: true, lato }, { es, sec: 20, fase: "Stretching", lato });
  return passi;
}
export const minuti = (tipo, corta, giri) => Math.round(sequenza(tipo, corta, giri).reduce((n, p) => n + p.sec, 0) / 60);

// Date sempre locali, scritte AAAA-MM-GG: l'ora di Greenwich sposterebbe le sedute della notte.
export const giorno = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const data = (g) => { const [a, m, d] = g.split("-").map(Number); return new Date(a, m - 1, d); };
export const piu = (g, n) => { const d = data(g); d.setDate(d.getDate() + n); return giorno(d); };
export const lunedi = (g) => piu(g, -((data(g).getDay() + 6) % 7));

export const vuoto = () => ({ v: 1, sedute: [], giri: 2, giriDa: null, rimandata: null, copia: null });

/** Giorni allenati nella settimana che contiene g. Due sedute nello stesso giorno valgono una. */
export const giorniFatti = (st, g) => new Set(st.sedute.filter((s) => lunedi(s.giorno) === lunedi(g)).map((s) => s.giorno)).size;
export const settimane = (st) => [...new Set(st.sedute.map((s) => lunedi(s.giorno)))].sort().reverse();
export const riuscite = (st) => settimane(st).filter((l) => giorniFatti(st, l) >= OBIETTIVO).length;
export const accessori = (st) => Math.min(4, Math.floor(riuscite(st) / 2));
export const prossimoTipo = (st) => (st.sedute.at(-1)?.tipo === "A" ? "B" : "A");

/** Propone di allungare dopo due settimane riuscite di fila con la durata attuale, se le ultime sedute non erano dure. */
export function daAllungare(st, oggi) {
  const l = lunedi(oggi);
  if (st.giri >= MAX_GIRI || st.rimandata === l) return false;
  const fine = giorniFatti(st, l) >= OBIETTIVO ? l : piu(l, -7), inizio = piu(fine, -7);
  if (st.giriDa && inizio <= lunedi(st.giriDa)) return false; // la settimana del cambio non conta
  if ([fine, inizio].some((x) => giorniFatti(st, x) < OBIETTIVO)) return false;
  return st.sedute.slice(-3).filter((s) => s.fatica === "dura").length < 2;
}

/** true se è passato più di un mese dall'ultima copia (o dalla prima seduta). */
export const copiaVecchia = (st, oggi) => st.sedute.length > 0 && piu(st.copia || st.sedute[0].giorno, 30) < oggi;

const GIORNO = /^\d{4}-\d{2}-\d{2}$/;
/** Unisce una copia ai dati presenti senza cancellare niente. Lancia un errore se il file non è una copia valida. */
export function unisci(st, copia) {
  const buona = (s) => s && Number.isFinite(s.ts) && GIORNO.test(s.giorno) && giorno(data(s.giorno)) === s.giorno && ["A", "B"].includes(s.tipo);
  if (copia?.v !== 1 || !Array.isArray(copia.sedute) || !copia.sedute.every(buona)) throw new Error("copia non valida");
  const tutte = new Map(copia.sedute.map(({ ts, giorno, tipo, corta, min, fatica }) =>
    [ts, { ts, giorno, tipo, corta: !!corta, min: Number(min) || 0, fatica: ["facile", "giusta", "dura"].includes(fatica) ? fatica : null }]));
  for (const s of st.sedute) tutte.set(s.ts, s);
  const giri = Number.isInteger(copia.giri) ? Math.min(MAX_GIRI, Math.max(2, copia.giri)) : 2;
  const suo = giri > st.giri;
  return { ...st, sedute: [...tutte.values()].sort((a, b) => a.ts - b.ts), giri: suo ? giri : st.giri,
    giriDa: suo && GIORNO.test(copia.giriDa) ? copia.giriDa : st.giriDa };
}
