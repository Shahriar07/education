/* Chapter 1 video 3: new places and things, through the same hooks as zones1.js and zones1b.js. Metres.
   K5 (x 8700): a study room in a city flat, 3.6 m x 3.0 m floor, with the study table (1.2 m x 0.6 m), maths books
   (0.30 m x 0.20 m), a 1 m square marked on the floor, a 1 m cube, and "ghost" tables that fill the floor (part ২ঘ).
   K6 (x 8800): a school science bench: measuring cylinders (100 ml and 250 ml), tall jars, two glasses, a brick, a brick
   piece on a thread, a stone, a bolt, a geometry box and a science book, a 1 cm cube and a 1 litre bottle.
   K7 (x 8900): a city roof with a 1000 litre water tank. The village yard (ROAD.VIL) gets a stack of bricks and a stone. */
const K5 = { X: 8700, W: 3.6, D: 3.0, H: 2.8, TW: 1.2, TD: 0.6, TY: 0.75, BW: 0.30, BD: 0.20, BT: 0.016 };
/* the table stands with its back to the far wall, in the middle; the floor runs x -1.8..1.8, z -1.5..1.5 (local) */
K5.TX = 0; K5.TZ = -1.5 + K5.TD / 2 + 0.02;
const K6 = { X: 8800, TY: 0.86, Z: -0.35 };
/* bench things. Brick: Bangladesh common brick about 24 x 11.5 x 7 cm (1932 cm^3). Piece: 4 x 2.5 x 2 cm (20 cm^3) */
const BRICK = { L: 0.24, W: 0.115, H: 0.07 }, PIECE = { L: 0.025, W: 0.02, H: 0.04 };
/* measuring cylinders: inner radius RI; 1 ml stands 1e-6 / (pi RI^2) m. 100 ml: RI 1.8 cm (9.82 cm for 100 ml), so the 2.5 x 2 cm
   piece (diagonal 3.2 cm) goes in; 250 ml: RI 2.0 cm (19.9 cm for 250 ml). The zero mark is the top of the glass bottom, Y0 above the bench */
const MC = { 100: { RI: 0.018, TOP: 125, STEP: 10, MINOR: 2 }, 250: { RI: 0.020, TOP: 260, STEP: 50, MINOR: 5 }, WALL: 0.0016, Y0: 0.016 };
const mlH = (cap, ml) => ml * 1e-6 / (Math.PI * MC[cap].RI * MC[cap].RI);
/* two glasses, each 200 ml: wide (inner diameter 7.5 cm, water 4.53 cm) and narrow (5 cm, water 10.19 cm); h = V / (pi r^2) */
const GLS = { wide: { R: 0.0375, H: 0.09 }, narrow: { R: 0.025, H: 0.135 }, B: 0.006 };
const K7 = { X: 8900 };
const YARD = { BX: ROAD.VIL.X + 3.0, BZ: 2.6, SX: ROAD.VIL.X + 4.3, SZ: 2.9 };

