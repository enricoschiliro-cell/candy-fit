import { fotogramma, disegna } from "./caramella.js";
import { LARGO, ALTO, disegnaOmino } from "./omino.js";
import * as D from "./dati.js";

const $ = (id) => document.getElementById(id);
const oggi = () => D.giorno(new Date());
const fermo = matchMedia("(prefers-reduced-motion: reduce)");

// ---- dati ----
const CHIAVE = "candyfit";
function carica() {
  const grezzo = localStorage.getItem(CHIAVE);
  if (!grezzo) return D.vuoto();
  try { const s = JSON.parse(grezzo); if (s.v === 1 && Array.isArray(s.sedute)) return { ...D.vuoto(), ...s }; } catch { /* sotto */ }
  localStorage.setItem(CHIAVE + "-rotto", grezzo); // non butto via niente: resta recuperabile
  return D.vuoto();
}
let st = carica();
const salva = () => localStorage.setItem(CHIAVE, JSON.stringify(st));

// ---- disegni ----
const PAL = { o: "#E3263B", d: "#1A1423", q: "#FFC400", k: "#1A1423", b: "#2B59FF", w: "#FFF6E0", c: "#8FD3FF" };
const FASCIA = [["..qqqqqqqqqqqq...", ".qqqqqqqqqqqqqqqq", "...............qq", "................q"], 4, 6];
const ACCESSORI = [
  ["Polsini", [[["ww", "bb", "ww"], 4, 14], [["ww", "bb", "ww"], 18, 14]]],
  ["Scaldamuscoli", [[["wwwwwwwwwwwwwwww", "qqqqqqqqqqqqqqqq", "wwwwwwwwwwwwwwww"], 4, 17]]],
  ["Borraccia", [[[".kk.", ".kk.", "cccc", "cwcc", "cwcc", "cccc", "cccc", "cccc"], 20, 13]]],
  ["Medaglia", [[["b....b", ".b..b.", "..bb..", ".qqqq.", ".qwqq.", ".qqqq.", "..qq.."], 9, 13]]],
];
const vestita = (n) => ({ pezzi: [FASCIA, ...ACCESSORI.slice(0, n).flatMap((a) => a[1])] });
function caramella(cv, scala, opzioni = {}, look = vestita(D.accessori(st))) {
  const g = fotogramma({ cuffie: false, ...opzioni, look }).slice(0, 26); // sotto la riga 25 è sempre vuoto
  cv.width = 32 * scala; cv.height = 26 * scala;
  disegna(cv.getContext("2d"), g, scala, 0, 0, PAL);
}
const DIVANO = ["....kkkkkkkkkkkkkkkkkkkk....", "...kbbbbbbbbbkkbbbbbbbbbk...", "...kbbbbbbbbbkkbbbbbbbbbk...", "...kbbbbbbbbbkkbbbbbbbbbk...",
  ".kkkbbwwbbbbbkkbbbbbwwbbkkk.", "kbbkbbwkbbbbbkkbbbbbkwbbkbbk", "kbbkbbbbbbbbbkkbbbbbbbbbkbbk", "kbbkkkkkkkkkkkkkkkkkkkkkkbbk",
  "kbbkbbbbbbbbbkkbbbbbbbbbkbbk", "kbbkbbbbbbbbbkkbbbbbbbbbkbbk", "kbbkkkkkkkkkkkkkkkkkkkkkkbbk", "kbbbbbbbbbbbbbbbbbbbbbbbbbbk", "kkkkkkkkkkkkkkkkkkkkkkkkkkkk", "..kk....................kk.."];
function divano(cv, scala, ko) {
  cv.width = 28 * scala; cv.height = 14 * scala; cv.classList.toggle("ko", ko);
  disegna(cv.getContext("2d"), ko ? DIVANO.map((r) => r.replace(/w/g, "k")) : DIVANO, scala, 0, 0, PAL);
}
const scala = (px) => Math.max(2, Math.floor(px)); // solo numeri interi: i pixel restano netti

