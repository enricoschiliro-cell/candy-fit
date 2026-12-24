// Omino in pixel: ogni posa è un elenco di giunture, i movimenti sono il passaggio da una posa all'altra.
// Ordine: testa, spalle, bacino, ginocchio e piede vicini, ginocchio e piede lontani, gomito e mano vicini, gomito e mano lontani.
export const LARGO = 48, ALTO = 36;
const p = (s) => s.split(" ").map((c) => c.split(",").map(Number));
const scambia = (q) => [q[0], q[1], q[2], q[5], q[6], q[3], q[4], q[9], q[10], q[7], q[8]];
const alterna = (s) => [p(s), scambia(p(s))];
const PIEDI = "22,26 22,33 22,26 22,33";

export const POSE = {
  marcia: { pose: alterna("23,5 22,10 22,19 28,20 27,27 22,26 22,33 18,14 20,18 26,14 29,10") },
  talloni: { pose: alterna("22,5 22,10 22,19 26,25 30,32 23,26 21,33 26,12 32,11 20,15 24,13") },
  ginocchia: { pose: alterna("23,5 22,10 22,19 29,17 28,24 22,26 22,33 18,14 17,19 25,14 29,15") },
  spalle: { fronte: true, pose: [p("24,5 24,11 24,19 24,26 24,33 24,26 24,33 25,16 25,21 23,16 23,21"), p("24,5 24,8 24,19 24,26 24,33 24,26 24,33 27,14 27,19 21,14 21,19")] },
  piegamenti: { pose: [p(`23,5 22,10 22,19 ${PIEDI} 27,11 32,11 27,11 32,11`), p("24,8 23,13 20,22 25,27 22,33 25,27 22,33 28,14 33,14 28,14 33,14")] },
  sedia: { sedia: [9], pose: [p("21,9 19,14 17,24 24,25 24,33 24,25 24,33 22,18 24,22 22,18 24,22"), p("25,5 24,10 23,19 24,26 24,33 24,26 24,33 23,15 24,20 23,15 24,20")] },
  muro: { muro: 40, pose: [p("33,6 31,11 28,20 26,26 24,33 26,26 24,33 35,12 39,11 35,12 39,11"), p("37,8 34,13 30,21 27,27 24,33 27,27 24,33 33,18 39,13 33,18 39,13")] },
  ponte: { pose: [p("7,31 12,32 22,32 29,25 30,33 29,25 30,33 17,33 21,33 17,33 21,33"), p("7,31 12,32 21,27 29,24 30,33 29,24 30,33 17,33 21,33 17,33 21,33")] },
  quadrupedia: { piede: [-2, 0], pose: (() => {
    const giu = "34,20 30,22 18,22 18,33 11,33 18,33 11,33 30,27 30,33 30,27 30,33";
    return [giu, "34,20 30,22 18,22 18,33 11,33 18,33 11,33 35,21 41,20 30,27 30,33", giu, "34,20 30,22 18,22 11,22 4,21 18,33 11,33 30,27 30,33 30,27 30,33"].map(p);
  })() },
  punte: { sedia: [32], pose: [p(`23,5 22,10 22,19 ${PIEDI} 27,14 32,17 21,15 22,20`), p("23,3 22,8 22,17 22,24 22,31 22,24 22,31 27,13 32,17 21,13 22,18")] },
  squat: { sedia: [32], pose: [p(`23,5 22,10 22,19 ${PIEDI} 27,14 32,17 27,14 32,17`), p("25,10 23,15 18,24 25,27 22,33 25,27 22,33 27,18 32,17 27,18 32,17")] },
  laterale: { fronte: true, sedia: [9], pose: [p("24,5 24,10 24,19 24,26 24,33 24,26 24,33 27,15 26,19 18,14 10,17"), p("24,5 24,10 24,19 30,25 36,29 24,26 24,33 27,15 26,19 18,14 10,17")] },
  plank: { piede: [-2, 0], pose: [p("36,24 32,26 20,29 12,33 6,32 12,33 6,32 32,33 37,33 32,33 37,33")] },
  glutei: { pose: [p("7,31 12,32 22,32 28,24 23,24 23,23 30,24 17,28 22,27 17,28 22,27"), p("7,31 12,32 22,32 26,23 21,23 21,22 28,22 16,28 20,26 16,28 20,26")] },
  dietro: { pose: [p("7,31 12,32 22,32 24,24 26,16 29,26 30,33 17,28 23,23 17,28 23,23"), p("7,31 12,32 22,32 21,24 20,16 29,26 30,33 16,28 20,23 16,28 20,23")] },
  davanti: { pose: [p("8,29 13,31 24,31 32,31 30,26 32,33 40,33 19,28 28,26 9,33 7,32"), p("8,29 13,31 24,31 32,31 26,27 32,33 40,33 18,28 25,27 9,33 7,32")] },
  polpacci: { muro: 40, pose: [p("31,7 28,12 24,20 19,26 14,33 31,26 30,33 34,14 39,13 34,14 39,13")] },
};

