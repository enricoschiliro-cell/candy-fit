// Icone PNG da Caramella: node icone.mjs
import { fotogramma } from "./docs/js/caramella.js";
import { deflateSync, crc32 } from "node:zlib";
import { writeFileSync } from "node:fs";
const look = { pezzi: [[["..qqqqqqqqqqqq...", ".qqqqqqqqqqqqqqqq", "...............qq", "................q"], 4, 6]] };
const g = fotogramma({ cuffie: false, look }), C = { ".": [255, 241, 208], o: [227, 38, 59], d: [26, 20, 35], q: [255, 196, 0] };
const N = 24; // ritaglio 24x24 attorno al corpo
const pezzo = (t, d) => { const b = Buffer.concat([Buffer.from(t), d]), l = Buffer.alloc(4), c = Buffer.alloc(4); l.writeUInt32BE(d.length); c.writeUInt32BE(crc32(b)); return Buffer.concat([l, b, c]); };
for (const lato of [180, 540]) {
  const righe = [];
  for (let y = 0; y < lato; y++) { righe.push(0); for (let x = 0; x < lato; x++) righe.push(...C[g[Math.floor((y * N) / lato) + 4][Math.floor((x * N) / lato) + 4]]); }
  const h = Buffer.alloc(13); h.writeUInt32BE(lato, 0); h.writeUInt32BE(lato, 4); h[8] = 8; h[9] = 2;
  writeFileSync(`docs/icona-${lato}.png`, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), pezzo("IHDR", h), pezzo("IDAT", deflateSync(Buffer.from(righe))), pezzo("IEND", Buffer.alloc(0))]));
}