// ---- schermate ----
let vista = "";
function vai(nome) {
  vista = nome;
  for (const m of document.querySelectorAll("main")) m.hidden = m.id !== nome;
  scrollTo(0, 0);
  ({ oggi: mostraOggi, diario: mostraDiario })[nome]?.();
}
function voci(elenco) {
  $("voci").replaceChildren(...elenco.map(([testo, nota, fai]) => {
    const b = document.createElement("button"); b.append(testo);
    if (nota) { const s = document.createElement("small"); s.textContent = nota; b.append(s); }
    b.onclick = fai; return b;
  }));
}

const FRASI = {
  prima: ["Io sono Caramella. Quello è il Divano, e finora ha vinto lui. Tre sedute e lo mandiamo giù."],
  zero: ["Settimana nuova, Divano riposato. Tu molto meno, scommetto. In piedi.", "Il Divano usa «Ancora cinque minuti». Non funziona. Tocca a te.", "Zero su tre. Non è un voto, è un invito. Muoviti."],
  una: ["Il Divano barcolla. Adesso non sederti sopra a consolarlo.", "Una è andata. Me ne aspettavo mezza, bravo. Ora la seconda."],
  due: ["Ne manca una. Se molli adesso te lo ricordo fino a lunedì.", "Il Divano è alle corde. Una seduta e crolla."],
  vinta: ["Divano K.O. Oggi puoi sederti, ma con rispetto.", "Settimana vinta. Non fare quella faccia, te la sei meritata."],
  fatta: ["Per oggi basta così. Riposare è parte dell'allenamento, non una scusa.", "Già fatto. Vai a studiare, qui ci penso io."],
  ieri: ["Ti sei allenato ieri: oggi riposa. Domani però ti voglio qui."],
  tornato: ["Guarda chi si rivede. Nessuna predica: si riparte da oggi.", "Il Divano ti ha tenuto il posto. Io ti ho tenuto la fascia. Andiamo."],
  seduta: ["Schiena dritta, principe.", "Respira. È gratis.", "Il Divano sta guardando.", "Piano e bene.", "Bravo. Non montarti la testa."],
};
const una = (l, n = new Date().getDate()) => l[n % l.length];

function mostraOggi() {
  const g = oggi(), n = D.giorniFatti(st, g), ko = n >= D.OBIETTIVO, manca = D.OBIETTIVO - n, vinte = D.riuscite(st);
  const ultima = st.sedute.at(-1)?.giorno, l = Math.min(innerWidth, 480);
  divano($("divano"), scala(l / 52), ko);
  caramella($("eroe"), scala(l / 48));
  $("vita").style.width = `${(Math.max(0, manca) / D.OBIETTIVO) * 100}%`;
  $("stato").textContent = ko ? "Battuto. Torna lunedì" : manca === 1 ? "Ancora 1 seduta per batterlo" : `Ancora ${manca} sedute per batterlo`;
  $("riuscite").textContent = vinte === 1 ? "1 settimana vinta" : `${vinte} settimane vinte`;
  const tipo = D.prossimoTipo(st);
  const diario = ["Diario", "", () => vai("diario")];
  if (D.daAllungare(st, g)) {
    $("frase").textContent = `Due settimane vinte di fila. Aggiungiamo un giro? Da ${D.minuti(tipo, false, st.giri)} a ${D.minuti(tipo, false, st.giri + 1)} minuti.`;
    voci([["Ci sto", "", () => { st.giri++; st.giriDa = g; salva(); mostraOggi(); }], ["Non ancora", "", () => { st.rimandata = D.lunedi(g); salva(); mostraOggi(); }], diario]);
    return;
  }
  const caso = !ultima ? "prima" : ultima === g ? (ko ? "vinta" : "fatta") : ko ? "vinta" : ultima === D.piu(g, -1) ? "ieri" : ultima < D.piu(g, -9) ? "tornato" : ["zero", "una", "due"][n];
  $("frase").textContent = D.copiaVecchia(st, g) ? "È passato un mese: salva una copia del diario, prima che il Divano se la mangi." : una(FRASI[caso]);
  voci([["Allenati", `${D.minuti(tipo, false, st.giri)} min`, () => inizia(tipo, false)], ["Colpo rapido", `${D.minuti(tipo, true)} min`, () => inizia(tipo, true)], diario]);
}

