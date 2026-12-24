// Caramella di Candy FM: un fantasmino in pixel a tinta unita (24x24), verde o del colore della canzone, con le cuffie.
// Niente luci, ombre o contorni: un colore solo. È lo stesso disegno del pet di Claude Code.
// Funziona sia nel browser (disegno animato su canvas) sia in Node (per generare le icone PNG).

export const PALETTE = {
  o: "#1FCB4A", // corpo
  d: "#111111", // occhi
  p: "#FF2D87", // archetto delle cuffie
  c: "#FFC400", // padiglioni
  n: "#111111", // note musicali
  G: "#E3263B", // chitarra elettrica (canzoni rock)
  g: "#5A0B16", // contorno chitarra
  s: "#F2F2F2", // pickup
  w: "#9A6A3A", // manico
  H: "#2B1A10", // paletta
  B: "#F2C14E", D: "#6B4A00", // basso
  f: "#D9A05B", F: "#6B3E12", z: "#2B1A10", // chitarra acustica
  y: "#E9B949", Y: "#8A6410", u: "#FFF1B8", // sassofono
  m: "#C8C8C8", M: "#7A7A7A", K: "#1A1A1A", // microfono
  L: "#222222", t: "#F4F4F4", T: "#FF5A36", // tastiera
  r: "#FF7A1A", R: "#FFD23F", l: "#6B3E12", // maracas
  e: "#8A2A1A", E: "#F3E3C3", i: "#C0392B", I: "#F2C14E", // tamburo
  A: "#B0B6BC", a: "#3A3A3A", // armonica
  // accessori (collezione di look)
  1: "#FF5A36", 2: "#FFFFFF", 3: "#FFD23F", // cappello di lana
  4: "#111111", 5: "#2B2B3A", 6: "#9FE3FF", // occhiali da sole
  7: "#FF7AB6", 8: "#FFD23F", // fiore
  9: "#E3263B", N: "#7A0F1E", // papillon
  J: "#FFC400", j: "#E3263B", // corona
  S: "#7B2CFF", // cresta
  U: "#FFE14D", // stellina
  V: "#FF3B6B", // cuoricino
};

// Accessori: [disegno, x, y] nello spazio 24x24 del corpo. Si muovono insieme a Caramella.
export const ACCESSORI = {
  cappello: { nome: "Cappello di lana", pezzi: [[[".....22.....", "....1111....", "..11111111..", ".1111111111.", "131313131313", "333333333333"], 6, 0]] },
  occhiali: { nome: "Occhiali da sole", pezzi: [[["44444444444444", ".5655....5655.", ".5555....5555.", ".5555....5555.", "..55......55.."], 5, 8]] },
  fiore: { nome: "Fiore", pezzi: [[[".7.7.", "77777", ".787.", "77777", ".7.7."], 15, 1]] },
  papillon: { nome: "Papillon", pezzi: [[["99..99", "99NN99", "99..99"], 9, 16]] },
  corona: { nome: "Corona", pezzi: [[["J.JJ.J", "JJJJJJ", "JjJJjJ"], 9, 1]] },
  cresta: { nome: "Cresta rock", pezzi: [[["S.S.S", "SSSSS", ".SSS.", ".SSS."], 10, 0]] },
  stellina: { nome: "Stellina pop", pezzi: [[["..U..", "..U..", "UUUUU", "..U..", "..U.."], 17, 0]] },
  cuoricino: { nome: "Cuoricino", pezzi: [[[".V.V.", "VVVVV", ".VVV.", "..V.."], 10, 16]] },
};

// Chitarra elettrica a tracolla: 17x13, messa sul corpo (x 4, y 11) senza coprire gli occhi.
const CHITARRA = [
  "...............HH",
  "..............HH.",
  ".............ww..",
  "............ww...",
  "...........ww....",
  "..gg......ww.....",
  ".gGGg....ww......",
  "gGGGGg..ww.......",
  "gGGGGGgww........",
  "gGsGsGGw.........",
  "gGGGGGGg.........",
  ".gGGGGGg.........",
  "..ggggg..........",
];
// Basso: come la chitarra ma col manico piu' lungo e giallo.
const BASSO = [".................HH", "................HH.", "...............ww", "..............ww.",
  ...CHITARRA.slice(2).map((r) => r.replace(/G/g, "B").replace(/g/g, "D"))];