let V3C = null, _scene3 = null; const scene3 = () => _scene3;
const _b1c = buildV3, _f1c = frameV3;
buildV3 = function (k) {
  _b1c(k);
  const { scene, box, cyl, mat, canvasTex } = k; _scene3 = scene;
  const glassM = () => new THREE.MeshStandardMaterial({ color: '#eef8fb', transparent: true, opacity: 0.22, roughness: 0.04, metalness: 0.1, side: THREE.DoubleSide, depthWrite: false });
  const waterM = () => new THREE.MeshStandardMaterial({ color: '#7fc4e8', transparent: true, opacity: 0.5, roughness: 0.1, depthWrite: false });
  const bnum = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  /* brick: red-orange with a little grain, its long faces a shade darker */
  const brickT = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#b5532f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${120 + Math.random() * 60},${40 + Math.random() * 30},${20 + Math.random() * 20},.35)`; g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 4, 2 + Math.random() * 3); } });
  const brickM = new THREE.MeshStandardMaterial({ map: brickT, roughness: 0.95 });
  const mkBrick = (parent, L = BRICK.L, W = BRICK.W, H = BRICK.H) => { const b = new THREE.Mesh(new THREE.BoxGeometry(L, H, W), brickM); b.castShadow = b.receiveShadow = true; parent.add(b); return b; };
  /* an uneven stone: a sphere pushed in and out, then scaled to the volume asked (cm^3) */
  function mkStone(parent, cc, seed, col = '#8d8577') {
    const g = new THREE.IcosahedronGeometry(1, 5), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const f = 1 + 0.18 * Math.sin(3.1 * x + seed) * Math.cos(2.3 * y + 2 * seed) + 0.12 * Math.sin(4.7 * z + seed * 3); p.setXYZ(i, x * f * 1.15, y * f * 0.8, z * f); }
    g.computeVertexNormals();
    /* volume of the mesh (signed tetrahedra), then scale so it holds cc cm^3 */
    let v = 0; const ix = g.index; const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
    const n = ix ? ix.count : p.count; for (let i = 0; i < n; i += 3) { const a = ix ? ix.getX(i) : i, b = ix ? ix.getX(i + 1) : i + 1, c = ix ? ix.getX(i + 2) : i + 2; A.fromBufferAttribute(p, a); B.fromBufferAttribute(p, b); C.fromBufferAttribute(p, c); v += A.dot(B.clone().cross(C)) / 6; }
    const s = Math.cbrt(cc * 1e-6 / Math.abs(v)), m = new THREE.Mesh(g, mat(col, { roughness: 0.95 })); m.scale.setScalar(s); m.castShadow = m.receiveShadow = true; parent.add(m);
    m.userData.halfH = 0.8 * 1.3 * s; return m;
  }

  /* ---------------- K5: the study room ---------------- */
  const R = new THREE.Group(); R.position.set(K5.X, 0, 0); scene.add(R);
  const tile = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e9e4da'; g.fillRect(0, 0, w, h); g.fillStyle = '#ddd5c6'; g.fillRect(4, 4, 120, 120); g.fillRect(132, 132, 120, 120); g.strokeStyle = '#b8ae9c'; g.lineWidth = 4; g.strokeRect(2, 2, 252, 252); g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke(); });
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(K5.W / 0.6, K5.D / 0.6);      // 30 cm tiles
  box(K5.W, 0.06, K5.D, new THREE.MeshStandardMaterial({ map: tile, roughness: 0.55 }), 0, -0.03, 0, R, false);
  const wa = mat('#d6e2ef'), wb = mat('#c9d8e8');
  box(K5.W + 0.24, K5.H, 0.12, wa, 0, K5.H / 2, -K5.D / 2 - 0.06, R); box(0.12, K5.H, K5.D, wb, -K5.W / 2 - 0.06, K5.H / 2, 0, R); box(0.12, K5.H, K5.D, wb, K5.W / 2 + 0.06, K5.H / 2, 0, R);
  box(K5.W, 0.08, 0.02, mat('#7a5a3a'), 0, 0.04, -K5.D / 2 + 0.01, R, false);
  /* window on the left wall, a wall clock on the back wall */
  const wf = mat('#f4f4f0'); box(0.06, 1.2, 1.3, wf, -K5.W / 2 + 0.01, 1.5, 0.2, R); const sk = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.05), new THREE.MeshBasicMaterial({ color: '#bfe2f5' })); sk.rotation.y = Math.PI / 2; sk.position.set(-K5.W / 2 + 0.045, 1.5, 0.2); R.add(sk);
  for (let z = -0.35; z <= 0.75; z += 0.11) cyl(0.006, 0.006, 1.05, mat('#3b3f44', { metalness: 0.5 }), -K5.W / 2 + 0.06, 1.5, z, R, 6);
  /* the study table: top 1.2 x 0.6 m at 0.75 m, a drawer, four legs */
  const top = new THREE.MeshStandardMaterial({ roughness: 0.5, map: canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#9b6a3e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { const y = Math.random() * h; g.strokeStyle = `rgba(90,52,22,${0.12 + Math.random() * 0.2})`; g.lineWidth = 1 + Math.random() * 3; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + 4 * Math.sin(x / 60 + i)); g.stroke(); } }) });
  const tbl = new THREE.Group(); tbl.position.set(K5.TX, 0, K5.TZ); R.add(tbl);
  box(K5.TW, 0.03, K5.TD, top, 0, K5.TY - 0.015, 0, tbl); const lg = mat('#6e4526');
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => box(0.045, K5.TY - 0.03, 0.045, lg, a * (K5.TW / 2 - 0.04), (K5.TY - 0.03) / 2, b * (K5.TD / 2 - 0.04), tbl));
  box(K5.TW - 0.08, 0.1, K5.TD - 0.08, lg, 0, K5.TY - 0.08, 0, tbl); box(0.4, 0.07, 0.01, mat('#8a5a30'), 0.25, K5.TY - 0.08, K5.TD / 2 - 0.035, tbl); cyl(0.008, 0.008, 0.02, mat('#c9a24a', { metalness: 0.8 }), 0.25, K5.TY - 0.08, K5.TD / 2 - 0.025, tbl, 8).rotation.x = Math.PI / 2;
  /* maths books, 30 x 20 cm, 1.6 cm thick: cover printed with the title (its canvas has the cover's own 3:2 proportions) */
  /* a real book is portrait (20 cm wide, 30 cm tall): the cover is drawn upright on a 400 x 600 page and turned a quarter turn onto the 30 x 20 cm face,
     so the book lies sideways on the table, its top towards the right (turned 180° from the first try at the user's request, 2026-12-04) (user's note, 2026-12-04: "gonit likha ta landscape na hoye portrait hobe") */
  const coverT = canvasTex(600, 400, (g, w, h) => { g.fillStyle = '#2c6e9e'; g.fillRect(0, 0, w, h); g.translate(w, 0); g.rotate(Math.PI / 2); const W = h, H = w;
    g.fillStyle = '#f4c542'; g.fillRect(0, 0, W, 80); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 92px "Hind Siliguri"'; g.fillText('গণিত', W / 2, 270);
    g.font = '600 50px "Hind Siliguri"'; g.fillText('ষষ্ঠ শ্রেণি', W / 2, 360); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(30, 120, W - 60, H - 160); });
  const pageM = mat('#f3efe4'), coverM = new THREE.MeshStandardMaterial({ map: coverT, roughness: 0.6 }), backM = mat('#2c6e9e');
  const books = []; for (let i = 0; i < 12; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(K5.BW - 0.004, K5.BT, K5.BD - 0.004), [backM, pageM, coverM, backM, pageM, pageM]); b.castShadow = b.receiveShadow = true; b.visible = false; R.add(b); books.push(b); }
  /* ghost tables: the table's footprint, as pale see-through boxes, 3 across the back wall x 5 down the room */
  const ghM = new THREE.MeshStandardMaterial({ color: '#FFC83D', transparent: true, opacity: 0.32, depthWrite: false }), ghE = new THREE.LineBasicMaterial({ color: '#7a5400' });
  const ghosts = []; for (let i = 0; i < 15; i++) { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(K5.TW - 0.02, 0.02, K5.TD - 0.02), ghM); m.position.y = 0.012; g.add(m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(K5.TW - 0.02, 0.02, K5.TD - 0.02)), ghE); e.position.y = 0.012; g.add(e); g.visible = false; R.add(g); ghosts.push(g); }
  /* a 1 m square on the floor (yellow tape) and a 1 m cube (glassy, with dark edges) */
  const sq = new THREE.Group(); R.add(sq); const tapeM = new THREE.MeshBasicMaterial({ color: '#FFC83D' });
  [[0, -0.5, 1.03, 0.03], [0, 0.5, 1.03, 0.03], [-0.5, 0, 0.03, 1.03], [0.5, 0, 0.03, 1.03]].forEach(([x, z, w, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.004, d), tapeM); m.position.set(x, 0.003, z); sq.add(m); });
  const sqFill = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#FFB070', transparent: true, opacity: 0.45, depthWrite: false })); sqFill.rotation.x = -Math.PI / 2; sqFill.position.y = 0.004; sq.add(sqFill);
  const cube = new THREE.Group(); R.add(cube);
  const cubeM = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: '#B9A8FF', transparent: true, opacity: 0.35, roughness: 0.2, depthWrite: false })); cubeM.position.y = 0.5; cube.add(cubeM);
  const cubeE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#3F2E8C' })); cubeE.position.y = 0.5; cube.add(cubeE);
  /* the cube's edges as thin dark bars too, so they show at 360p */
  const eb = mat('#4b3a9c'); [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b]) => { const x = a - 0.5, z = b - 0.5; box(0.012, 1, 0.012, eb, x, 0.5, z, cube, false); box(1, 0.012, 0.012, eb, 0, a, b - 0.5, cube, false); box(0.012, 0.012, 1, eb, a - 0.5, b, 0, cube, false); });
  const L5 = new THREE.PointLight('#fff4e0', 0.8, 10, 1); L5.position.set(0.3, 2.6, 0.8); R.add(L5);

  /* ---------------- K6: the science bench ---------------- */
  const B = new THREE.Group(); B.position.set(K6.X, 0, 0); scene.add(B);
  const ft = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d9d2c4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b3a993'; g.lineWidth = 4; for (let q = 0; q <= 256; q += 128) { g.beginPath(); g.moveTo(q, 0); g.lineTo(q, 256); g.stroke(); g.beginPath(); g.moveTo(0, q); g.lineTo(256, q); g.stroke(); } });
  ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(6, 4);
  box(7, 0.1, 5, new THREE.MeshStandardMaterial({ map: ft, roughness: 0.6 }), 0, -0.05, 0.5, B, false);
  box(7, 3, 0.12, mat('#f0e6c8'), 0, 1.5, -2.0, B); box(0.12, 3, 5, mat('#e6dab8'), -3.5, 1.5, 0.5, B); box(0.12, 3, 5, mat('#e6dab8'), 3.5, 1.5, 0.5, B);
  /* a chart on the wall (a plain periodic-table-like grid would be beyond the book: a plain notice board instead) */
  box(1.4, 0.9, 0.03, mat('#6b4324'), 0.9, 1.75, -1.93, B); box(1.32, 0.82, 0.02, mat('#c9b48a'), 0.9, 1.75, -1.91, B);
  [[0.55, 1.9, '#fff'], [1.15, 1.85, '#fdf1b8'], [0.75, 1.55, '#d6ecff'], [1.25, 1.55, '#fff']].forEach(([x, y, c]) => box(0.28, 0.2, 0.005, mat(c), x, y, -1.895, B, false));
  /* the bench: dark top 1.8 x 0.7 m at 0.86 m, wooden body */
  const bt = mat('#2f3338', { roughness: 0.4 }), bw = mat('#9a7048');
  box(1.8, 0.03, 0.7, bt, 0, K6.TY - 0.015, K6.Z, B); box(1.74, K6.TY - 0.03, 0.62, bw, 0, (K6.TY - 0.03) / 2, K6.Z, B);
  for (let i = -1; i <= 1; i++) { box(0.5, 0.004, 0.005, mat('#6b4c2e'), i * 0.58, K6.TY - 0.25, K6.Z + 0.311, B, false); cyl(0.01, 0.01, 0.02, mat('#c9a24a', { metalness: 0.8 }), i * 0.58, K6.TY - 0.16, K6.Z + 0.32, B, 8).rotation.x = Math.PI / 2; }
  const L6 = new THREE.PointLight('#fff4e0', 0.75, 8, 1); L6.position.set(0, 2.4, 1.2); B.add(L6);

  /* measuring cylinder: hexagonal-ish round foot, glass bottom, thin open tube, pouring lip, marks printed on the front half.
     The mark band is a canvas with the band's own proportions (circumference x height) so the numbers are not stretched */
  function mkMC(cap) {
    const c = MC[cap], RO = c.RI + MC.WALL, Hm = mlH(cap, c.TOP), HT = MC.Y0 + Hm + 0.012, g = new THREE.Group(); B.add(g);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(c.RI * 2.0, c.RI * 2.2, 0.01, 6), new THREE.MeshStandardMaterial({ color: '#dff0f6', transparent: true, opacity: 0.55, roughness: 0.1 })); foot.position.y = 0.005; g.add(foot);
    const bot = new THREE.Mesh(new THREE.CylinderGeometry(RO, RO, MC.Y0 - 0.01, 32), new THREE.MeshStandardMaterial({ color: '#dff0f6', transparent: true, opacity: 0.45, roughness: 0.05, depthWrite: false })); bot.position.y = 0.01 + (MC.Y0 - 0.01) / 2; g.add(bot);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(RO, RO, HT - MC.Y0, 40, 1, true), glassM()); tube.position.y = MC.Y0 + (HT - MC.Y0) / 2; tube.renderOrder = 3; g.add(tube);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(RO, 0.0012, 6, 48), new THREE.MeshStandardMaterial({ color: '#fff', transparent: true, opacity: 0.7 })); rim.rotation.x = Math.PI / 2; rim.position.y = HT; g.add(rim);
    const lip = new THREE.Mesh(new THREE.ConeGeometry(0.006, 0.012, 8, 1, true), glassM()); lip.rotation.z = -Math.PI / 2; lip.position.set(RO + 0.004, HT - 0.002, 0); g.add(lip);
    /* marks: over 150 degrees of the front, from ml 0 to TOP. Canvas px per metre PXM: width = arc length, height = band height */
    const arc = 150 * Math.PI / 180, PXM = 9000, bw2 = Math.round(RO * arc * PXM), bh = Math.round(Hm * PXM);
    const mt = canvasTex(bw2, bh, (q, w, h) => { q.clearRect(0, 0, w, h); q.fillStyle = '#10243a';
      for (let ml = 0; ml <= c.TOP; ml += c.MINOR) { const y = h - ml / c.TOP * h, major = ml % c.STEP === 0, half = ml % (c.STEP / 2) === 0; const len = major ? w * 0.42 : half ? w * 0.3 : w * 0.2; q.fillRect(w / 2 - len / 2, y - (major ? 3 : 2), len, major ? 6 : 4);
        if (major && ml > 0 && ml <= (cap === 100 ? 100 : 250)) { q.font = `700 ${Math.round(0.0075 * PXM)}px "Hind Siliguri"`; q.textAlign = 'left'; q.fillText(bnum(ml), w / 2 + len / 2 + 8, y + 0.0028 * PXM); } }
      q.font = `700 ${Math.round(0.006 * PXM)}px "Hind Siliguri"`; q.textAlign = 'center'; q.fillText('মিলি', w / 2, h - 0.004 * PXM); });
    const band = new THREE.Mesh(new THREE.CylinderGeometry(RO + 0.0004, RO + 0.0004, Hm, 40, 1, true, -arc / 2 + Math.PI / 2 - Math.PI / 2, arc), new THREE.MeshBasicMaterial({ map: mt, transparent: true, depthWrite: false }));
    band.rotation.y = 0; band.position.y = MC.Y0 + Hm / 2; band.renderOrder = 4; g.add(band);
    const w = new THREE.Mesh(new THREE.CylinderGeometry(c.RI - 0.0003, c.RI - 0.0003, 1, 32), waterM()); w.renderOrder = 1; g.add(w);
    /* the water top: a flat disc and a thin brighter ring at the wall (the curved edge where water meets glass) */
    const wt = new THREE.Mesh(new THREE.CircleGeometry(c.RI - 0.0003, 32), new THREE.MeshStandardMaterial({ color: '#5fb0dc', transparent: true, opacity: 0.6, depthWrite: false })); wt.rotation.x = -Math.PI / 2; wt.renderOrder = 2; g.add(wt);
    g.userData = { cap, w, wt, HT, RO };
    return g;
  }
  const mcs = { 100: [mkMC(100), mkMC(100)], 250: [mkMC(250), mkMC(250)] };
  /* tall unmarked jars (fig 1.5), inner radius r, height H; water inside */
  function mkJar(r, H) { const g = new THREE.Group(); B.add(g);
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.0015, r + 0.0015, H, 40, 1, true), glassM()); sh.position.y = H / 2 + 0.006; sh.renderOrder = 3; g.add(sh);
    const bs = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.5, r * 1.6, 0.008, 32), new THREE.MeshStandardMaterial({ color: '#dff0f6', transparent: true, opacity: 0.5 })); bs.position.y = 0.004; g.add(bs);
    const w = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.0003, r - 0.0003, 1, 32), waterM()); w.renderOrder = 1; g.add(w);
    const dyn = new THREE.Mesh(new THREE.BufferGeometry(), waterM()); dyn.renderOrder = 1; dyn.visible = false; g.add(dyn);
    g.userData = { r, H, w, dyn }; return g; }
  const jars = [mkJar(0.022, 0.24), mkJar(0.026, 0.2), mkJar(0.024, 0.22)];
  /* two glasses of 200 ml */
  function mkGlass(kind) { const s = GLS[kind], g = new THREE.Group(); B.add(g);
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(s.R + 0.002, s.R + 0.002, s.H, 40, 1, true), glassM()); sh.position.y = s.H / 2; sh.renderOrder = 3; g.add(sh);
    const bs = new THREE.Mesh(new THREE.CylinderGeometry(s.R + 0.002, s.R + 0.002, GLS.B, 40), new THREE.MeshStandardMaterial({ color: '#dff0f6', transparent: true, opacity: 0.4, depthWrite: false })); bs.position.y = GLS.B / 2; g.add(bs);
    const rm = new THREE.Mesh(new THREE.TorusGeometry(s.R + 0.002, 0.0014, 6, 48), new THREE.MeshStandardMaterial({ color: '#fff', transparent: true, opacity: 0.7 })); rm.rotation.x = Math.PI / 2; rm.position.y = s.H; g.add(rm);
    const w = new THREE.Mesh(new THREE.CylinderGeometry(s.R - 0.0003, s.R - 0.0003, 1, 40), waterM()); w.renderOrder = 1; g.add(w);
    const dyn = new THREE.Mesh(new THREE.BufferGeometry(), waterM()); dyn.renderOrder = 1; dyn.visible = false; g.add(dyn);
    g.userData = { s, w, dyn }; return g; }
  const glasses = { wide: mkGlass('wide'), wide2: mkGlass('wide'), narrow: mkGlass('narrow') };
  /* a pouring stream: a tube rebuilt along a falling curve each frame */
  const streamM = new THREE.MeshStandardMaterial({ color: '#8fd0f0', transparent: true, opacity: 0.7, roughness: 0.1, depthWrite: false });
  const stream = new THREE.Mesh(new THREE.BufferGeometry(), streamM); stream.renderOrder = 2; scene.add(stream);
  /* brick, brick piece and its thread, stone, bolt with a nut */
  const brick = new THREE.Group(); B.add(brick); mkBrick(brick).position.y = BRICK.H / 2;
  const brick2 = new THREE.Group(); B.add(brick2); mkBrick(brick2).position.y = BRICK.H / 2;
  /* area to volume: the brick's base as an orange sheet that rises, the space it sweeps filled violet (part ৩খ) */
  const slab = new THREE.Group(); B.add(slab);
  const slabBase = new THREE.Mesh(new THREE.BoxGeometry(BRICK.L, 0.002, BRICK.W), new THREE.MeshBasicMaterial({ color: '#FFB070', transparent: true, opacity: 0.9 })); slab.add(slabBase);
  const slabVol = new THREE.Mesh(new THREE.BoxGeometry(BRICK.L, 1, BRICK.W), new THREE.MeshStandardMaterial({ color: '#B9A8FF', transparent: true, opacity: 0.55, depthWrite: false })); slab.add(slabVol);
  const slabE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(BRICK.L, 1, BRICK.W)), new THREE.LineBasicMaterial({ color: '#3F2E8C' })); slab.add(slabE);
  const piece = new THREE.Group(); B.add(piece); mkBrick(piece, PIECE.L, PIECE.W, PIECE.H).position.y = PIECE.H / 2;
  const threadM = mat('#f2efe6'); const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 1, 6), threadM); scene.add(thread);
  const threads = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 1, 6), threadM); scene.add(m); return m; });
  /* the thread's knot: two turns round the piece's middle */
  [0.45, 0.55].forEach(f => { const t = new THREE.Mesh(new THREE.TorusGeometry(Math.hypot(PIECE.L, PIECE.W) / 2 * 0.78, 0.0008, 4, 24), threadM); t.scale.set(1, PIECE.W / PIECE.L, 1); t.rotation.x = Math.PI / 2; t.position.y = PIECE.H * f; piece.add(t); });
  const stone = new THREE.Group(); B.add(stone); const stM = mkStone(stone, 12, 1.7); stM.position.y = stM.userData.halfH * 0.95;
  /* bolt M10 x 25 mm with a nut, 3.2 cm tall, so it goes wholly under the water (45 ml stands 4.4 cm in the cylinder; user's note 2026-12-04):
     shank pi 0.5² x 2.5 = 1.96 cm³ + hex head 2.598 x 0.95² x 0.7 = 1.64 cm³ + hex nut less its hole 1.88 − 0.63 = 1.25 cm³ = 4.85 ≈ 5 cm³ */
  const bolt = new THREE.Group(); B.add(bolt); const stl = mat('#9aa2a8', { metalness: 0.8, roughness: 0.35 });
  const shank = cyl(0.005, 0.005, 0.025, stl, 0, 0.0125, 0, bolt, 16); const head = cyl(0.0095, 0.0095, 0.007, stl, 0, 0.0285, 0, bolt, 6); const nut = cyl(0.0095, 0.0095, 0.008, stl, 0, 0.009, 0, bolt, 6);
  /* geometry box (16 x 8 x 2 cm, painted tin) and the science book (26 x 19 x 1.5 cm) */
  const geo = new THREE.Group(); B.add(geo);
  const geoT = canvasTex(640, 320, (g, w, h) => { g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, h); g.fillStyle = '#f7d774'; g.fillRect(20, 20, w - 40, h - 40); g.fillStyle = '#c0392b'; g.font = '700 70px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('জ্যামিতি বাক্স', w / 2, h / 2 + 24); });
  const gm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.08), [mat('#c0392b', { metalness: 0.4 }), mat('#c0392b', { metalness: 0.4 }), new THREE.MeshStandardMaterial({ map: geoT, metalness: 0.3, roughness: 0.4 }), mat('#c0392b'), mat('#c0392b', { metalness: 0.4 }), mat('#c0392b', { metalness: 0.4 })]); gm.position.y = 0.01; gm.castShadow = true; geo.add(gm);
  const sci = new THREE.Group(); B.add(sci);
  const sciT = canvasTex(380, 520, (g, w, h) => { g.fillStyle = '#2e8b57'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '700 84px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('বিজ্ঞান', w / 2, 230); g.font = '600 42px "Hind Siliguri"'; g.fillText('ষষ্ঠ শ্রেণি', w / 2, 300); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(24, 24, w - 48, h - 48); });
  const sm = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.015, 0.26), [mat('#2e8b57'), pageM, new THREE.MeshStandardMaterial({ map: sciT, roughness: 0.6 }), mat('#2e8b57'), pageM, pageM]); sm.position.y = 0.0075; sm.castShadow = true; sci.add(sm);
  /* a 1 cm cube (wooden) and a 1 litre water bottle */
  const cm1 = new THREE.Group(); B.add(cm1); box(0.01, 0.01, 0.01, mat('#d9a35b'), 0, 0.005, 0, cm1);
  const bottle = new THREE.Group(); B.add(bottle);
  const bpts = [[0, 0], [0.04, 0], [0.042, 0.005], [0.042, 0.19], [0.036, 0.215], [0.016, 0.25], [0.014, 0.265], [0, 0.265]].map(([r, y]) => new THREE.Vector2(r, y));
  const bm = new THREE.Mesh(new THREE.LatheGeometry(bpts, 40), new THREE.MeshStandardMaterial({ color: '#d8eef6', transparent: true, opacity: 0.5, roughness: 0.05, depthWrite: false })); bottle.add(bm);
  cyl(0.0145, 0.0145, 0.02, mat('#1f6fb2'), 0, 0.275, 0, bottle, 20);
  /* label 7.65 cm round x 6 cm tall: the canvas keeps that 1.27 : 1 shape so the words are not stretched */
  const blT = canvasTex(510, 400, (g, w, h) => { g.fillStyle = '#1f6fb2'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '700 150px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('১', w / 2, 170); g.font = '700 110px "Hind Siliguri"'; g.fillText('লিটার', w / 2, 320); });
  const bl = new THREE.Mesh(new THREE.CylinderGeometry(0.0425, 0.0425, 0.06, 40, 1, true, -0.9, 1.8), new THREE.MeshStandardMaterial({ map: blT, roughness: 0.5 })); bl.position.y = 0.1; bottle.add(bl);
  const bw3 = new THREE.Mesh(new THREE.CylinderGeometry(0.0405, 0.0405, 0.185, 40), waterM()); bw3.position.y = 0.0975; bottle.add(bw3);

  /* ---------------- K7: a city roof with a 1000 litre tank ---------------- */
  const T7 = new THREE.Group(); T7.position.set(K7.X, 0, 0); scene.add(T7);
  box(14, 0.2, 10, mat('#b9b3a7'), 0, -0.1, 0, T7, false); [[0, -5, 14, 0.2], [0, 5, 14, 0.2], [-7, 0, 0.2, 10], [7, 0, 0.2, 10]].forEach(([x, z, w, d]) => box(w, 1.0, d, mat('#d8cdb8'), x, 0.5, z, T7));
  const tk = new THREE.Group(); tk.position.set(0, 0, -1.5); T7.add(tk);
  const tankT = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#1d1f22'; g.fillRect(0, 0, w, h); g.strokeStyle = '#333'; g.lineWidth = 6; for (let y = 60; y < h; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.fillStyle = '#FFC83D'; g.fillRect(w * 0.3, h * 0.36, w * 0.4, h * 0.3); g.fillStyle = '#1d1f22'; g.font = '700 96px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('১০০০ লিটার', w / 2, h * 0.56); });
  const tm = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.2, 48), [new THREE.MeshStandardMaterial({ map: tankT, roughness: 0.6 }), mat('#1d1f22'), mat('#1d1f22')]); tm.position.y = 0.7; tm.castShadow = true; tk.add(tm);
  cyl(0.22, 0.22, 0.06, mat('#1d1f22'), 0, 1.33, 0, tk, 32); box(1.3, 0.1, 1.3, mat('#8f8a80'), 0, 0.05, 0, tk); cyl(0.02, 0.02, 1.5, mat('#e8e8e8'), 0.5, 0.4, 0.3, tk, 8).rotation.z = Math.PI / 2;
  /* a few far buildings so it reads as a city roof */
  [[-12, -9, 6, 14, '#cbb89a'], [-3, -14, 7, 20, '#a9b6c2'], [7, -11, 6, 16, '#d6c3a8'], [15, -12, 5, 11, '#b8a58a']].forEach(([x, z, w, h, c]) => { box(w, h, 5, mat(c), x, h / 2 - 8, z, T7); for (let i = 0; i < Math.floor(w / 1.4); i++) for (let j = 0; j < Math.floor(h / 2.6); j++) box(0.7, 1.0, 0.05, mat('#5c6f80'), x - w / 2 + 0.9 + i * 1.4, -8 + 1.5 + j * 2.6, z + 2.53, T7, false); });

  /* ---------------- the village yard: a stack of bricks and an uneven stone ---------------- */
  const Yd = new THREE.Group(); scene.add(Yd);
  const stack = new THREE.Group(); stack.position.set(YARD.BX, 0, YARD.BZ); Yd.add(stack);
  /* a neat site stack: 5 layers of 2 x 6 bricks, all lying along x, each layer a little offset as a hand stack is */
  for (let l = 0; l < 5; l++) for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { const b = mkBrick(stack); b.position.set((j - 0.5) * (BRICK.L + 0.01) + (l % 2) * 0.006, BRICK.H / 2 + l * (BRICK.H + 0.003), (i - 2.5) * (BRICK.W + 0.006) - (l % 2) * 0.004); }
  const yBrick = new THREE.Group(); yBrick.position.set(YARD.BX + 0.55, 0, YARD.BZ + 0.55); Yd.add(yBrick); mkBrick(yBrick).position.y = BRICK.H / 2; yBrick.rotation.y = 0.3;
  const yStone = new THREE.Group(); yStone.position.set(YARD.SX, 0, YARD.SZ); Yd.add(yStone); const ysm = mkStone(yStone, 900, 1.7, '#8a8274'); ysm.position.y = ysm.userData.halfH * 0.9;
  V3C = { threads, brick2, slab, slabBase, slabVol, slabE, R, books, ghosts, sq, sqFill, cube, B, mcs, jars, glasses, stream, brick, piece, thread, stone, bolt, geo, sci, cm1, bottle, T7, Yd, tbl };
};