// ---- suoni e schermo acceso ----
let audio = null, blocco = null;
function accendiAudio() { // va chiamata da un tocco, se no l'iPhone tace
  if (navigator.audioSession) navigator.audioSession.type = "ambient"; // non ferma la musica di altre app
  audio ||= new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
}
function suona(...note) {
  if (!audio) return;
  note.forEach(([hz, dura], i) => {
    const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + i * 0.13;
    o.type = "square"; o.frequency.value = hz; v.gain.setValueAtTime(0.12, t); v.gain.exponentialRampToValueAtTime(0.001, t + dura);
    o.connect(v).connect(audio.destination); o.start(t); o.stop(t + dura);
  });
}
async function tieniAcceso() {
  try { blocco = await navigator.wakeLock?.request("screen"); if (!corsa) lascia(); } catch { blocco = null; }
}
const lascia = () => { blocco?.release(); blocco = null; };

// ---- seduta ----
let corsa = null;
function inizia(tipo, corta) {
  accendiAudio();
  const passi = D.sequenza(tipo, corta, st.giri);
  passi.unshift({ es: passi[0].es, sec: 5, fase: passi[0].fase, pausa: true });
  corsa = { tipo, corta, passi, i: 0, resto: passi[0].sec, ferma: false, ultimo: performance.now(), t: 0, battuta: 0 };
  vai("seduta"); tieniAcceso(); passo();
  corsa.giro = setInterval(avanza, 100);
}
function passo() {
  const p = corsa.passi[corsa.i], e = D.ESERCIZI[p.es];
  $("fase").textContent = p.fase; $("conto").textContent = `${corsa.i + 1}/${corsa.passi.length}`;
  $("arriva").textContent = p.pausa ? `${corsa.i ? "Riposa. " : ""}Tra poco${p.lato ? `, ${p.lato.toLowerCase()}` : ""}:` : p.lato || "Vai!";
  $("nome").textContent = e.nome; $("testo").textContent = e.testo;
  $("pausa").textContent = corsa.ferma ? "Riprendi" : "Pausa";
  $("battuta").hidden = !p.pausa || !corsa.i;
  if (p.pausa) $("battuta").textContent = una(FRASI.seduta, corsa.battuta++);
  disegnaSeduta();
}
function disegnaSeduta() {
  const p = corsa.passi[corsa.i], palco = $("omino").parentElement;
  $("tempo").textContent = p.sec > 60 ? `${Math.floor(Math.ceil(corsa.resto) / 60)}:${String(Math.ceil(corsa.resto) % 60).padStart(2, "0")}` : Math.ceil(corsa.resto);
  const totale = corsa.passi.reduce((n, x) => n + x.sec, 0), fatto = corsa.passi.slice(0, corsa.i).reduce((n, x) => n + x.sec, 0) + p.sec - corsa.resto;
  $("avanti").style.width = `${(fatto / totale) * 100}%`;
  const cv = $("omino"), s = scala(Math.min(palco.clientWidth / LARGO, (palco.clientHeight - 16) / ALTO));
  if (cv.width !== LARGO * s) { cv.width = LARGO * s; cv.height = ALTO * s; }
  const secondo = p.lato === "Secondo lato" || (D.ESERCIZI[p.es].lati && corsa.resto <= p.sec / 2);
  disegnaOmino(cv.getContext("2d"), p.es, corsa.t, s, secondo);
  const tick = Math.floor(corsa.t * 2);
  caramella($("tifo"), 3, fermo.matches ? {} : { passo: tick % 2, salto: p.pausa ? 0 : tick % 2, occhi: p.pausa ? "chiusi" : "aperti" });
}
function avanza() {
  const ora = performance.now(), dt = (ora - corsa.ultimo) / 1000; corsa.ultimo = ora;
  if (corsa.ferma) return;
  const p = corsa.passi[corsa.i], prima = Math.ceil(corsa.resto), meta = p.sec / 2;
  const cambio = !p.pausa && D.ESERCIZI[p.es].lati && corsa.resto > meta;
  corsa.resto -= dt; corsa.t += dt;
  if (corsa.resto <= 0) return prossimo();
  if (cambio && corsa.resto <= meta) { suona([660, 0.12], [660, 0.12]); $("arriva").textContent = "Cambia lato!"; }
  const s = Math.ceil(corsa.resto); if (s !== prima && s <= 3) suona([440, 0.1]);
  disegnaSeduta();
}
function prossimo() {
  if (++corsa.i >= corsa.passi.length) return finita();
  const p = corsa.passi[corsa.i]; corsa.resto = p.sec;
  suona(...(p.pausa ? [[392, 0.2]] : [[659, 0.12], [880, 0.25]]));
  passo();
}
function ferma(si) { corsa.ferma = si; corsa.ultimo = performance.now(); $("pausa").textContent = si ? "Riprendi" : "Pausa"; if (!si) tieniAcceso(); }
function chiudi() { clearInterval(corsa.giro); corsa = null; lascia(); }
$("pausa").onclick = () => { accendiAudio(); ferma(!corsa.ferma); };
$("salta").onclick = () => prossimo();
$("esci").onclick = () => { ferma(true); $("domanda").returnValue = "no"; $("domanda").showModal(); };
$("domanda").onclose = () => { if (!corsa) return; if ($("domanda").returnValue === "esci") { chiudi(); vai("oggi"); } else ferma(false); };
// se il telefono si blocca o cambi app, la seduta va in pausa da sola
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { if (corsa) ferma(true); } else if (vista === "oggi") mostraOggi();
});