const ACUSTICA = [
  "...............HH", "..............HH.", ".............ww..", "............ww...", "...........ww....",
  "..FFF.....ww.....", ".FfffF...ww......", "FfffffF.ww.......", "FffzzfFww........", "FfzzzzfF.........",
  "FffzzffF.........", ".FffffF..........", "..FFFF...........",
];
const SAX = [
  ".......Y.", "......yY.", ".....yy..", "....yuy..", "....yy...", "....yuy..",
  "....yy...", "YYY.yuy..", ".yy.yy...", ".yy.yy...", ".yyyyy...", "..yyy....",
];
const MICROFONO = [".mm.", "mMMm", "mMMm", ".mm.", ".KK.", ".KK.", ".KK.", ".KK."];
const TASTIERA = [
  "LLLLLLLLLLLLLLLLLLLL", "LtLtLttLtLtLttLtLttL", "LtLtLttLtLtLttLtLttL", "LttttttttttttttttttL", "LTTTTTTTTTTTTTTTTTTL",
];
const MARACA = [".rr.", "rRrr", "rrRr", ".rr.", "..l.", "..l."];
const TAMBURO = [
  ".eeeeeeeeee.", "eEEEEEEEEEEe", "iiiiiiiiiiii", "iIiiIiiIiiIi", "iiIiiIiiIiii", "iiiiiiiiiiii", ".iiiiiiiiii.",
];
const ARMONICA = ["AAAAAA", "AaAaAa"];
// Ogni strumento: pezzi [disegno, x, y, quanto si muove a tempo]. Caramella non ha mani: si muove lo strumento.
const STRUMENTI = {
  elettrica: [[CHITARRA, 4, 11, 1]],
  basso: [[BASSO, 4, 9, 1]],
  acustica: [[ACUSTICA, 4, 11, 1]],
  sax: [[SAX, 1, 11, 1]],
  microfono: [[MICROFONO, 4, 13, -1]],
  tastiera: [[TASTIERA, 2, 16, 1]],
  maracas: [[MARACA, 0, 14, 1], [MARACA, 20, 14, -1]],
  tamburo: [[TAMBURO, 6, 16, 1]],
  armonica: [[ARMONICA, 9, 15, 1]],
};
// Genere (generi.json) -> strumento
export const STRUMENTO_DI = {
  rock: "elettrica", indie: "elettrica", funk: "basso", jazz: "sax", folk: "acustica", cantautori: "acustica",
  brasiliana: "acustica", blues: "armonica", pop: "microfono", "hip hop": "microfono", soul: "microfono",
  elettronica: "tastiera", "city pop": "tastiera", "colonna sonora": "tastiera", latina: "maracas",
  world: "tamburo", reggae: "tamburo",
};

// Corpo: cupola, fianchi dritti e orlo a quattro punte corte. In piedi è largo 16 (righe 4-19), quando dorme 20 (righe 11-19).
const IN_PIEDI = { x: 4, y: 4, w: 16, taglio: [5, 3, 2, 1, 1] };
const BASSA = { x: 2, y: 11, w: 20, taglio: [5, 2, 1] };

function corpo(metti, { x, y, w, taglio }, cuffie, onda) {
  const riga = (r) => taglio[r - y] ?? 0; // quanti pixel mancano per lato
  if (cuffie) {
    // archetto: la cupola allargata di un pixel per lato e alzata di due; il corpo poi ne copre l'interno
    for (let r = y; r <= y + taglio.length; r++) metti(Array(3).fill("p".repeat(w - 2 * riga(r) + 2)), x + riga(r) - 1, r - 2);
    for (const da of [x - 2, x + w]) metti(Array(w > 16 ? 4 : 5).fill("cc"), da, y + taglio.length + 1);
  }
  for (let r = y; r < 20; r++) metti(["o".repeat(w - 2 * riga(r))], x + riga(r), r);
  const p = (w - 8) / 4;
  [[0, p], [p + 2, p + 1], [2 * p + 5, p + 1], [3 * p + 8, p]].forEach(([da, largo], i) =>
    metti(Array(1 + ((i + onda) % 2)).fill("o".repeat(largo)), x + da, 20));
}