const VICINO = "#1A1423", LONTANO = "#A98A6B", MAGLIA = "#2B59FF", PELLE = "#1A1423", FASCIA = "#FFC400", COSE = "#C98F78";

/** Disegna l'esercizio al tempo t (secondi). specchia: lato opposto. */
export function disegnaOmino(ctx, nome, t, scala, specchia = false) {
  const e = POSE[nome], n = e.pose.length;
  const fase = (t / 2) % n, i = Math.floor(fase), f = fase - i; // due secondi per movimento, come chiede la fonte
  const k = f < 0.2 ? 0 : f > 0.8 ? 1 : (f - 0.2) / 0.6;
  const q = e.pose[i].map(([x, y], j) => { const [a, b] = e.pose[(i + 1) % n][j]; return [x + (a - x) * k, y + (b - y) * k]; });
  const px = (x, y, l, a, c) => { ctx.fillStyle = c; ctx.fillRect((specchia ? LARGO - x - l : x) * scala, y * scala, l * scala, a * scala); };
  const linea = ([x0, y0], [x1, y1], c, s = 2) => {
    const passi = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let j = 0; j <= passi; j++) px(Math.round(x0 + ((x1 - x0) * j) / passi), Math.round(y0 + ((y1 - y0) * j) / passi), s, s, c);
  };
  ctx.clearRect(0, 0, LARGO * scala, ALTO * scala);
  if (e.muro) px(e.muro + 1, 0, 3, ALTO, COSE);
  if (e.sedia) { // x dello schienale
    const [x] = e.sedia;
    px(x, 17, 2, 18, COSE); px(x, 26, 11, 2, COSE); px(x + 9, 26, 2, 9, COSE);
  }
  const [testa, sp, ba, g1, p1, g2, p2, b1, m1, b2, m2] = q;
  const sposta = ([x, y], d) => [x + d, y], w = e.fronte ? 3 : 0;
  const [dx, dy] = e.piede || [3, 0];
  const gamba = (g, pi, c, d) => {
    linea(sposta(ba, d), sposta(g, d), c); linea(sposta(g, d), sposta(pi, d), c);
    const terra = pi[1] < 33 && pi[1] >= 30 && !e.piede && nome === "punte" ? 33 : pi[1] + dy; // sulle punte il piede scende fino a terra
    if (!e.fronte) linea(sposta(pi, d), [pi[0] + d + dx, terra], c);
  };
  const braccio = (g, m, c, d) => { linea(sposta(sp, d), sposta(g, d), c); linea(sposta(g, d), sposta(m, d), c); };
  gamba(g2, p2, e.fronte ? VICINO : LONTANO, -w); braccio(b2, m2, e.fronte ? VICINO : LONTANO, nome === "laterale" ? 0 : -w);
  linea(sposta(sp, e.fronte ? -1 : 0), sposta(ba, e.fronte ? -1 : 0), MAGLIA, 4);
  gamba(g1, p1, VICINO, w); braccio(b1, m1, VICINO, w);
  const [tx, ty] = testa.map(Math.round);
  px(tx - 2, ty - 3, 6, 6, PELLE); px(tx - 2, ty - 2, 6, 1, FASCIA);
}