frameV3 = function (o) {
  _f1c(o);
  const V = V3C, q = o.v3 || {};
  /* K5 room {books: n (0..12) or array of [x,z] on the table top, ghosts: n, sq: area fill 0..1, cube: bool} */
  const r = q.room; V.R.visible = !!r;
  if (r) {
    const nb = r.books || 0; V.books.forEach((b, i) => { b.visible = i < nb; if (!b.visible) return; const c = i % 4, rw = Math.floor(i / 4);   /* from the top left: 4 in a row, then the next row, 3 rows (rule 04, 2026-12-04) */
      const drop = r.drop && i === nb - 1 ? r.drop : 0;
      b.position.set(K5.TX - K5.TW / 2 + K5.BW / 2 + c * K5.BW, K5.TY + K5.BT / 2 + drop, K5.TZ - K5.TD / 2 + K5.BD / 2 + rw * K5.BD); });
    const ng = r.ghosts || 0; V.ghosts.forEach((g, i) => { g.visible = i < ng; const c = i % 3, rw = Math.floor(i / 3); g.position.set(-K5.W / 2 + K5.TW / 2 + c * K5.TW, 0, -K5.D / 2 + K5.TD / 2 + rw * K5.TD); });
    V.sq.visible = r.sq !== undefined; if (r.sq !== undefined) { V.sq.position.set(r.sqX === undefined ? 0.9 : r.sqX, 0, r.sqZ === undefined ? 0.7 : r.sqZ); V.sqFill.material.opacity = 0.45 * r.sq; }
    V.cube.visible = !!r.cube; if (r.cube) V.cube.position.set(r.cube.x, 0, r.cube.z);
    V.tbl.visible = r.table !== false;
  }
  /* K6 bench {mc: [{cap, x, z, ml}], jars: [{x, z, h}], glasses: {wide:{x,z,ml}, narrow:{...}}, brick:{x,z,rot}, piece:{x,y,z,hand:[x,y,z]},
     stone:{x,y,z}, bolt:{x,y,z}, geo:{x,z}, sci:{x,z}, cm1:{x,z}, bottle:{x,z}, stream:{a:[x,y,z], b:[x,y,z], w} } (bench-local x, z; y above the top) */
  const b = q.bench; V.B.visible = !!b; V.stream.visible = false; V.thread.visible = false; V.threads.forEach(m => m.visible = false);
  if (b) {
    /* a tipped container (s.tilt = {src, ml}): its water is the level-topped body computed in pour3.js, in place of the upright column */
    function tipped(g, s) { const d = g.userData.dyn; d.visible = false; if (!s || !s.tilt) return; g.userData.w.visible = false; if (s.tilt.ml < 0.05) return;
      const pos = []; pWater(PSRC[s.tilt.src], s.rz || 0, s.tilt.ml).forEach(f => { for (let i = 1; i + 1 < f.length; i++) [f[0], f[i], f[i + 1]].forEach(p => pos.push(p[0], p[1], p[2])); });
      d.geometry.dispose(); d.geometry = new THREE.BufferGeometry(); d.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); d.geometry.computeVertexNormals(); d.visible = true; }
    const at = (g, s) => { g.visible = !!s; if (s) { g.position.set(s.x, K6.TY + (s.y || 0), K6.Z + s.z); g.rotation.set(s.rx || 0, s.rot || 0, s.rz || 0); } };
    [100, 250].forEach(cap => V.mcs[cap].forEach((g, i) => { const s = (b.mc || []).filter(m => m.cap === cap)[i]; at(g, s); if (!s) return;
      const h = mlH(cap, s.ml || 0); g.userData.w.visible = g.userData.wt.visible = h > 0.0005; g.userData.w.scale.y = Math.max(h, 0.0001); g.userData.w.position.y = MC.Y0 + h / 2; g.userData.wt.position.y = MC.Y0 + h; }));
    V.jars.forEach((g, i) => { const s = (b.jars || [])[i]; at(g, s); if (!s) return; const h = s.h || 0; g.userData.w.visible = h > 0.001; g.userData.w.scale.y = Math.max(h, 0.0001); g.userData.w.position.y = 0.008 + h / 2; 
      tipped(g, s); });
    ['wide', 'wide2', 'narrow'].forEach(kd => { const g = V.glasses[kd], s = (b.glasses || {})[kd]; at(g, s); if (!s) return; const R = GLS[kd === 'wide2' ? 'wide' : kd].R, h = (s.ml || 0) * 1e-6 / (Math.PI * R * R); g.userData.w.visible = h > 0.001; g.userData.w.scale.y = Math.max(h, 0.0001); g.userData.w.position.y = GLS.B + h / 2; tipped(g, s); });
    at(V.brick, b.brick); at(V.brick2, b.brick2);
    /* slab {x, z, rot, h}: base sheet at height h, violet volume from 0 to h */
    at(V.slab, b.slab); if (b.slab) { const h = Math.max(b.slab.h || 0, 0.0005); V.slabBase.position.y = h + 0.001; V.slabVol.visible = V.slabE.visible = h > 0.001; V.slabVol.scale.y = V.slabE.scale.y = h; V.slabVol.position.y = V.slabE.position.y = h / 2; } at(V.stone, b.stone); at(V.bolt, b.bolt); at(V.geo, b.geo); at(V.sci, b.sci); at(V.cm1, b.cm1); at(V.bottle, b.bottle);
    at(V.piece, b.piece);
    if (b.piece && b.piece.hand) { const p = [K6.X + b.piece.x, K6.TY + b.piece.y + PIECE.H, K6.Z + b.piece.z], h = b.piece.hand.map((v, i) => v + [K6.X, K6.TY, K6.Z][i]);
      const L = Math.hypot(h[0] - p[0], h[1] - p[1], h[2] - p[2]); V.thread.visible = true; V.thread.scale.y = L; V.thread.position.set((p[0] + h[0]) / 2, (p[1] + h[1]) / 2, (p[2] + h[2]) / 2);
      V.thread.lookAt(h[0], h[1], h[2]); V.thread.rotateX(Math.PI / 2); }
    /* threads [[a, b]] in bench-local coordinates (y above the top) */
    (b.threads || []).forEach((ab, i) => { const m = V.threads[i]; const p = ab[0].map((v, j) => v + [K6.X, K6.TY, K6.Z][j]), h = ab[1].map((v, j) => v + [K6.X, K6.TY, K6.Z][j]);
      m.visible = true; m.scale.y = Math.hypot(h[0] - p[0], h[1] - p[1], h[2] - p[2]); m.position.set((p[0] + h[0]) / 2, (p[1] + h[1]) / 2, (p[2] + h[2]) / 2); m.lookAt(h[0], h[1], h[2]); m.rotateX(Math.PI / 2); });
    /* the stream (pour3.js): points along the falling curve with their radii; a tube whose rings shrink as the water speeds up */
    if (b.stream) { const O = [K6.X, K6.TY, K6.Z], pts = b.stream.pts.map(p => p.map((v, j) => v + O[j])), R = b.stream.r, M = 12, pos = [], idx = [];
      pts.forEach((p, i) => { const q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)], tx = q[0] - o[0], ty = q[1] - o[1], tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl;
        for (let m = 0; m < M; m++) { const a = 2 * Math.PI * m / M, ca = Math.cos(a) * R[i], sa = Math.sin(a) * R[i]; pos.push(p[0] + nx * ca, p[1] + ny * ca, p[2] + sa); } });
      for (let i = 0; i + 1 < pts.length; i++) for (let m = 0; m < M; m++) { const a = i * M + m, b2 = i * M + (m + 1) % M, c = a + M, d = b2 + M; idx.push(a, c, b2, b2, c, d); }
      V.stream.geometry.dispose(); V.stream.geometry = new THREE.BufferGeometry(); V.stream.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); V.stream.geometry.setIndex(idx); V.stream.geometry.computeVertexNormals(); V.stream.visible = true; }
  }
  V.T7.visible = !!q.roof;
  V.Yd.visible = !!q.yard;
};