// Occhi: due fessure scure, senza bocca.
const OCCHI = {
  aperti: { righe: ["dd", "dd", "dd", "dd"], dx: 0, dy: 0 },
  chiusi: { righe: ["dddd"], dx: -1, dy: 2 },
  felici: { righe: [".dd.", "d..d"], dx: -1, dy: 1 },
  dorme: { righe: ["dddd"], dx: -1, dy: 6 },
};
const OCCHI_X = [7, 15], OCCHI_Y = 9;
const NOTA = [".nn..", ".n.n.", ".n...", "nn...", "nn..."];
const NOTA_DOPPIA = [".nnnn", ".n..n", ".n..n", "nn.nn", "nn.nn"];
const ZZZ = ["nnn", "..n", ".n.", "nnn"];
// colonne tolte nella vista di lato (giravolta): il corpo si stringe da 24 a 18, gli occhi restano interi
const LATO_VIA = new Set([2, 4, 11, 12, 19, 21]);

/** Caramella da sola (24x24): corpo, occhi, accessorio, strumento. vista: "fronte" | "lato" | "dietro". */
function strato({ passo, occhi, sguardo, vista, chitarra, plettro, look, cuffie }) {
  const L = Array.from({ length: 24 }, () => Array(24).fill("."));
  const metti = (righe, x0, y0) => righe.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch !== "." && x0 + x >= 0 && x0 + x < 24 && y0 + y >= 0 && y0 + y < 24) L[y0 + y][x0 + x] = ch;
  }));
  const dorme = occhi === "dorme";
  corpo(metti, dorme ? BASSA : IN_PIEDI, cuffie, dorme ? 0 : passo % 2);
  const occhiali = look === "occhiali";
  if (vista !== "dietro" && !occhiali) {
    const o = OCCHI[occhi] || OCCHI.aperti;
    for (const x of OCCHI_X) metti(o.righe, x + o.dx + sguardo * 2, OCCHI_Y + o.dy);
  }
  const acc = look && look.pezzi ? look : ACCESSORI[look]; // le scene dello spazietto portano i loro
  // quando dorme è più bassa: scende anche quello che indossa. Gli occhiali di schiena non si vedono.
  const giuDi = (y) => (!dorme ? 0 : y < 8 ? 7 : y < 14 ? 4 : y < 20 ? 2 : 0);
  if (acc && !(occhiali && vista === "dietro")) acc.pezzi.forEach(([d, x, y]) => metti(d, x, y + giuDi(y)));
  const su = plettro % 2; // a tempo: lo strumento va giu' e su (m negativo = a tempo alterno)
  (STRUMENTI[chitarra === true ? "elettrica" : chitarra] || []).forEach(([d, x, y, m]) => metti(d, x, y + (m > 0 ? su : 1 - su)));
  let righe = L.map((r) => r.join(""));
  if (vista === "dietro") righe = righe.map((r) => [...r].reverse().join("")); // il riflesso passa dall'altra parte
  if (vista === "lato") righe = righe.map((r) => "...." + [...r].filter((_, x) => !LATO_VIA.has(x)).join("") + "..");
  return righe;
}

/** Restituisce la griglia (array di righe) di un fotogramma.
 *  Balli: inclina (-1/0/1, dondolo), dx (spostamento laterale), vista (giravolta), salto fino a 4 (saltelli alti). */
export function fotogramma({ salto = 0, passo = 0, occhi = "aperti", sguardo = 0, note = -1, zzz = -1,
  inclina = 0, dx = 0, vista = "fronte", chitarra = false, plettro = 0, look = null, cuffie = true } = {}) {
  const W = 32, H = 30; // tela piu' larga: spazio per note e zzz
  const g = Array.from({ length: H }, () => Array(W).fill("."));
  const ox = 4 + dx, oy = 4 - salto; // posizione del corpo sulla tela
  const metti = (righe, x0, y0) => righe.forEach((r, y) => [...r].forEach((ch, x) => {
    const X = x0 + x, Y = y0 + y;
    if (ch !== "." && X >= 0 && X < W && Y >= 0 && Y < H) g[Y][X] = ch;
  }));
  const caramella = strato({ passo, occhi, sguardo, vista, chitarra, plettro, look, cuffie });
  // dondolo: le righe in alto si spostano di piu', l'orlo resta fermo
  caramella.forEach((r, y) => metti([r], ox + Math.round(inclina * Math.max(0, 21 - y) / 5.5), oy + y));
  if (note >= 0) {
    const f = note % 12; // le note salgono e spariscono
    if (f < 8) metti(NOTA, ox + 21, oy + 5 - Math.floor(f / 2));
    if (f >= 4) metti(NOTA_DOPPIA, ox + 23 - 0, oy + 2 - Math.floor((f - 4) / 2) + 6);
  }
  if (zzz >= 0) metti(ZZZ, ox + 20, oy + 3 - Math.floor((zzz % 8) / 3));
  return g.map((r) => r.join(""));
}

