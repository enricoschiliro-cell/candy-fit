// Controlli della logica: node test.mjs
import assert from "node:assert/strict";
import * as D from "./docs/js/dati.js";
import { POSE } from "./docs/js/omino.js";

for (const t of ["A", "B"]) { assert.equal(D.minuti(t, false, 2), 20); assert.equal(D.minuti(t, false, 3), 25); assert.equal(D.minuti(t, true), 9); }
for (const t of ["A", "B"]) for (const p of D.sequenza(t, false, 2)) assert.ok(D.ESERCIZI[p.es] && POSE[p.es], p.es);

assert.equal(D.lunedi("2026-12-27"), "2026-12-21"); // domenica
assert.equal(D.lunedi("2027-01-01"), "2026-12-28"); // a cavallo dell'anno
assert.equal(D.piu("2027-03-27", 2), "2027-03-29"); // cambio dell'ora
const con = (...g) => ({ ...D.vuoto(), sedute: g.map((giorno, i) => ({ ts: i, giorno, tipo: i % 2 ? "B" : "A", fatica: "giusta" })) });

assert.equal(D.giorniFatti(con("2026-12-21", "2026-12-21", "2026-12-23"), "2026-12-24"), 2); // stesso giorno vale uno
const due = con("2026-12-21", "2026-12-23", "2026-12-25", "2026-12-28", "2026-12-30", "2027-01-01");
assert.equal(D.riuscite(due), 2); assert.equal(D.accessori(due), 1);
assert.equal(D.prossimoTipo(due), "A"); assert.equal(D.prossimoTipo(D.vuoto()), "A");
assert.equal(D.daAllungare(due, "2027-01-01"), true);
assert.equal(D.daAllungare(due, "2027-01-05"), true); // la settimana dopo vale ancora
assert.equal(D.daAllungare(due, "2027-01-12"), false); // una settimana saltata
assert.equal(D.daAllungare({ ...due, giri: 3, giriDa: "2027-01-01" }, "2027-01-02"), false);
assert.equal(D.daAllungare({ ...due, rimandata: "2026-12-28" }, "2027-01-02"), false);
assert.equal(D.daAllungare({ ...due, sedute: due.sedute.map((s) => ({ ...s, fatica: "dura" })) }, "2027-01-01"), false);
assert.equal(D.copiaVecchia(due, "2027-01-20"), false); assert.equal(D.copiaVecchia(due, "2027-01-21"), true);

assert.equal(D.unisci(D.vuoto(), JSON.parse(JSON.stringify(due))).sedute.length, 6);
assert.equal(D.unisci(due, D.vuoto()).sedute.length, 6); // una copia vuota non cancella niente
for (const x of [null, {}, { v: 1, sedute: [{}] }, { v: 1, sedute: [{ ts: 1, giorno: "2026-02-31", tipo: "A" }] }]) assert.throws(() => D.unisci(due, x));
console.log("tutto a posto");