/* cameras of this video */
const CV3 = {
  /* the study table from the side at eye level: its top is a thin line */
  tSide: () => ({ pos: [K5.X + 0.1, K5.TY + 0.03, K5.TZ + 2.3], look: [K5.X + 0.1, K5.TY, K5.TZ], fov: 34, level: true }),
  /* straight down onto the table top; the far side of the table is up on the screen */
  tTop: (h = 1.25, dx = 0) => ({ pos: [K5.X + K5.TX + dx, K5.TY + h, K5.TZ + 0.001], look: [K5.X + K5.TX + dx, K5.TY, K5.TZ], fov: 40, up: [0, 0, -1], near: 0.05 }),
  /* straight down on the whole floor */
  rTop: () => ({ pos: [K5.X, 4.6, 0.001], look: [K5.X, 0, 0], fov: 48, up: [0, 0, -1] }),
  /* the room from the middle of the front, raised */
  room: () => ({ pos: [K5.X, 2.2, 3.4], look: [K5.X, 0.6, -0.3], fov: 50 }),
  /* the bench from the front at eye level with the things on it, x = bench-local centre */
  bench: (x = 0, d = 0.55, y = 0.09, fov = 34) => ({ pos: [K6.X + x, K6.TY + y, K6.Z + d], look: [K6.X + x, K6.TY + y - 0.01, K6.Z - 0.05], fov, level: true }),
  /* an orbit round a bench point: angle a (0 = from the front), radius d, height y above the top */
  orbit: (x, z, a, d, y, ly = 0.03, fov = 34) => ({ pos: [K6.X + x + d * Math.sin(a), K6.TY + y, K6.Z + z + d * Math.cos(a)], look: [K6.X + x, K6.TY + ly, K6.Z + z], fov, near: Math.min(0.12, d / 4) }),
  /* straight at a cylinder's mark ml, at that height */
  mark: (x, z, cap, ml, d = 0.16, fov = 30) => { const y = MC.Y0 + mlH(cap, ml); return { pos: [K6.X + x, K6.TY + y, K6.Z + z + d], look: [K6.X + x, K6.TY + y, K6.Z + z], fov, near: 0.02 }; },
  yard: () => ({ pos: [YARD.BX + 0.9, 1.1, YARD.BZ + 2.0], look: [YARD.BX + 0.6, 0.15, YARD.BZ], fov: 40 }),
  yOrbit: (cx, cz, a, d, y, ly = 0.05, fov = 36) => ({ pos: [cx + d * Math.sin(a), y, cz + d * Math.cos(a)], look: [cx, ly, cz], fov }),
  roof: () => ({ pos: [K7.X + 2.2, 1.6, 3.2], look: [K7.X, 1.0, -1.5], fov: 46 })
};
/* screen point of a bench position (bench-local x, y above the top, z) */
const bq = (P, x, y, z) => P(K6.X + x, K6.TY + y, K6.Z + z);