const mescola = (a, b, t) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
/** Palette di Caramella ricolorata: il corpo prende il colore dato (per esempio il colore secondario della copertina). */
export function paletteDa(base) {
  if (!base || !/^#[0-9a-f]{6}$/i.test(base)) return PALETTE;
  const pal = { ...PALETTE, o: base };
  // corpo giallo o rosa come le cuffie: quel pezzo prende l'altro colore, se no sparisce
  const vicino = (hex) => [1, 3, 5].reduce((n, i) => n + Math.abs(parseInt(hex.slice(i, i + 2), 16) - parseInt(base.slice(i, i + 2), 16)), 0) < 130;
  if (vicino(PALETTE.c)) pal.c = PALETTE.p;
  if (vicino(PALETTE.p)) pal.p = PALETTE.c;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(base.slice(i, i + 2), 16));
  // Caramella scura: occhi chiarissimi del suo stesso colore (un piccolo terzo colore), il corpo resta com'e'
  if (scuro(base)) pal.d = mescola(base, "#ffffff", 0.82);
  // Caramella rossa: la chitarra diventa blu, se no sparisce sul corpo
  if (r > g + 50 && r > b + 50) Object.assign(pal, { G: "#2F6BFF", g: "#0E2A73" });
  return pal;
}

/** true se il colore e' scuro (luminosita' percepita sotto il 40%). */
export function scuro(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.4;
}

// Balli: ogni canzone ne ha uno, sempre lo stesso (scelto dal suo id). Il rock ha il suo: chitarra elettrica.
export const BALLI = ["classico", "dondolo", "giravolta", "saltelli", "laterale"];
const sceltaBallo = (id) => BALLI[[...String(id)].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) >>> 0, 7) % BALLI.length];

/** Opzioni del fotogramma t per un ballo. */
export function passoDiBallo(ballo, t, strumento = "elettrica") {
  // di base fluttua: sale e scende di due pixel, con l'orlo che ondeggia piano
  const o = { note: t, occhi: t % 16 < 12 ? "felici" : "aperti", salto: [0, 1, 2, 1][t % 4], passo: Math.floor(t / 2) % 2 };
  if (ballo === "suona") {
    Object.assign(o, { chitarra: strumento, plettro: t, salto: Math.floor(t / 2) % 2, occhi: t % 8 < 5 ? "chiusi" : "felici" });
  } else if (ballo === "dondolo") {
    Object.assign(o, { inclina: [-1, -0.5, 0.5, 1, 0.5, -0.5][t % 6], salto: [0, 1, 1, 0, 1, 1][t % 6] });
  } else if (ballo === "giravolta") {
    const f = t % 12; // fluttua un po', poi gira: fronte, lato, dietro, lato, fronte
    Object.assign(o, { salto: f < 8 ? o.salto : 2, vista: { 8: "lato", 9: "dietro", 10: "lato" }[f] || "fronte",
      sguardo: f === 8 ? 1 : f === 10 ? -1 : 0 });
  } else if (ballo === "saltelli") {
    const f = t % 6;
    Object.assign(o, { salto: [0, 2, 4, 4, 2, 0][f], occhi: f === 2 || f === 3 ? "felici" : "aperti" });
  } else if (ballo === "laterale") {
    const dx = [0, 1, 2, 3, 2, 1, 0, -1, -2, -3, -2, -1][t % 12];
    Object.assign(o, { dx, salto: [0, 1, 1, 2, 1, 1][t % 6], sguardo: Math.sign(dx), occhi: "aperti" });
  }
  return o;
}

