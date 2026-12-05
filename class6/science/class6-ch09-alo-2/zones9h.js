/* Chapter 9, video 2, scene 8 (নিজে করো: a periscope from a box). Same hooks. Units: metres.

   PS  x 12100  a table. A shoe box (30 × 10 × 9 cm) stands on end as the periscope: a window near the top of its +x face,
                one near the bottom of its -x face. Inside, two pocket mirrors (8 × 6 cm) at 45° to the walls, parallel:
                light coming in at the top along -x meets the top mirror (normal (1, -1)/√2) and goes down; the bottom mirror
                (normal (-1, 1)/√2) turns it to -x and out of the bottom window, into your eye (r = d - 2 (d.n) n).
                The box's near face (towards the camera) can be made see-through to show the inside.
                For 8ক the parts lie on the table: the box, two mirrors, a roll of tape, scissors (closed; tools are shown
                without a hand). For 8গ a stack of books hides a mango from your eye; the top window looks over the books. */
const PS = { X: 12100, TOP: 0.76, BX: 0.0, W: 0.10, D: 0.09, H: 0.30, WIN: 0.065, BOOKS: { x: 0.2, h: 0.24 }, MANGO: [0.62, 0, 0] };
PS.yTop = PS.TOP + PS.H - 0.055; PS.yBot = PS.TOP + 0.055;   // the centres of the two windows (and of the mirrors)
PS.MANGO[1] = PS.yTop;
let V9H = null;
const _b9h = buildV3, _f9h = frameV3;
buildV3 = function (k) {
  _b9h(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const rnd = (() => { let a = 83; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  const G = new THREE.Group(); G.position.set(PS.X, 0, 0); scene.add(G); G.visible = false;
  const tt = canvasTex(1024, 512, c => { c.fillStyle = '#9a6a3c'; c.fillRect(0, 0, 1024, 512); for (let i = 0; i < 120; i++) { c.strokeStyle = `rgba(${rnd() < 0.5 ? '60,34,14' : '200,150,100'},${0.06 + rnd() * 0.15})`; c.lineWidth = 0.8 + rnd() * 2; const y = rnd() * 512; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(340, y + 8 * (rnd() - 0.5), 680, y + 8 * (rnd() - 0.5), 1024, y); c.stroke(); } });
  box(1.6, 0.035, 0.7, new THREE.MeshStandardMaterial({ map: tt, roughness: 0.6 }), 0.2, PS.TOP - 0.0175, 0, G);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => box(0.05, PS.TOP - 0.035, 0.05, mat('#6e4526'), 0.2 + a * 0.75, (PS.TOP - 0.035) / 2, b * 0.3, G));
  box(5, 0.02, 4, mat('#7a6a58'), 0, -0.01, 0, G); box(5, 2.6, 0.05, mat('#e2d8c6', { roughness: 0.95 }), 0, 1.3, -1.2, G);
  const card = canvasTex(512, 512, c => { c.fillStyle = '#c99a5e'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '140,100,55' : '220,180,125'},${0.08 + rnd() * 0.1})`; c.fillRect(0, rnd() * 512, 512, 1 + rnd() * 2); } c.fillStyle = 'rgba(60,40,20,.55)'; c.font = '700 54px Arial'; c.fillText('SHOES', 150, 280); });
  const cm = new THREE.MeshStandardMaterial({ map: card, roughness: 0.9, side: THREE.DoubleSide });
  const seeM = new THREE.MeshStandardMaterial({ map: card, roughness: 0.9, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
  /* the periscope: four walls with two windows, a top and a bottom (planes, so the windows can be real holes) */
  const P = new THREE.Group(); P.position.set(PS.BX, PS.TOP, 0); G.add(P);
  const W = PS.W, D = PS.D, H = PS.H, w = PS.WIN;
  const wallWithHole = (len, hgt, holeY, holeH) => { const s = new THREE.Shape(); s.moveTo(-len / 2, 0); s.lineTo(len / 2, 0); s.lineTo(len / 2, hgt); s.lineTo(-len / 2, hgt); s.lineTo(-len / 2, 0);
    const hp = new THREE.Path(); hp.moveTo(-w / 2, holeY - holeH / 2); hp.lineTo(w / 2, holeY - holeH / 2); hp.lineTo(w / 2, holeY + holeH / 2); hp.lineTo(-w / 2, holeY + holeH / 2); hp.lineTo(-w / 2, holeY - holeH / 2); s.holes.push(hp); return new THREE.ShapeGeometry(s); };
  const right = new THREE.Mesh(wallWithHole(D, H, H - 0.055, w), cm); right.rotation.y = Math.PI / 2; right.position.x = W / 2; P.add(right);       // +x face: the top window
  const left = new THREE.Mesh(wallWithHole(D, H, 0.055, w), cm); left.rotation.y = -Math.PI / 2; left.position.x = -W / 2; P.add(left);          // -x face: the bottom window
  const back = new THREE.Mesh(new THREE.PlaneGeometry(W, H), cm); back.position.set(0, H / 2, -D / 2); P.add(back);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(W, H), cm); front.position.set(0, H / 2, D / 2); P.add(front);
  const lid = new THREE.Mesh(new THREE.PlaneGeometry(W, D), cm); lid.rotation.x = -Math.PI / 2; lid.position.y = H; P.add(lid);
  /* the two mirrors at 45°, parallel ("/" seen from the front) */
  const mirM = new THREE.MeshStandardMaterial({ color: '#e3ecf0', metalness: 0.8, roughness: 0.05, emissive: '#8a9ea8', emissiveIntensity: 0.6, side: THREE.DoubleSide });
  const mk = y => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.082, 0.06 * Math.SQRT2 * 0.98), mirM); m.position.set(0, y, 0); m.rotation.order = 'ZYX'; m.rotation.set(0, Math.PI / 2, -Math.PI / 4);   /* upright across the depth, then tilted: normal (1, -1, 0)/√2, the diagonal "/" */ const g2 = new THREE.Group(); g2.add(m); P.add(g2); return m; };
  const mTop = mk(H - 0.055), mBot = mk(0.055);
  /* 8ক: the loose parts on the table: two pocket mirrors, a roll of tape, scissors (closed) */
  const loose = new THREE.Group(); G.add(loose);
  [[0.3, 0.12], [0.42, 0.14]].forEach(([x, z]) => { box(0.09, 0.006, 0.07, mat('#5b3f2a'), x, PS.TOP + 0.003, z, loose); const g2 = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.06), mirM); g2.rotation.x = -Math.PI / 2; g2.position.set(x, PS.TOP + 0.0065, z); loose.add(g2); });
  const tape = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.012, 12, 32), mat('#e9e1c8', { roughness: 0.3 })); tape.rotation.x = Math.PI / 2; tape.position.set(0.58, PS.TOP + 0.012, 0.05); loose.add(tape);
  { const sc = new THREE.Group(); sc.position.set(0.25, PS.TOP + 0.004, -0.12); sc.rotation.y = 0.4; loose.add(sc);
    box(0.11, 0.004, 0.012, mat('#c9ced2', { metalness: 0.85, roughness: 0.25 }), 0.055, 0, 0, sc);
    [-1, 1].forEach(s => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.005, 8, 24), mat('#d6402e')); r.rotation.x = Math.PI / 2; r.position.set(-0.025, 0, s * 0.017); sc.add(r); }); }
  const lying = new THREE.Group(); G.add(lying); box(0.3, 0.1, 0.18, cm, -0.1, PS.TOP + 0.05, 0.05, lying);   // the shoe box as it comes, lying flat
  /* 8গ: a stack of books and a mango on a box beyond them */
  const books = new THREE.Group(); G.add(books);
  ['#2e6f9e', '#b03a2e', '#3d8b5c', '#d9a43c', '#6a4c93', '#2e6f9e'].forEach((c, i) => box(0.2 - (i % 2) * 0.02, 0.04, 0.26, mat(c, { roughness: 0.7 }), PS.BOOKS.x, PS.TOP + 0.02 + i * 0.04, 0, books));
  box(0.14, PS.yTop - PS.TOP - 0.05, 0.14, mat('#8a6a48'), PS.MANGO[0], PS.TOP + (PS.yTop - PS.TOP - 0.05) / 2, 0, books);
  const mangoT = canvasTex(256, 256, (c, w2, h2) => { const g = c.createLinearGradient(0, 0, w2, 0); g.addColorStop(0, '#6aa83a'); g.addColorStop(0.45, '#d9c23a'); g.addColorStop(0.8, '#f0a030'); g.addColorStop(1, '#d4502a'); c.fillStyle = g; c.fillRect(0, 0, w2, h2); });
  const mg = new THREE.SphereGeometry(1, 32, 24), mp = mg.attributes.position;
  for (let i = 0; i < mp.count; i++) { const y = mp.getY(i), x = mp.getX(i); mp.setX(i, x * (1 + 0.15 * y)); if (y < -0.6 && x > 0) mp.setX(i, mp.getX(i) + 0.25 * (-0.6 - y)); }   /* fuller at the shoulder, a small beak near the tip */
  mg.computeVertexNormals();
  const mango = new THREE.Mesh(mg, new THREE.MeshStandardMaterial({ map: mangoT, roughness: 0.45 })); mango.scale.set(0.042, 0.06, 0.04); mango.position.set(PS.MANGO[0], PS.yTop + 0.005, 0); mango.rotation.z = -0.3; books.add(mango);
  cyl(0.003, 0.003, 0.02, mat('#5b3a1a'), PS.MANGO[0] - 0.012, PS.yTop + 0.065, 0, books, 6);
  const L = new THREE.PointLight('#fff1dc', 0.6, 4, 1.5); L.position.set(0.2, 1.8, 1.2); G.add(L);
  V9H = { G, P, front, seeM, cm, mTop, mBot, loose, lying, books };
};
/* o.ps = {mode: 'parts' | 'build' | 'use', see (0..1: the near face see-through), mirrors 0..1} */
frameV3 = function (o) {
  _f9h(o);
  const Q = V9H, p = o.ps; Q.G.visible = !!p;
  if (!p) return;
  Q.P.visible = p.mode !== 'parts'; Q.lying.visible = Q.loose.visible = p.mode === 'parts'; Q.books.visible = p.mode === 'use';
  const see = cl(p.see || 0); Q.front.material = see > 0 ? Q.seeM : Q.cm; Q.seeM.opacity = 1 - 0.78 * see;
  const mm = p.mirrors === undefined ? 1 : cl(p.mirrors); Q.mTop.visible = Q.mBot.visible = mm > 0; Q.mTop.parent.scale.setScalar(Math.max(0.001, mm)); Q.mBot.parent.scale.setScalar(Math.max(0.001, mm));
};
/* the light path through the periscope, from the object (or the top window) to your eye */
function psPath(from) {
  const x0 = PS.X + PS.BX, A = from || [x0 + 0.35, PS.yTop, 0];
  return [A, [x0, PS.yTop, 0], [x0, PS.yBot, 0], [x0 - 0.3, PS.yBot, 0]];
}
const C9H = {
  table: () => ({ pos: [PS.X + 0.25, PS.TOP + 0.42, 0.95], look: [PS.X + 0.22, PS.TOP + 0.05, 0], fov: 40 }),
  use: () => ({ pos: [PS.X + 0.2, PS.TOP + 0.26, 1.4], look: [PS.X + 0.2, PS.TOP + 0.17, 0], fov: 40 }),   // the eye, the periscope, the books and the mango all in view
  side: () => ({ pos: [PS.X + 0.12, PS.TOP + 0.2, 0.95], look: [PS.X + 0.12, PS.TOP + 0.16, 0], fov: 34 }),
};