function finita() {
  if (corsa.t < corsa.passi.reduce((n, p) => n + p.sec, 0) / 2) { // saltata più di metà: non conta
    chiudi(); vai("oggi"); $("frase").textContent = "Hai saltato più di metà seduta. Il Divano ringrazia: questa non conta."; return;
  }
  const g = oggi(), { tipo, corta } = corsa, vinteP = D.riuscite(st), accP = D.accessori(st);
  const s = { ts: Date.now(), giorno: g, tipo, corta, min: D.minuti(tipo, corta, st.giri), fatica: null };
  st.sedute.push(s); salva(); chiudi(); // salvata subito: se chiudi l'app adesso, conta lo stesso
  navigator.storage?.persist?.();
  const vinta = D.riuscite(st) > vinteP, nuovo = D.accessori(st) > accP ? ACCESSORI[accP][0] : null, n = D.giorniFatti(st, g);
  suona(...(vinta ? [[523, .15], [659, .15], [784, .15], [1047, .4]] : [[523, .15], [784, .3]]));
  $("titolo").textContent = vinta ? "Divano K.O.!" : "Colpito!";
  $("detto").textContent = (vinta ? "Settimana vinta. Lo ammetto, non ci avrei scommesso. " : n >= D.OBIETTIVO ? "Era già a terra, ma va bene. " : n === 2 ? "Due su tre. Il Divano trema. " : "Uno su tre. Il Divano ha smesso di ridere. ")
    + (nuovo ? `Nuovo accessorio: ${nuovo.toLowerCase()}! ` : "") + "Com'è andata?";
  $("fatica").replaceChildren(...["facile", "giusta", "dura"].map((f) => {
    const b = document.createElement("button"); b.textContent = f; b.onclick = () => { s.fatica = f; salva(); vai("oggi"); }; return b;
  }));
  vai("fine");
  let t = 0; const l = Math.min(innerWidth, 480), px = scala(l / 40);
  divano($("vinto"), scala(l / 52), n >= D.OBIETTIVO);
  const balla = () => {
    if (vista !== "fine") return clearInterval(ballo);
    caramella($("festa"), px, fermo.matches ? { occhi: "felici" } : { occhi: "felici", salto: [0, 2, 4, 2][t % 4], passo: t % 2, vista: vinta ? ["fronte", "fronte", "fronte", "fronte", "lato", "dietro", "lato", "fronte"][t % 8] : "fronte" }); t++;
  };
  const ballo = setInterval(balla, 180); balla();
}

