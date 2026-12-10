// Vérification de la géométrie sans navigateur : node maquette-designer/tests/test-geometrie.js
// Pour chaque cas : triangulation, surface (dessus = plaque - ouvertures), maillage fermé (chaque arête partagée par 2 triangles, sens cohérent), volume.
const fs = require('fs'), path = require('path');
require(path.join(__dirname, '..', 'geometrie.js'));
const G = globalThis.VBGeo;
let seed = 7; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
function check(name, st) {
  const pb = G.checkPlate(st);
  if (pb.length) return console.log('REFUS', name, '·', pb[0].msg), 'refus';
  const tris = G.plateTriangles(st), t = st.chassis.t;
  const top = tris.filter(T => T.every(p => p[2] === t)).reduce((s, [a, b, c]) => s + ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2, 0);
  const want = G.plateArea(st);
  const key = p => p.map(v => v.toFixed(5)).join(',');
  const edges = new Map();
  tris.forEach(T => { for (let i = 0; i < 3; i++) { const k = key(T[i]) + '>' + key(T[(i + 1) % 3]); edges.set(k, (edges.get(k) || 0) + 1); } });
  let bad = 0; for (const [k, n] of edges) { const [a, b] = k.split('>'); if (n !== 1 || edges.get(b + '>' + a) !== 1) bad++; }
  let vol = 0; tris.forEach(([a, b, c]) => { vol += (a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6; });
  const ok = Math.abs(top - want) < 1e-6 * Math.max(1, want) && bad === 0 && Math.abs(vol - want * t) < 1e-4 * want * t;
  console.log(ok ? 'OK   ' : 'ÉCHEC', name, '· triangles', tris.length, '· surface', top.toFixed(2), '/', want.toFixed(2), '· arêtes non appariées', bad, '· volume', vol.toFixed(1));
  return ok ? 'ok' : 'echec';
}
const res = [];
res.push(check('rectangle seul', { chassis: { shape: 'rect', L: 150, W: 100, t: 3 }, holes: [], slots: [] }));
res.push(check('rectangle arrondi + 4 perçages + Arduino', { chassis: { shape: 'rrect', L: 160, W: 120, r: 12, t: 3 }, holes: [{ id: 1, x: 10, y: 10, d: 3.2 }, { id: 2, x: 150, y: 10, d: 3.2 }, { id: 3, x: 10, y: 110, d: 3.2 }, { id: 4, x: 150, y: 110, d: 3.2 }], slots: [], fixHoles: [{ id: 'f1', x: 83.97, y: 83.8, d: 3.2 }, { id: 'f2', x: 85.24, y: 35.5, d: 3.2 }, { id: 'f3', x: 136.04, y: 78.7, d: 3.2 }, { id: 'f4', x: 136.04, y: 50.8, d: 3.2 }] }));
res.push(check('disque + 2 fentes de roues', { chassis: { shape: 'circle', L: 150, t: 4 }, holes: [{ id: 1, x: 75, y: 75, d: 10 }], slots: [{ id: 's1', x: 40.5, y: 14, w: 69, h: 28 }, { id: 's2', x: 40.5, y: 108, w: 69, h: 28 }] }));
res.push(check('trous alignés sur la même ligne', { chassis: { shape: 'rect', L: 200, W: 60, t: 3 }, holes: [20, 50, 80, 110, 140, 170].map((x, i) => ({ id: i, x, y: 30, d: 6 })), slots: [] }));
res.push(check('perçage hors du châssis (doit être refusé)', { chassis: { shape: 'rect', L: 100, W: 60, t: 3 }, holes: [{ id: 1, x: 99, y: 30, d: 4 }], slots: [] }));
for (let k = 0; k < 40; k++) {
  const L = 100 + rnd() * 100, W = 60 + rnd() * 80, holes = [], slots = [];
  for (let i = 0; i < 12; i++) holes.push({ id: 'h' + i, x: 5 + rnd() * (L - 10), y: 5 + rnd() * (W - 10), d: 2 + rnd() * 8 });
  for (let i = 0; i < 3; i++) slots.push({ id: 's' + i, x: 5 + rnd() * (L - 40), y: 5 + rnd() * (W - 20), w: 10 + rnd() * 25, h: 5 + rnd() * 10 });
  const st = { chassis: { shape: ['rect', 'rrect', 'circle'][k % 3], L, W, r: 3 + rnd() * 15, t: 2 + rnd() * 3 }, holes, slots };
  // on garde les ouvertures valides une à une, pour tester des plaques très percées
  const keepH = [], keepS = [];
  holes.forEach(h => { const t = { ...st, holes: keepH.concat([h]), slots: keepS }; if (!G.checkPlate(t).length) keepH.push(h); });
  slots.forEach(s => { const t = { ...st, holes: keepH, slots: keepS.concat([s]) }; if (!G.checkPlate(t).length) keepS.push(s); });
  res.push(check('aléatoire ' + (k + 1) + ' (' + st.chassis.shape + ', ' + keepH.length + ' perçages, ' + keepS.length + ' découpes)', { ...st, holes: keepH, slots: keepS }));
}
const n = res.filter(r => r !== 'echec').length;
console.log(n + '/' + res.length + ' cas conformes (dont ' + res.filter(r => r === 'refus').length + ' refusé(s) à juste titre)');
fs.writeFileSync('/tmp/chassis-test.stl', Buffer.from(G.stlBinary(G.plateTriangles({ chassis: { shape: 'rrect', L: 160, W: 120, r: 12, t: 3 }, holes: [{ id: 1, x: 20, y: 20, d: 3.2 }], slots: [{ id: 2, x: 60, y: 40, w: 30, h: 10 }] }))));