/** Disegna un fotogramma su un canvas 2D (scala intera, pixel netti). */
export function disegna(ctx, griglia, scala, x0 = 0, y0 = 0, pal = PALETTE) {
  griglia.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === ".") return;
    ctx.fillStyle = pal[ch];
    ctx.fillRect(x0 + x * scala, y0 + y * scala, scala, scala);
  }));
}

/** SVG statico di Caramella (per icone e design system). */
export function svg(opzioni = {}, scala = 8, sfondo = null, pal = PALETTE) {
  const g = fotogramma(opzioni);
  const W = g[0].length, H = g.length;
  let rect = sfondo ? `<rect width="${W * scala}" height="${H * scala}" fill="${sfondo}"/>` : "";
  g.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch !== ".") rect += `<rect x="${x * scala}" y="${y * scala}" width="${scala}" height="${scala}" fill="${pal[ch]}"/>`;
  }));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W * scala} ${H * scala}" shape-rendering="crispEdges">${rect}</svg>`;
}

/** Caramella animata dentro un <canvas>. stato: "ascolta" | "pausa" | "dorme" | "scarica". */
export function animata(canvas, scala = 4) {
  canvas.width = 32 * scala;
  canvas.height = 30 * scala;
  const ctx = canvas.getContext("2d");
  let stato = "pausa", t = 0, battito = 420, ultimo = 0, sguardo = 0, prossimoBlink = 30, prossimoSguardo = 50, pal = PALETTE;
  let ballo = "classico", idCanzone = null, strumento = null, sempre = false, look = null;
  function passo(ora) {
    // coperta dallo spazietto: non serve ridisegnare
    if (document.body.classList.contains("con-spazietto")) return setTimeout(() => requestAnimationFrame(passo), 500);
    if (ora - ultimo >= (stato === "ascolta" ? battito / 2 : 120)) {
      ultimo = ora;
      t++;
      let o = {};
      if (stato === "ascolta") {
        // rock: suona sempre; gli altri generi alternano strumento e ballo ogni 24 battiti (circa 10 secondi)
        const suona = strumento && (sempre || Math.floor(t / 24) % 2 === 0);
        o = passoDiBallo(suona ? "suona" : ballo, t, strumento);
      } else if (stato === "dorme") {
        o.occhi = "dorme";
        o.zzz = Math.floor(t / 4);
      } else {
        if (--prossimoBlink <= 0) { o.occhi = "chiusi"; if (prossimoBlink < -1) prossimoBlink = 25 + Math.floor(Math.random() * 25); }
        if (--prossimoSguardo <= 0) { sguardo = [0, 1, -1, 0][Math.floor(Math.random() * 4)]; prossimoSguardo = 30 + Math.floor(Math.random() * 40); }
        o.sguardo = sguardo;
        // fluttua piano; mentre scarica un po' più svelta
        const lento = stato === "scarica" ? 2 : 4;
        o.salto = [0, 1, 2, 2, 1, 0][Math.floor(t / lento) % 6];
        o.passo = Math.floor(t / (lento + 1)) % 2;
      }
      o.look = look;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      disegna(ctx, fotogramma(o), scala, 0, 0, pal);
    }
    requestAnimationFrame(passo);
  }
  requestAnimationFrame(passo);
  return {
    stato(nuovo) { stato = nuovo; },
    colore(base) { pal = paletteDa(base); },
    /** La canzone in corso: { id, genere }. Sceglie il ballo; con il rock suona la chitarra. */
    canzone(c) {
      if (!c) return;
      idCanzone = c.id;
      strumento = STRUMENTO_DI[c.genere] || null;
      sempre = c.genere === "rock";
      ballo = sceltaBallo(c.id);
      // a tempo con la canzone: un battito = 60000/BPM millisecondi (portato tra 70 e 160 BPM)
      let b = +c.bpm || 0;
      if (b > 0) { while (b > 160) b /= 2; while (b < 70) b *= 2; battito = 60000 / b; } else battito = 420;
    },
    /** Accessorio indossato (chiave di ACCESSORI) o null. */
    look(nome) { look = ACCESSORI[nome] ? nome : null; },
    get ballo() { return ballo; },
    get attuale() { return stato; },
  };
}