// ---- diario ----
const dataBella = (g, o = { weekday: "short", day: "numeric", month: "short" }) => { const [a, m, d] = g.split("-").map(Number); return new Date(a, m - 1, d).toLocaleDateString("it-IT", o); };
function mostraDiario() {
  const el = (tag, testo, classe) => { const e = document.createElement(tag); if (testo) e.textContent = testo; if (classe) e.className = classe; return e; };
  const sett = D.settimane(st);
  $("settimane").replaceChildren(...(sett.length ? sett.map((l) => {
    const n = D.giorniFatti(st, l), r = el("div", "", n >= D.OBIETTIVO ? "sett vinta" : "sett");
    r.append(el("span", `Dal ${dataBella(l, { day: "numeric", month: "long" })}`), ...[0, 1, 2].map((i) => el("i", "", i < n ? "si" : "")));
    r.setAttribute("aria-label", `${r.textContent}: ${n} sedute`); r.setAttribute("role", "img"); return r;
  }) : [el("p", "Ancora vuoto. La prima riga la scrivi tu.")]));
  const acc = D.accessori(st), vinte = D.riuscite(st);
  $("armadio").replaceChildren(...ACCESSORI.map(([nome, pezzi], i) => {
    const d = el("div"), cv = el("canvas"), manca = (i + 1) * 2 - vinte;
    caramella(cv, 3, i < acc ? {} : { occhi: "dorme" }, i < acc ? { pezzi: [FASCIA, ...pezzi] } : { pezzi: [FASCIA] });
    d.append(cv, el("p", i < acc ? nome : `Tra ${manca} settiman${manca === 1 ? "a vinta" : "e vinte"}`)); return d;
  }));
  $("elenco").replaceChildren(...st.sedute.slice().reverse().map((s) => {
    const li = el("li"); li.append(el("span", `${dataBella(s.giorno)}, seduta ${s.tipo}`), el("span", `${s.min} min${s.fatica ? `, ${s.fatica}` : ""}`)); return li;
  }));
}
document.querySelector("[data-vai]").onclick = () => vai("oggi");
$("esporta").onclick = async () => {
  const nome = `candy-fit-${oggi()}.json`, file = new File([JSON.stringify({ ...st, copia: oggi() })], nome, { type: "application/json" });
  try {
    if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file] });
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); }
    st.copia = oggi(); salva(); $("esito").textContent = "Copia creata.";
  } catch (e) { $("esito").textContent = e.name === "AbortError" ? "Copia annullata." : "La copia non è riuscita. Riprova."; }
};
$("importa").onclick = () => $("file").click();
$("file").onchange = async () => {
  const f = $("file").files[0]; if (!f) return;
  try {
    const prima = st.sedute.length; st = D.unisci(st, JSON.parse(await f.text())); salva(); mostraDiario();
    $("esito").textContent = `Copia caricata. Sedute aggiunte: ${st.sedute.length - prima}.`;
  } catch { $("esito").textContent = "Questo file non è una copia di Candy Fit. Non ho cambiato niente."; }
  $("file").value = "";
};

// Offline. In locale resta spento, se no durante le prove si vedono file vecchi (si accende con ?sw).
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.search === "?sw")) navigator.serviceWorker.register("sw.js");
addEventListener("resize", () => { if (vista === "oggi") mostraOggi(); });
vai("oggi");
