/* Class 8 chapter 8 (রাসায়নিক বিক্রিয়া), videos 1 to 3: new places and things, through the same hooks (buildV3 / frameV3) as the
   zone files before it. Metres. Each place is shown only when its key is given in o.v88. No people and no hands (rules 04, 05):
   test tubes, the burning spoon and the tongs are held by clamps on stands; a dropper, a mug or a spoon moves by itself.
   L1 (x 18000) a school chemistry lab: tiled floor, a pale wall with a window and a shelf of bottles, a long black-topped bench.
       On it, each shown by its key: stands with clamps and test tubes, a spirit lamp, a Bunsen burner, a mortar and pestle, an
       electronic balance, a sheet of paper with iron filings and sulfur and a magnet, the FeS lump, a burning spoon, magnesium
       ribbon in tongs, a test-tube rack with copper sulfate solution, the limestone set-up of চিত্র ৮.১ (delivery tube into
       limewater), a beaker with a thermometer and a dropper, two bottles (NH₃, HCl) and their white smoke, a dry cell circuit
       (চিত্র ৮.৩), an electrolysis tank (চিত্র ৮.৪), two beakers of salt water and sugar water each in a circuit, and a big dry cell
       cut in half (চিত্র ৮.২).
   L2 (x 18100) a study room in a city flat: a table with an open khata whose writing appears letter by letter, a glass of water,
       chickpeas, peas and toothpicks (নিজে করো of video 1), a torch, a TV remote, a toy car and a wall clock.
   L3 (x 18200) a studio for ball-and-stick models: atoms are drawn from a pool (o.v88.mol = {atoms, bonds, hands}); every atom
       carries its symbol (rule 08, pattern 10), written over it in 2D by chem88.js.
   L4 (x 18300) a village room at night: a wooden table with a candle on a steel plate (its height, flame and drips computed),
       a matchbox, a shelf with a pot of চুন and a jar of salt, a torch.
   L5 (x 18400) a city kitchen: a gas stove with two blue flames, a pot, and a glass where baking soda and lemon juice fizz.
   L6 the village yard (x 840): a bucket of lime lumps (চুনকাম) into which a mug pours water on a computed parabola, steam and a
       thermometer; a clay চুলা with burning firewood.
   L7 (x 18500) under water: sand, blue light, an oxygen cylinder giving bubbles (the diver is not drawn).
   Every liquid surface stays level; a stream leaves a tipped vessel from its lowest lip on x = v₀t, y = ½gt² (rule 03). */
const Q88 = { LAB: 18000, DESK: 18100, STU: 18200, VROOM: 18300, KIT: 18400, YARD: 840, SEA: 18500, BENCH: 0.9, G: 9.8 };
let V88 = null;
const _b88 = buildV3, _f88 = frameV3;

/* element styles of the models: the colours used by school model kits everywhere; r in metres in the studio */
const EL88 = {
  H: { c: '#f4f4f4', r: 0.075, ink: '#1a1a2e' }, O: { c: '#e0392b', r: 0.11, ink: '#ffffff' }, C: { c: '#3a3d42', r: 0.11, ink: '#ffffff' },
  N: { c: '#3a6fe0', r: 0.105, ink: '#ffffff' }, Cl: { c: '#3fbf4f', r: 0.125, ink: '#1a1a2e' }, S: { c: '#f2d22e', r: 0.13, ink: '#1a1a2e' },
  Fe: { c: '#8a8f99', r: 0.13, ink: '#1a1a2e' }, Cu: { c: '#c46a3a', r: 0.13, ink: '#ffffff' }, Zn: { c: '#9fb0c4', r: 0.13, ink: '#1a1a2e' },
  Ca: { c: '#d8dade', r: 0.14, ink: '#1a1a2e' }, Mg: { c: '#c9ccd1', r: 0.13, ink: '#1a1a2e' }, Al: { c: '#b8bcc4', r: 0.13, ink: '#1a1a2e' },
  Na: { c: '#a98be0', r: 0.14, ink: '#1a1a2e' }, K: { c: '#8f5fd0', r: 0.15, ink: '#ffffff' }
};

buildV3 = function (k) {
  _b88(k);
  const { scene, box, cyl, canvasTex } = k;
  const V = V88 = {};
  V.scene = scene; V.sun = scene.children.find(o => o.isDirectionalLight); V.hemi = scene.children.find(o => o.isHemisphereLight);
  const grp = (x, y = 0, z = 0, p = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.7 }, o));
  const texM = (t, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ map: t, roughness: 0.8 }, o));
  const plane = (w, h, m, p, x, y, z, rx = 0, ry = 0) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(x, y, z); q.rotation.set(rx, ry, 0); q.receiveShadow = true; p.add(q); return q; };
  const sph = (r, m, p, x, y, z, seg = 20) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), m); s.position.set(x, y, z); s.castShadow = s.receiveShadow = true; p.add(s); return s; };
  const lathe = (pts, m, p, seg = 40) => { const g = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), seg), m); g.castShadow = true; p.add(g); return g; };
  let sd = 17; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const glassM = () => std('#e8f4fa', { transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.1, side: THREE.DoubleSide, depthWrite: false });
  const liqM = c => std(c, { transparent: true, opacity: 0.72, roughness: 0.15, depthWrite: false });
  const glowM = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  const metal = std('#b9bec6', { metalness: 0.75, roughness: 0.3 });
  const tubeAlong = (pts, r, m, p) => { const cv = new THREE.CatmullRomCurve3(pts.map(([a, b, c]) => new THREE.Vector3(a, b, c))); const t = new THREE.Mesh(new THREE.TubeGeometry(cv, 64, r, 10, false), m); t.castShadow = true; p.add(t); return t; };
  const label = (wm, hm, draw, px = 512) => canvasTex(px, Math.round(px * hm / wm), (g, w, h) => draw(g, w, h));

  /* ---------- a test tube: round bottom at y 0, mouth at y L; set(colour, level 0..1, opacity) fills it ---------- */
  function testTube(L = 0.15, r = 0.0095) {
    const g = new THREE.Group(), pts = [];
    for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (Math.PI / 2) * i / 8; pts.push([r * Math.cos(a), r + r * Math.sin(a)]); }
    pts.push([r, L], [r * 1.15, L + 0.002]);
    const gl = lathe(pts, glassM(), g, 28); gl.renderOrder = 4;
    const liq = new THREE.Mesh(new THREE.CapsuleGeometry(r * 0.88, 1, 6, 20), liqM('#7fc4ea')); liq.renderOrder = 3; g.add(liq);
    const set = (c, lev = 0.4, op = 0.75) => { liq.visible = lev > 0.01; if (!liq.visible) return; const h = Math.max(0.0001, lev * (L - 0.01)); liq.material.color.set(c); liq.material.opacity = op;
      liq.scale.set(1, h / 1, 1); liq.position.y = r * 0.95 + h / 2 - r * 0.88 * 0; liq.scale.y = Math.max(0.0001, (h - r) / 1); liq.position.y = r + Math.max(0.0001, h - r) / 2; };
    set('#7fc4ea', 0);
    return { g, set, L, r, liq };
  }
  /* ---------- a stand: base, rod, a clamp at height h holding something at angle a (radians from upright, tipping to +x) ---------- */
  function stand(p, x, z, h = 0.3) {
    const g = grp(x, Q88.BENCH, z, p);
    box(0.2, 0.012, 0.13, std('#2b2f36', { roughness: 0.5 }), 0, 0.006, 0, g);
    cyl(0.005, 0.005, 0.55, metal, -0.06, 0.28, 0, g, 10);
    const cl = grp(-0.06, h, 0, g); box(0.012, 0.016, 0.016, metal, 0, 0, 0, cl); box(0.09, 0.006, 0.006, metal, 0.045, 0, 0, cl);
    const jaw = grp(0.09, 0, 0, cl); box(0.006, 0.03, 0.03, std('#8d6a3a'), -0.012, 0, 0, jaw); box(0.006, 0.03, 0.03, std('#8d6a3a'), 0.012, 0, 0, jaw);
    return { g, cl, jaw, at: new THREE.Vector3(x + 0.03, Q88.BENCH + h, z) };
  }
  /* ---------- a flame: two cones, light inner and outer; scale s, colour inner/outer ---------- */
  function flame(p, inner = '#9fd0ff', outer = '#3d7bff') {
    const g = new THREE.Group(); p.add(g);
    const o = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.05, 20, 1, true), glowM(outer)); o.position.y = 0.025; g.add(o);
    const i = new THREE.Mesh(new THREE.ConeGeometry(0.005, 0.025, 20, 1, true), glowM(inner)); i.position.y = 0.0125; g.add(i);
    return g;
  }
  /* ---------- a candle flame: a yellow teardrop with a blue foot ---------- */
  function candleFlame(p) {
    const g = new THREE.Group(); p.add(g);
    const geo = new THREE.SphereGeometry(0.008, 20, 14), pp = geo.attributes.position;
    for (let i = 0; i < pp.count; i++) { const y = pp.getY(i) / 0.008; const s = y > 0 ? 1 - 0.75 * y : 1; pp.setXYZ(i, pp.getX(i) * s, pp.getY(i) * (y > 0 ? 3.2 : 1.1), pp.getZ(i) * s); }
    geo.computeVertexNormals();
    const f = new THREE.Mesh(geo, glowM('#ffcf5a')); f.position.y = 0.012; g.add(f);
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.004, 12, 8), glowM('#fff6d0')); c.position.y = 0.012; c.scale.y = 1.8; g.add(c);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 12, 8), glowM('#4f7dff')); b.position.y = 0.004; b.scale.y = 0.6; g.add(b);
    return g;
  }
  /* ---------- a beaker of 250 ml: 6.7 cm wide, 9.5 cm high; fill(colour, level 0..1) ---------- */
  function beaker(p, x, y, z, r = 0.034, H = 0.095) {
    const g = grp(x, y, z, p);
    const gl = lathe([[0, 0], [r, 0], [r, H], [r * 1.12, H + 0.004]], glassM(), g, 36); gl.renderOrder = 4;
    const mk = label(0.03, 0.07, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 1; i <= 5; i++) { const yy = h - h * i / 5.6; c.fillRect(w * 0.2, yy, w * (i % 2 ? 0.4 : 0.7), 4); } }, 128);
    const mp = plane(0.03, 0.07, new THREE.MeshBasicMaterial({ map: mk, transparent: true, depthWrite: false }), g, 0, H * 0.48, r + 0.0008); mp.renderOrder = 5;
    const liq = cyl(r * 0.96, r * 0.96, 1, liqM('#dfe9ee'), 0, 0.5, 0, g, 36); liq.renderOrder = 3; liq.castShadow = false;
    const set = (c, lev = 0.5, op = 0.72) => { liq.visible = lev > 0.01; liq.material.color.set(c); liq.material.opacity = op; const h = lev * H; liq.scale.y = Math.max(0.0001, h); liq.position.y = h / 2 + 0.001; };
    set('#dfe9ee', 0); return { g, set, r, H };
  }
  /* ---------- a thermometer: a glass rod with a red column; set(°C) over 0..110 °C ---------- */
  function thermo(p) {
    const g = new THREE.Group(); p.add(g);
    const sc = label(0.012, 0.24, (c, w, h) => { c.fillStyle = 'rgba(250,250,245,.95)'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a2e'; for (let i = 0; i <= 11; i++) { const y = h * (0.92 - 0.8 * i / 11); c.fillRect(0, y - 1, w * (i % 5 ? 0.35 : 0.6), 2); } }, 64);
    plane(0.012, 0.24, texM(sc, { roughness: 0.4 }), g, 0, 0.12, 0.0035);
    const gl = cyl(0.004, 0.004, 0.26, glassM(), 0, 0.13, 0, g, 12); gl.renderOrder = 4;
    sph(0.0055, std('#d8352a', { roughness: 0.3 }), g, 0, 0.006, 0, 14);
    const col = cyl(0.0016, 0.0016, 1, std('#d8352a', { roughness: 0.3 }), 0, 0.5, 0.001, g, 8);
    const set = T => { const h = 0.24 * (0.08 + 0.8 * Math.max(0, Math.min(110, T)) / 110); col.scale.y = h; col.position.y = 0.006 + h / 2; };
    set(25); return { g, set };
  }
  /* ---------- small grains (powders, filings): n instanced boxes in a heap ---------- */
  function grains(p, n, colour, size, spread, height, seed = 3) {
    const geo = new THREE.IcosahedronGeometry(size, 0), m = std(colour, { roughness: 0.9, flatShading: true });
    const im = new THREE.InstancedMesh(geo, m, n), o = new THREE.Object3D(); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = spread * Math.sqrt(r()), hh = height * (1 - d / spread) * r(); o.position.set(d * Math.cos(a), size + hh, d * Math.sin(a)); o.rotation.set(r() * 6, r() * 6, r() * 6); o.scale.setScalar(0.6 + 0.8 * r()); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
    im.castShadow = true; p.add(im); return im;
  }
  /* ---------- bubbles: a pool of small spheres; parts place them through bubbles(pool, list) ---------- */
  function bubblePool(p, n, r = 0.0025, c = '#ffffff') { const arr = []; for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), std(c, { transparent: true, opacity: 0.55, roughness: 0.05 })); b.visible = false; b.renderOrder = 6; p.add(b); arr.push(b); } return arr; }

  /* ================= L1: the school chemistry lab ================= */
  {
    const X = Q88.LAB, G = V.lab = grp(X), B = Q88.BENCH;
    const ft = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d9d4c8'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9c2b2'; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128); g.strokeStyle = '#aaa290'; g.lineWidth = 3; for (let q = 0; q <= 256; q += 128) { g.beginPath(); g.moveTo(q, 0); g.lineTo(q, 256); g.stroke(); g.beginPath(); g.moveTo(0, q); g.lineTo(256, q); g.stroke(); } });
    ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(10, 8);
    plane(10, 8, texM(ft), G, 0, 0.001, 1, -Math.PI / 2);
    const wall = std('#cfe3d6', { roughness: 0.95 });
    plane(10, 3.4, wall, G, 0, 1.7, -1.2); plane(8, 3.4, wall, G, -4, 1.7, 2.8, 0, Math.PI / 2); plane(8, 3.4, wall, G, 4, 1.7, 2.8, 0, -Math.PI / 2);
    plane(10, 0.12, std('#7d8f84'), G, 0, 0.06, -1.19);
    /* a window on the back wall, left; a frame and bars, light sky beyond */
    plane(1.2, 1.0, new THREE.MeshBasicMaterial({ color: '#cfe8f7' }), G, -2.2, 2.0, -1.195);
    [[-2.2, 2.5, 1.26, 0.05], [-2.2, 1.5, 1.26, 0.05]].forEach(([x, y, w, h]) => box(w, h, 0.05, std('#f2f2ee'), x, y, -1.18, G));
    [-2.82, -1.58].forEach(x => box(0.05, 1.05, 0.05, std('#f2f2ee'), x, 2.0, -1.18, G)); for (let i = 1; i < 6; i++) cyl(0.006, 0.006, 1.0, metal, -2.8 + i * 0.2, 2.0, -1.17, G, 6);
    /* a shelf with reagent bottles (brown and clear), a fire extinguisher (red) and a safety chart on the right */
    box(2.4, 0.03, 0.25, std('#8a6a48'), 1.2, 1.75, -1.07, G);
    for (let i = 0; i < 11; i++) { const bx = 0.15 + i * 0.2, brown = i % 3 !== 1; const bg = grp(bx, 1.765, -1.05, G);
      lathe([[0, 0], [0.035, 0], [0.036, 0.11], [0.018, 0.14], [0.012, 0.16]], brown ? std('#6b3d18', { roughness: 0.15, transparent: true, opacity: 0.9 }) : glassM(), bg, 20);
      cyl(0.014, 0.014, 0.02, std('#1a1a2e'), 0, 0.165, 0, bg, 12); plane(0.045, 0.035, std('#f4f1e8'), bg, 0, 0.055, 0.0365); }
    cyl(0.07, 0.07, 0.5, std('#c0392b', { roughness: 0.4 }), 3.2, 0.3, -1.05, G, 20);
    /* the bench: black top 3.2 × 0.9 m at 0.9 m, wooden cupboards */
    box(3.4, 0.05, 1.0, std('#25292f', { roughness: 0.35 }), 0, B - 0.025, -0.25, G);
    box(3.3, B - 0.05, 0.92, std('#8a6a48', { roughness: 0.8 }), 0, (B - 0.05) / 2, -0.25, G);
    for (let i = 0; i < 6; i++) { box(0.52, 0.7, 0.01, std('#9b7a55'), -1.37 + i * 0.55, 0.42, 0.215, G); box(0.08, 0.02, 0.02, metal, -1.37 + i * 0.55, 0.7, 0.23, G); }
    V.labL = new THREE.PointLight('#fff6e8', 0, 9, 1.4); V.labL.position.set(0, 2.9, 1.5); G.add(V.labL);
    V.labL2 = new THREE.PointLight('#fff6e8', 0, 6, 1.6); V.labL2.position.set(0.3, 1.8, 1.2); G.add(V.labL2);

    /* -- the electronic balance (নিক্তি): its reading is written over it in 2D -- */
    V.scale = grp(-1.25, B, -0.05, G); box(0.18, 0.04, 0.2, std('#f1f2f4', { roughness: 0.4 }), 0, 0.02, 0, V.scale);
    cyl(0.07, 0.07, 0.006, metal, 0, 0.043, -0.01, V.scale, 32); box(0.08, 0.025, 0.005, std('#1f3a2a', { emissive: '#1f3a2a', emissiveIntensity: 0.6 }), 0, 0.022, 0.1, V.scale);
    V.scaleHeap = grp(0, 0.047, -0.01, V.scale); V.scaleFe = grains(V.scaleHeap, 260, '#4a4d52', 0.0018, 0.028, 0.012, 5); V.scaleS = grains(V.scaleHeap, 220, '#f0cf2a', 0.002, 0.026, 0.012, 9);
    /* -- the mortar and pestle -- */
    V.mortar = grp(-0.85, B, -0.05, G);
    lathe([[0, 0], [0.04, 0], [0.05, 0.01], [0.055, 0.045], [0.06, 0.05], [0.05, 0.05], [0.045, 0.015], [0, 0.012]], std('#f4f1ea', { roughness: 0.6, side: THREE.DoubleSide }), V.mortar, 32);
    V.mortarMix = grains(grp(0, 0.012, 0, V.mortar), 300, '#7d7650', 0.0017, 0.03, 0.008, 13);
    V.pestle = grp(0, 0.03, 0, V.mortar); { const ps = cyl(0.008, 0.013, 0.11, std('#f4f1ea', { roughness: 0.6 }), 0, 0.055, 0, V.pestle, 16); void ps; }
    /* -- the paper with iron filings and sulfur, the magnet underneath; the FeS lump -- */
    V.paper = grp(-0.4, B, 0.05, G); box(0.21, 0.0015, 0.15, std('#fbfbf6', { roughness: 0.95 }), 0, 0.001, 0, V.paper);
    V.mixFe = grains(grp(-0.01, 0.002, 0, V.paper), 300, '#45484d', 0.0016, 0.035, 0.006, 21);
    V.mixS = grains(grp(0.01, 0.002, 0.005, V.paper), 260, '#f0cf2a', 0.0018, 0.035, 0.006, 27);
    V.pulled = grains(grp(0, 0.002, 0, V.paper), 160, '#45484d', 0.0016, 0.012, 0.004, 31); V.pulledG = V.pulled.parent;
    V.magnet = grp(0, B, 0.05, G); { const mm = std('#c0392b', { roughness: 0.4 }); box(0.05, 0.012, 0.016, mm, 0, 0.006, -0.02, V.magnet); box(0.05, 0.012, 0.016, mm, 0, 0.006, 0.02, V.magnet);
      box(0.016, 0.012, 0.056, mm, -0.025, 0.006, 0, V.magnet); box(0.012, 0.0125, 0.016, metal, 0.031, 0.006, -0.02, V.magnet); box(0.012, 0.0125, 0.016, metal, 0.031, 0.006, 0.02, V.magnet); }
    { const cg = new THREE.IcosahedronGeometry(0.018, 1), p = cg.attributes.position; for (let i = 0; i < p.count; i++) { const f = 1 + 0.25 * Math.sin(i * 3.1) * Math.cos(i * 1.7); p.setXYZ(i, p.getX(i) * f * 1.4, p.getY(i) * f * 0.7, p.getZ(i) * f); } cg.computeVertexNormals();
      V.fes = new THREE.Mesh(cg, std('#3b3a38', { roughness: 0.75, metalness: 0.3, flatShading: true })); V.fes.castShadow = true; G.add(V.fes); V.fes.position.set(-0.32, B + 0.012, 0.05); }
    /* -- stand 1 with test tube 1 (iron and sulfur heated; later the limestone of চিত্র ৮.১) and its burner below -- */
    V.st1 = stand(G, 0.15, -0.05, 0.15); V.tt1 = testTube(0.15); V.st1.jaw.add(V.tt1.g); V.tt1.g.position.set(0, -0.05, 0);
    V.tt1fill = grains(grp(0, 0.002, 0, V.tt1.g), 120, '#7d7650', 0.0016, 0.006, 0.02, 41);
    V.tt1glow = new THREE.Mesh(new THREE.SphereGeometry(0.009, 16, 12), glowM('#ff6a1e')); V.tt1glow.scale.y = 2.2; V.tt1glow.position.y = 0.016; V.tt1.g.add(V.tt1glow);
    V.lumps = grp(0, 0.004, 0, V.tt1.g); for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.IcosahedronGeometry(0.0045, 0), std('#efece4', { roughness: 0.95, flatShading: true })); l.position.set((rnd() - 0.5) * 0.008, 0.002 + i * 0.006, (rnd() - 0.5) * 0.008); V.lumps.add(l); }
    V.cork = cyl(0.011, 0.0095, 0.018, std('#b0814f', { roughness: 0.9 }), 0, 0.152, 0, V.tt1.g, 16);
    /* the spirit lamp: a glass bowl of spirit, a metal neck, a wick; a flame */
    V.lamp = grp(0.21, B, -0.05, G); lathe([[0, 0], [0.04, 0], [0.045, 0.02], [0.04, 0.045], [0.012, 0.055], [0.012, 0.06]], std('#e8f4fa', { transparent: true, opacity: 0.45, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }), V.lamp, 28);
    cyl(0.038, 0.038, 0.02, liqM('#cfe6f5'), 0, 0.012, 0, V.lamp, 24); cyl(0.013, 0.013, 0.012, metal, 0, 0.064, 0, V.lamp, 16); cyl(0.002, 0.002, 0.01, std('#f3efe4'), 0, 0.073, 0, V.lamp, 8);
    V.lampF = flame(grp(0, 0.075, 0, V.lamp), '#cfe0ff', '#5d86ff');
    /* the Bunsen burner: base, tube, collar, flame */
    V.bun = grp(0.6, B, -0.05, G); cyl(0.04, 0.045, 0.012, std('#2b2f36'), 0, 0.006, 0, V.bun, 24); cyl(0.008, 0.008, 0.12, metal, 0, 0.07, 0, V.bun, 16); cyl(0.01, 0.01, 0.02, metal, 0, 0.03, 0, V.bun, 16);
    tubeAlong([[0.0, 0.012, 0.0], [0.06, 0.01, 0.02], [0.2, 0.005, 0.1]], 0.004, std('#d35400', { roughness: 0.6 }), V.bun);
    V.bunF = flame(grp(0, 0.13, 0, V.bun), '#9fd0ff', '#2f63ff'); V.bunF.scale.set(1.6, 1.6, 1.6);
    /* the burning spoon (দহন চামচ): a long handle clamped on stand 2; a cup at its end with sulfur */
    V.st2 = stand(G, 0.55, -0.05, 0.21); V.spoon = grp(0, 0, 0, V.st2.jaw); { const h = cyl(0.002, 0.002, 0.3, metal, 0, 0, 0, V.spoon, 8); h.rotation.z = Math.PI / 2; h.position.set(0.12, 0, 0); }
    V.spoonCup = grp(0.27, -0.12, 0, V.spoon); cyl(0.002, 0.002, 0.12, metal, 0, 0.06, 0, V.spoonCup, 8);
    lathe([[0, 0], [0.008, 0], [0.012, 0.008]], std('#9aa1a8', { metalness: 0.7, roughness: 0.35, side: THREE.DoubleSide }), V.spoonCup, 20);
    V.sulf = new THREE.Mesh(new THREE.SphereGeometry(0.008, 16, 10), std('#f0cf2a', { roughness: 0.6 })); V.sulf.scale.y = 0.45; V.sulf.position.y = 0.004; V.spoonCup.add(V.sulf);
    V.sulfF = flame(grp(0, 0.006, 0, V.spoonCup), '#9fc1ff', '#3b5bff'); V.sulfF.scale.set(1.3, 1.1, 1.3);
    /* the magnesium ribbon in tongs (চিমটা), the tongs clamped on stand 2 too; a white glow and a light */
    V.tongs = grp(0, 0, 0, V.st2.jaw); { const a = cyl(0.0025, 0.0025, 0.24, metal, 0, 0, 0, V.tongs, 8); a.rotation.z = Math.PI / 2 - 0.04; a.position.set(0.12, 0.004, 0); const b = cyl(0.0025, 0.0025, 0.24, metal, 0, 0, 0, V.tongs, 8); b.rotation.z = Math.PI / 2 + 0.04; b.position.set(0.12, -0.004, 0); }
    V.rib = box(0.08, 0.0006, 0.004, std('#d9dce1', { metalness: 0.8, roughness: 0.25 }), 0.27, 0, 0, V.tongs, false);
    V.mgAsh = box(0.03, 0.002, 0.005, std('#f6f6f2', { roughness: 1 }), 0.25, 0, 0, V.tongs, false);
    V.mgGlow = new THREE.Mesh(new THREE.SphereGeometry(0.03, 20, 14), glowM('#ffffff')); V.mgGlow.position.set(0.29, 0, 0); V.tongs.add(V.mgGlow);
    V.mgL = new THREE.PointLight('#ffffff', 0, 4, 1.5); V.mgL.position.set(0.29, 0, 0); V.tongs.add(V.mgL);
    /* -- a test-tube rack with copper sulfate solution; iron filings and copper grains -- */
    V.rack = grp(1.0, B, -0.05, G); { const w = std('#9b6b3a', { roughness: 0.8 }); box(0.22, 0.012, 0.07, w, 0, 0.07, 0, V.rack); box(0.22, 0.012, 0.07, w, 0, 0.006, 0, V.rack); box(0.012, 0.076, 0.07, w, -0.105, 0.038, 0, V.rack); box(0.012, 0.076, 0.07, w, 0.105, 0.038, 0, V.rack); }
    V.tt2 = testTube(0.15); V.tt2.g.position.set(0, 0.012, 0); V.rack.add(V.tt2.g); V.tt2.set('#2f7fe0', 0.25);
    V.tt2Fe = grains(grp(0, 0.003, 0, V.tt2.g), 50, '#45484d', 0.0014, 0.006, 0.004, 51); V.tt2Cu = grains(grp(0, 0.003, 0, V.tt2.g), 60, '#b8562b', 0.0014, 0.006, 0.004, 57);
    /* -- চিত্র ৮.১: tube 1 tilted on stand 1 (set in frame), the delivery tube to tube 3 of limewater on a small stand -- */
    V.st3 = grp(0.42, B, -0.05, G); box(0.06, 0.012, 0.06, std('#2b2f36'), 0, 0.006, 0, V.st3); { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.002, 8, 20), metal); ring.rotation.x = Math.PI / 2; ring.position.y = 0.09; V.st3.add(ring); cyl(0.003, 0.003, 0.09, metal, 0.018, 0.045, 0, V.st3, 8); }
    V.tt3 = testTube(0.15); V.tt3.g.position.set(0, 0.013, 0); V.st3.add(V.tt3.g);
    V.deliv = null; V.bub3 = bubblePool(V.tt3.g, 14, 0.0022);
    /* -- the beaker with thermometer and a dropper above it on a small stand -- */
    V.bk = beaker(G, -0.15, B, -0.05); V.bkTh = thermo(V.bk.g); V.bkTh.g.position.set(0.02, 0.004, -0.012); V.bkTh.g.rotation.z = -0.22;
    V.bkPowder = grains(grp(0, 0.002, 0, V.bk.g), 160, '#f4f2ea', 0.002, 0.026, 0.01, 61);
    V.dropper = grp(-0.15, B + 0.2, -0.05, G); { const gl = cyl(0.004, 0.004, 0.08, glassM(), 0, 0.02, 0, V.dropper, 12); gl.renderOrder = 4; const tip = cyl(0.0015, 0.004, 0.02, glassM(), 0, -0.03, 0, V.dropper, 12); tip.renderOrder = 4;
      const bulb = sph(0.008, std('#c0392b', { roughness: 0.5 }), V.dropper, 0, 0.068, 0, 16); bulb.scale.y = 1.4; cyl(0.004, 0.004, 0.05, liqM('#f3e6b0'), 0, 0.0, 0, V.dropper, 12); }
    V.dropStand = grp(-0.24, B, -0.05, G); box(0.08, 0.01, 0.06, std('#2b2f36'), 0, 0.005, 0, V.dropStand); cyl(0.003, 0.003, 0.24, metal, 0, 0.12, 0, V.dropStand, 8); box(0.1, 0.004, 0.004, metal, 0.05, 0.215, 0, V.dropStand);
    V.drop = sph(0.0025, liqM('#f3e6b0'), G, 0, 0, 0, 10);
    V.steamBk = bubblePool(V.bk.g, 10, 0.006, '#ffffff');
    /* -- two reagent bottles (NH₃, HCl), mouths open towards each other, white smoke between -- */
    V.nh = grp(1.45, B, -0.05, G); const bottle = (x, txt) => { const g = grp(x, 0, 0, V.nh); lathe([[0, 0], [0.032, 0], [0.033, 0.1], [0.014, 0.125], [0.011, 0.14]], std('#e8f4fa', { transparent: true, opacity: 0.4, roughness: 0.05, depthWrite: false, side: THREE.DoubleSide }), g, 24);
      cyl(0.03, 0.03, 0.06, liqM('#eef4f7'), 0, 0.031, 0, g, 20); const lt = label(0.05, 0.035, (c, w, h) => { c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a2e'; c.textAlign = 'center'; c.font = `bold ${Math.round(h * 0.55)}px Arial`; c.fillText(txt, w / 2, h * 0.7); }, 256);
      plane(0.05, 0.035, texM(lt), g, 0, 0.06, 0.034); return g; };
    bottle(-0.07, 'NH3'); bottle(0.07, 'HCl');
    V.smoke = bubblePool(V.nh, 26, 0.008, '#ffffff');
    /* -- the dry cell circuit (চিত্র ৮.৩): a cell lying on the bench, two copper wires, a bulb in a holder -- */
    V.circ = grp(-1.2, B, 0.05, G);
    const cellTex = label(0.18, 0.105, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1d4fa0'); gr.addColorStop(0.5, '#2f6fd0'); gr.addColorStop(1, '#173f80'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = '#f2c230'; c.fillRect(0, 0, w * 0.32, h); c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.font = `bold ${Math.round(h * 0.26)}px Arial`; c.fillText('1.5 V', w * 0.62, h * 0.42); c.font = `bold ${Math.round(h * 0.3)}px Arial`; c.fillText('+', w * 0.16, h * 0.62); c.fillText('−', w * 0.93, h * 0.62); });
    V.cell = grp(0, 0.017, 0, V.circ); { const body = cyl(0.017, 0.017, 0.06, texM(cellTex, { roughness: 0.4 }), 0, 0, 0, V.cell, 32); body.rotation.z = Math.PI / 2; body.rotation.x = Math.PI / 2;
      const nub = cyl(0.005, 0.005, 0.004, metal, 0, 0, 0, V.cell, 12); nub.rotation.z = Math.PI / 2; nub.position.x = -0.032; const bot = cyl(0.016, 0.016, 0.002, metal, 0, 0, 0, V.cell, 24); bot.rotation.z = Math.PI / 2; bot.position.x = 0.031; }
    const holder = grp(0.0, 0, -0.16, V.circ); box(0.04, 0.012, 0.04, std('#2b2f36'), 0, 0.006, 0, holder); cyl(0.008, 0.008, 0.012, metal, 0, 0.018, 0, holder, 16);
    V.bulbG = sph(0.016, std('#f3f7fa', { transparent: true, opacity: 0.4, roughness: 0.05, depthWrite: false }), holder, 0, 0.04, 0, 24); V.bulbG.renderOrder = 4;
    V.fil = sph(0.004, std('#5a4a30', { emissive: '#ffd27a', emissiveIntensity: 0 }), holder, 0, 0.04, 0, 10);
    V.bulbGlow = new THREE.Mesh(new THREE.SphereGeometry(0.03, 20, 14), glowM('#ffe7a0')); V.bulbGlow.position.set(0, 0.04, 0); holder.add(V.bulbGlow);
    V.bulbL = new THREE.PointLight('#ffe6a8', 0, 2.5, 1.6); V.bulbL.position.set(0, 0.05, 0); holder.add(V.bulbL);
    const wr = std('#c46a2a', { metalness: 0.7, roughness: 0.35 });
    V.wireA = tubeAlong([[-0.034, 0.017, 0], [-0.08, 0.01, -0.03], [-0.07, 0.006, -0.12], [-0.008, 0.012, -0.16]], 0.0015, wr, V.circ);
    V.wireB = tubeAlong([[0.033, 0.017, 0], [0.09, 0.01, -0.03], [0.08, 0.006, -0.12], [0.008, 0.012, -0.16]], 0.0015, wr, V.circ);
    V.wirePath = [[-0.034, 0.017, 0], [-0.08, 0.01, -0.03], [-0.07, 0.006, -0.12], [-0.008, 0.012, -0.16], [0.008, 0.012, -0.16], [0.08, 0.006, -0.12], [0.09, 0.01, -0.03], [0.033, 0.017, 0]];
    /* -- the electrolysis tank (চিত্র ৮.৪): glass tank 0.22 × 0.12 × 0.14 m, salt water, two zinc rods on a bar, wires to a battery -- */
    V.ely = grp(-0.6, B, 0.0, G);
    { const tk = box(0.22, 0.14, 0.12, glassM(), 0, 0.07, 0, V.ely, false); tk.renderOrder = 4; V.elyW = box(0.212, 0.1, 0.112, std('#9fd0ea', { transparent: true, opacity: 0.28, roughness: 0.1, depthWrite: false }), 0, 0.052, 0, V.ely, false); V.elyW.renderOrder = 3;
      box(0.26, 0.012, 0.03, std('#8a6a48'), 0, 0.15, 0, V.ely); V.rodA = box(0.014, 0.15, 0.014, std('#8e9aa6', { metalness: 0.6, roughness: 0.4 }), -0.065, 0.08, 0, V.ely); V.rodC = box(0.014, 0.15, 0.014, std('#8e9aa6', { metalness: 0.6, roughness: 0.4 }), 0.065, 0.08, 0, V.ely);
      const bt = grp(0, 0.3, -0.02, V.ely); V.batt = bt; box(0.12, 0.05, 0.04, std('#2b2f36', { roughness: 0.5 }), 0, 0, 0, bt); const bl = label(0.12, 0.05, (c, w, h) => { c.fillStyle = '#2b2f36'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c230'; c.fillRect(0, h * 0.7, w, h * 0.3); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `bold ${Math.round(h * 0.42)}px Arial`; c.fillText('+          −', w / 2, h * 0.52); }, 256);
      plane(0.12, 0.05, texM(bl), bt, 0, 0, 0.0205);
      tubeAlong([[-0.05, 0.3, -0.02], [-0.07, 0.25, -0.01], [-0.065, 0.2, 0], [-0.065, 0.155, 0]], 0.0015, wr, V.ely); tubeAlong([[0.05, 0.3, -0.02], [0.07, 0.25, -0.01], [0.065, 0.2, 0], [0.065, 0.155, 0]], 0.0015, wr, V.ely);
      V.bubA = bubblePool(V.ely, 16, 0.0022); V.bubC = bubblePool(V.ely, 22, 0.0022); }
    /* -- salt water and sugar water, each in a circuit with a battery and a bulb (video 3, ৬ক) -- */
    V.two = grp(0.5, B, 0.0, G); V.twoBulbs = [];
    [[-0.17, 'লবণ-পানি'], [0.17, 'চিনি-পানি']].forEach(([x]) => { const g = grp(x, 0, 0, V.two); const b = beaker(g, 0, 0, 0); b.set('#dcecf4', 0.6);
      box(0.008, 0.1, 0.008, std('#3a3d42'), -0.016, 0.07, 0, g); box(0.008, 0.1, 0.008, std('#3a3d42'), 0.016, 0.07, 0, g);
      const h = grp(0, 0, -0.1, g); box(0.04, 0.012, 0.04, std('#2b2f36'), 0, 0.006, 0, h); const bg = sph(0.014, std('#f3f7fa', { transparent: true, opacity: 0.4, depthWrite: false }), h, 0, 0.032, 0, 20); bg.renderOrder = 4;
      const gl = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 12), glowM('#ffe7a0')); gl.position.y = 0.032; h.add(gl); const ll = new THREE.PointLight('#ffe6a8', 0, 1.5, 1.6); ll.position.y = 0.04; h.add(ll);
      const bt = grp(0, 0.012, 0.09, g); const c = cyl(0.012, 0.012, 0.05, texM(cellTex), 0, 0, 0, bt, 24); c.rotation.z = Math.PI / 2;
      tubeAlong([[-0.016, 0.12, 0], [-0.04, 0.14, -0.05], [-0.01, 0.03, -0.1]], 0.0012, wr, g); tubeAlong([[0.016, 0.12, 0], [0.05, 0.1, 0.06], [0.025, 0.012, 0.09]], 0.0012, wr, g); tubeAlong([[-0.025, 0.012, 0.09], [-0.06, 0.01, 0.0], [0.01, 0.012, -0.1]], 0.0012, wr, g);
      V.twoBulbs.push({ gl, ll }); });
    /* -- the big dry cell model, cut in half (চিত্র ৮.২): a half shell of each layer and a flat cut face with the layers drawn in proportion -- */
    V.big = grp(1.15, B, 0.0, G);
    { const R = 0.07, H = 0.24, half = (r, h, m, y = 0) => { const g = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, true, Math.PI / 2, Math.PI), m); g.position.y = y + h / 2; V.big.add(g); return g; };
      V.bigJacket = half(R, H, texM(cellTex, { side: THREE.DoubleSide }));
      const ct = label(2 * R, H + 0.035, (c, w, h) => { const sx = w / (2 * R), sy = h / (H + 0.035), y0 = h - 0; const Y0 = v => h - v * sy, X0 = v => w / 2 + v * sx;
        c.fillStyle = '#e9dcc0'; c.fillRect(0, Y0(H), w, H * sy);                                     /* paper jacket */
        c.fillStyle = '#9fb0c4'; c.fillRect(X0(-R * 0.92), Y0(H * 0.96), R * 1.84 * sx, H * 0.96 * sy);   /* zinc can */
        c.fillStyle = '#26282b'; c.fillRect(X0(-R * 0.84), Y0(H * 0.88), R * 1.68 * sx, H * 0.84 * sy);   /* the paste */
        for (let i = 0; i < 260; i++) { c.fillStyle = i % 3 ? 'rgba(90,90,90,.5)' : 'rgba(200,200,200,.35)'; c.fillRect(X0(-R * 0.82 + Math.random() * R * 1.64), Y0(0.04 * H + Math.random() * H * 0.8), 3, 3); }
        c.fillStyle = '#3a3a3a'; c.fillRect(X0(-R * 0.84), Y0(H * 0.96), R * 1.68 * sx, H * 0.08 * sy);  /* pitch seal */
        c.fillStyle = '#121314'; c.fillRect(X0(-R * 0.12), Y0(H * 0.99), R * 0.24 * sx, H * 0.88 * sy);  /* carbon rod */
        c.fillStyle = '#c9a54a'; c.fillRect(X0(-R * 0.2), Y0(H + 0.03), R * 0.4 * sx, 0.04 * sy);          /* brass cap */
        void y0; }, 512);
      V.bigCut = plane(2 * R, H + 0.035, new THREE.MeshStandardMaterial({ map: ct, roughness: 0.7, transparent: true }), V.big, 0, (H + 0.035) / 2, 0.0005);
      const cap = cyl(R * 0.2, R * 0.2, 0.012, std('#c9a54a', { metalness: 0.7, roughness: 0.3 }), 0, H + 0.022, 0, V.big, 20); void cap;
      V.bigWhole = cyl(R, R, H, texM(cellTex, { roughness: 0.4 }), 0, H / 2, 0, V.big, 40); V.bigR = R; V.bigH = H; }
  }

  /* ================= L2: a study room in a city flat ================= */
  {
    const X = Q88.DESK, G = V.desk = grp(X), T = 0.76;
    const wf = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#9c6f45'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#a67a4e' : '#93673e'; g.fillRect(0, i * 32, w, 30); } g.strokeStyle = 'rgba(60,35,15,.4)'; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } });
    wf.wrapS = wf.wrapT = THREE.RepeatWrapping; wf.repeat.set(4, 4); plane(8, 6, texM(wf), G, 0, 0.001, 1, -Math.PI / 2);
    const wall = std('#f1e7d2', { roughness: 0.95 }); plane(8, 3, wall, G, 0, 1.5, -1.2); plane(6, 3, wall, G, -2.5, 1.5, 1.5, 0, Math.PI / 2);
    plane(1.0, 0.9, new THREE.MeshBasicMaterial({ color: '#d7ecfa' }), G, 1.3, 1.7, -1.195); box(1.06, 0.05, 0.05, std('#f6f6f2'), 1.3, 2.17, -1.18, G); box(1.06, 0.05, 0.05, std('#f6f6f2'), 1.3, 1.23, -1.18, G);
    const wood = std('#7a4f2c', { roughness: 0.6 }); box(1.4, 0.04, 0.75, wood, 0, T - 0.02, -0.6, G); [[-0.65, -0.28], [0.65, -0.28], [-0.65, -0.92], [0.65, -0.92]].forEach(([x, z]) => box(0.04, T - 0.04, 0.04, wood, x, (T - 0.04) / 2, z, G));
    V.deskL = new THREE.PointLight('#fff4e0', 0, 6, 1.5); V.deskL.position.set(0.2, 2.2, 0.6); G.add(V.deskL);
    /* the open khata: two ruled pages; its right page has the writing, drawn in steps (texture per step) */
    const page = (txt, n) => label(0.17, 0.24, (c, w, h) => { c.fillStyle = '#fdfcf6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a9c6e8'; c.lineWidth = 2; for (let y = h * 0.12; y < h; y += h * 0.06) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      c.strokeStyle = '#e8a0a0'; c.beginPath(); c.moveTo(w * 0.12, 0); c.lineTo(w * 0.12, h); c.stroke(); if (!txt) return; c.fillStyle = '#1b3a8a'; c.font = `${Math.round(h * 0.13)}px Georgia`;
      const parts = [['H', 0], ['2', 1], ['O', 0]]; let x = w * 0.28; parts.slice(0, n).forEach(([s, sub]) => { c.font = `${Math.round(h * (sub ? 0.08 : 0.13))}px Georgia`; c.fillText(s, x, h * (sub ? 0.4 : 0.36)); x += c.measureText(s).width + 4; }); });
    V.pages = [0, 1, 2, 3].map(n => page(true, n));
    const kh = grp(-0.15, T, -0.5, G); kh.rotation.y = 0.08; V.khata = kh;
    plane(0.17, 0.24, texM(page(false, 0)), kh, -0.088, 0.006, 0, -Math.PI / 2); V.kPage = plane(0.17, 0.24, texM(V.pages[0]), kh, 0.088, 0.006, 0, -Math.PI / 2);
    box(0.36, 0.003, 0.25, std('#2f6f9e'), 0, 0.0015, 0, kh);
    /* a glass of water: 7 cm wide, 10 cm high, water 8 cm deep, level */
    V.glassW = grp(0.25, T, -0.55, G); { const gl = lathe([[0, 0], [0.032, 0], [0.036, 0.1]], glassM(), V.glassW, 32); gl.renderOrder = 4; const w = cyl(0.0335, 0.031, 0.08, std('#7fbfe6', { transparent: true, opacity: 0.42, roughness: 0.1, depthWrite: false }), 0, 0.041, 0, V.glassW, 32); w.renderOrder = 3; }
    /* chickpeas, peas, toothpicks of নিজে করো: model molecules are built by the parts from these three kinds */
    V.kit = grp(0.0, T, -0.45, G); V.kitBits = [];
    const chick = std('#d9b46e', { roughness: 0.8 }), pea = std('#6fa83b', { roughness: 0.6 }), pick = std('#e8d2a2', { roughness: 0.8 });
    V.kitMat = { chick, pea, pick };
    V.bowlC = grp(-0.42, T, -0.4, G); lathe([[0, 0], [0.05, 0], [0.07, 0.035]], std('#f2efe6', { side: THREE.DoubleSide, roughness: 0.5 }), V.bowlC, 28); for (let i = 0; i < 14; i++) sph(0.0065, chick, V.bowlC, (rnd() - 0.5) * 0.07, 0.012 + rnd() * 0.01, (rnd() - 0.5) * 0.07, 10);
    V.bowlP = grp(-0.27, T, -0.33, G); lathe([[0, 0], [0.04, 0], [0.055, 0.03]], std('#f2efe6', { side: THREE.DoubleSide, roughness: 0.5 }), V.bowlP, 28); for (let i = 0; i < 16; i++) sph(0.0045, pea, V.bowlP, (rnd() - 0.5) * 0.05, 0.01 + rnd() * 0.008, (rnd() - 0.5) * 0.05, 10);
    V.picks = grp(0.38, T, -0.38, G); for (let i = 0; i < 10; i++) { const p = cyl(0.001, 0.001, 0.065, pick, (i - 5) * 0.004, 0.0015, 0, V.picks, 6); p.rotation.x = Math.PI / 2; }
    /* chickpea models of নিজে করো: a soaked chickpea (r 6 mm) per big atom, toothpicks (6.5 cm, 3 cm show) as hands, a pea (r 4.5 mm) per H;
       built on the real bond directions of MG88 (chem88.js), at the scale of the toothpick */
    V.kitModels = {};
    V.buildKit = () => { ['H2O', 'NH3', 'CH4'].forEach(nm => { const g = grp(0, 0, 0, G), M = MG88[nm], picks = [], peas = []; const c = new THREE.Mesh(new THREE.SphereGeometry(0.009, 20, 14), chick); c.scale.set(1.05, 0.95, 1); c.castShadow = true; g.add(c);
        M.a.forEach(([el, x, y, z], i) => { if (!i) return; const d = new THREE.Vector3(x, y, z).normalize(); const pk = new THREE.Mesh(new THREE.CylinderGeometry(0.0011, 0.0011, 0.032, 6), pick); pk.position.copy(d.clone().multiplyScalar(0.022)); pk.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); g.add(pk); picks.push(pk);
          const pe = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 14, 10), pea); pe.position.copy(d.clone().multiplyScalar(0.042)); pe.castShadow = true; g.add(pe); peas.push(pe); });
        V.kitModels[nm] = { g, picks, peas }; }); };
    /* torch, TV remote, toy car, a wall clock */
    V.gadg = grp(0, T, -0.6, G);
    { const tg = grp(-0.35, 0.018, 0.05, V.gadg); const b = cyl(0.016, 0.016, 0.16, std('#d63b2a', { roughness: 0.4 }), 0, 0, 0, tg, 24); b.rotation.z = Math.PI / 2; const h = cyl(0.022, 0.016, 0.05, metal, 0, 0, 0, tg, 24); h.rotation.z = Math.PI / 2; h.position.x = -0.1;
      const l = cyl(0.021, 0.021, 0.002, std('#fffbe8', { emissive: '#fff1b0', emissiveIntensity: 0.1 }), 0, 0, 0, tg, 24); l.rotation.z = Math.PI / 2; l.position.x = -0.126; }
    { const rg = grp(-0.05, 0.008, 0.05, V.gadg); box(0.05, 0.016, 0.17, std('#1f2328', { roughness: 0.5 }), 0, 0, 0, rg); for (let i = 0; i < 12; i++) box(0.008, 0.004, 0.008, std(i === 0 ? '#c0392b' : '#8a9099'), -0.012 + (i % 3) * 0.012, 0.009, -0.06 + Math.floor(i / 3) * 0.022, rg); }
    { const cg = grp(0.25, 0.0, 0.08, V.gadg); box(0.12, 0.035, 0.06, std('#2f7fe0', { roughness: 0.4 }), 0, 0.03, 0, cg); box(0.06, 0.03, 0.055, std('#bfe3f7', { transparent: true, opacity: 0.6 }), -0.005, 0.06, 0, cg);
      [[-0.04, 0.03], [0.04, 0.03], [-0.04, -0.03], [0.04, -0.03]].forEach(([x, z]) => { const w = cyl(0.013, 0.013, 0.01, std('#1a1a1a'), x, 0.013, z, cg, 16); w.rotation.x = Math.PI / 2; }); }
    { const ck = grp(-0.9, 1.75, -1.18, G); const face = label(0.3, 0.3, (c, w) => { c.fillStyle = '#fffdf6'; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 2, 0, 7); c.fill(); c.strokeStyle = '#1a1a2e'; c.lineWidth = 6; c.stroke(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.fillStyle = '#1a1a2e'; c.fillRect(w / 2 + (w * 0.4) * Math.sin(a) - 4, w / 2 - (w * 0.4) * Math.cos(a) - 4, 8, 8); }
        c.lineWidth = 8; c.beginPath(); c.moveTo(w / 2, w / 2); c.lineTo(w / 2, w * 0.22); c.stroke(); c.beginPath(); c.moveTo(w / 2, w / 2); c.lineTo(w * 0.7, w * 0.6); c.stroke(); }, 256);
      const d = new THREE.Mesh(new THREE.CircleGeometry(0.15, 40), texM(face)); ck.add(d); const r = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.012, 10, 40), std('#2b2f36')); ck.add(r); }
  }

  /* ================= L3: the model studio ================= */
  {
    const X = Q88.STU, G = V.stu = grp(X);
    V.stuWall = plane(14, 7, std('#16234a', { roughness: 1 }), G, 0, 2.5, -3); V.stuFloor = plane(14, 10, std('#1d2c5a', { roughness: 0.9 }), G, 0, 0, 1, -Math.PI / 2);
    V.disc = cyl(1.0, 1.05, 0.06, std('#2a3d78', { roughness: 0.5 }), 0, 0.03, 0, G, 48);
    V.stuL = new THREE.PointLight('#ffffff', 0, 12, 1.2); V.stuL.position.set(1.5, 3.2, 3); G.add(V.stuL);
    V.stuL2 = new THREE.PointLight('#bcd4ff', 0, 10, 1.4); V.stuL2.position.set(-2.5, 2, 1.5); G.add(V.stuL2);
    V.molG = grp(0, 0, 0, G); V.pool = {}; V.bondPool = []; V.handPool = [];
  }
  V.atomMesh = (el, i) => { const P = V.pool[el] || (V.pool[el] = []); while (P.length <= i) { const e = EL88[el]; const m = new THREE.Mesh(new THREE.SphereGeometry(e.r, 32, 22), std(e.c, { roughness: 0.35, metalness: el === 'H' || el === 'O' || el === 'N' || el === 'Cl' || el === 'S' || el === 'C' ? 0.05 : 0.5 })); m.castShadow = true; V.molG.add(m); P.push(m); } return P[i]; };
  V.bondMesh = i => { while (V.bondPool.length <= i) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 14), std('#ff8fd0', { roughness: 0.4, emissive: '#ff8fd0', emissiveIntensity: 0.15 })); m.castShadow = true; V.molG.add(m); V.bondPool.push(m); } return V.bondPool[i]; };
  V.handMesh = i => { while (V.handPool.length <= i) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.09, 6, 14), std('#ff8fd0', { roughness: 0.4, emissive: '#ff8fd0', emissiveIntensity: 0.25 })); m.castShadow = true; V.molG.add(m); V.handPool.push(m); } return V.handPool[i]; };

  /* ================= L4: a village room at night ================= */
  {
    const X = Q88.VROOM, G = V.vroom = grp(X), T = 0.74;
    const mud = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#b48a5e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2500; i++) { const c = 140 + 50 * Math.random(); g.fillStyle = `rgba(${c},${c * 0.75},${c * 0.5},.3)`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); } });
    mud.wrapS = mud.wrapT = THREE.RepeatWrapping; mud.repeat.set(3, 1.5); plane(8, 3, texM(mud, { roughness: 1 }), G, 0, 1.5, -1.2); plane(6, 3, texM(mud, { roughness: 1 }), G, -2.2, 1.5, 1.5, 0, Math.PI / 2);
    const fl = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#8c6a48'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2000; i++) { const c = 110 + 40 * Math.random(); g.fillStyle = `rgba(${c},${c * 0.8},${c * 0.6},.35)`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); } });
    fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(4, 3); plane(8, 6, texM(fl, { roughness: 1 }), G, 0, 0.001, 1, -Math.PI / 2);
    const wood = std('#6b4a2c', { roughness: 0.7 }); box(1.1, 0.04, 0.6, wood, 0, T - 0.02, -0.55, G); [[-0.5, -0.3], [0.5, -0.3], [-0.5, -0.8], [0.5, -0.8]].forEach(([x, z]) => box(0.04, T - 0.04, 0.04, wood, x, (T - 0.04) / 2, z, G));
    /* the candle on a steel plate: height h (m) set in frame; flame on top; drips down its side; a small pool of wax on the plate */
    V.cplate = grp(0, T, -0.5, G); cyl(0.07, 0.065, 0.006, std('#c9ccd1', { metalness: 0.85, roughness: 0.2 }), 0, 0.003, 0, V.cplate, 36);
    V.candle = cyl(0.011, 0.011, 1, std('#f6f2e6', { roughness: 0.5 }), 0, 0.5, 0, V.cplate, 24);
    V.wick = cyl(0.0008, 0.0008, 0.008, std('#2a2420'), 0, 0, 0, V.cplate, 6);
    V.cFlame = candleFlame(grp(0, 0, 0, V.cplate)); V.cFlameG = V.cFlame.parent;
    V.cL = new THREE.PointLight('#ffb35a', 0, 5, 1.6); V.cPlateL = V.cL; G.add(V.cL);
    V.drips = []; for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.CapsuleGeometry(0.0022, 0.02, 4, 8), std('#f3eee0', { roughness: 0.5 })); V.cplate.add(d); V.drips.push(d); }
    V.pool88 = cyl(0.02, 0.022, 0.002, std('#f3eee0', { roughness: 0.5 }), 0.012, 0.007, 0.004, V.cplate, 24);
    V.vapour = bubblePool(V.cplate, 12, 0.0016, '#ffd36a');
    { const mb = grp(0.16, T, -0.45, G); box(0.05, 0.016, 0.035, std('#c0392b'), 0, 0.008, 0, mb); const lt = label(0.05, 0.035, (c, w, h) => { c.fillStyle = '#c0392b'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c230'; c.fillRect(w * 0.1, h * 0.2, w * 0.8, h * 0.6); c.fillStyle = '#1a1a2e'; c.font = `bold ${Math.round(h * 0.4)}px Arial`; c.textAlign = 'center'; c.fillText('★', w / 2, h * 0.65); }, 128); plane(0.05, 0.035, texM(lt), mb, 0, 0.0165, 0, -Math.PI / 2); }
    /* a shelf on the wall: a small clay pot of চুন (white paste) and a glass jar of salt */
    box(0.9, 0.025, 0.2, wood, 0.6, 1.3, -1.08, G);
    V.chunPot = grp(0.4, 1.3125, -1.06, G); lathe([[0, 0], [0.035, 0], [0.05, 0.03], [0.04, 0.055], [0.045, 0.06]], std('#a5532e', { roughness: 0.9, side: THREE.DoubleSide }), V.chunPot, 24); cyl(0.038, 0.038, 0.005, std('#f7f6f0', { roughness: 1 }), 0, 0.05, 0, V.chunPot, 20);
    V.saltJar = grp(0.75, 1.3125, -1.06, G); { const gj = lathe([[0, 0], [0.035, 0], [0.036, 0.09], [0.028, 0.1]], glassM(), V.saltJar, 24); gj.renderOrder = 4; cyl(0.033, 0.033, 0.06, std('#f8f8f8', { roughness: 1 }), 0, 0.031, 0, V.saltJar, 20); cyl(0.03, 0.03, 0.012, std('#2f7fe0'), 0, 0.104, 0, V.saltJar, 20); }
    V.vTorch = grp(-0.3, T + 0.018, -0.45, G); { const b = cyl(0.016, 0.016, 0.16, std('#2a6fbf', { roughness: 0.4 }), 0, 0, 0, V.vTorch, 24); b.rotation.z = Math.PI / 2; const h = cyl(0.022, 0.016, 0.05, metal, 0, 0, 0, V.vTorch, 24); h.rotation.z = Math.PI / 2; h.position.x = -0.1; }
    V.vroomL = new THREE.PointLight('#9fb4e8', 0, 8, 1.2); V.vroomL.position.set(1.2, 2.4, 1.2); G.add(V.vroomL);
  }

  /* ================= L5: a city kitchen ================= */
  {
    const X = Q88.KIT, G = V.kit = grp(X), T = 0.88;
    const tile = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e9eef0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c3ccd0'; g.lineWidth = 4; for (let q = 0; q <= 256; q += 64) { g.beginPath(); g.moveTo(q, 0); g.lineTo(q, 256); g.stroke(); g.beginPath(); g.moveTo(0, q); g.lineTo(256, q); g.stroke(); } });
    tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(8, 3); plane(8, 3, texM(tile, { roughness: 0.4 }), G, 0, 1.5, -0.9);
    plane(8, 5, std('#bfa98a', { roughness: 0.9 }), G, 0, 0.001, 1.2, -Math.PI / 2);
    box(3.0, 0.04, 0.65, std('#3c3f44', { roughness: 0.3 }), 0, T - 0.02, -0.55, G); box(3.0, T - 0.04, 0.6, std('#d6c7ad', { roughness: 0.7 }), 0, (T - 0.04) / 2, -0.55, G);
    V.stove = grp(-0.3, T, -0.55, G); box(0.7, 0.08, 0.4, std('#2b2f36', { metalness: 0.4, roughness: 0.3 }), 0, 0.04, 0, V.stove); box(0.7, 0.004, 0.4, std('#111316', { roughness: 0.2, metalness: 0.5 }), 0, 0.082, 0, V.stove);
    V.burners = [-0.17, 0.17].map(x => { const b = grp(x, 0.085, -0.02, V.stove); cyl(0.05, 0.055, 0.012, std('#3a3a3a', { metalness: 0.6 }), 0, 0.006, 0, b, 24);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; box(0.1, 0.008, 0.008, std('#222'), 0.05 * Math.cos(a) * 0.7, 0.02, 0.05 * Math.sin(a) * 0.7, b).rotation.y = -a; }
      const fl = []; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, f = flame(grp(0.042 * Math.cos(a), 0.012, 0.042 * Math.sin(a), b), '#a8ccff', '#2e6bff'); f.scale.set(0.8, 0.7, 0.8); f.rotation.z = 0.3 * Math.cos(a); f.rotation.x = -0.3 * Math.sin(a); fl.push(f); } return { b, fl }; });
    for (let i = 0; i < 2; i++) { const k = cyl(0.015, 0.015, 0.02, std('#c9ccd1', { metalness: 0.7 }), -0.2 + i * 0.4, 0.04, 0.205, V.stove, 16); k.rotation.x = Math.PI / 2; }
    V.pot = grp(0.17, 0.1, -0.02, V.stove); lathe([[0, 0], [0.11, 0], [0.115, 0.13], [0.12, 0.135]], std('#c9ccd1', { metalness: 0.85, roughness: 0.25, side: THREE.DoubleSide }), V.pot, 36); cyl(0.11, 0.11, 0.004, std('#f3efe3', { roughness: 0.6 }), 0, 0.1, 0, V.pot, 32);
    V.potSteam = bubblePool(V.pot, 12, 0.012, '#ffffff');
    V.kGlass = grp(0.55, T, -0.5, G); { const gl = lathe([[0, 0], [0.032, 0], [0.036, 0.1]], glassM(), V.kGlass, 32); gl.renderOrder = 4; }
    V.kLiq = cyl(0.033, 0.031, 1, liqM('#f4eebc'), 0, 0.5, 0, V.kGlass, 32); V.kLiq.renderOrder = 3; V.kFoam = cyl(0.034, 0.034, 0.006, std('#fbfaf2', { roughness: 0.9 }), 0, 0.05, 0, V.kGlass, 32);
    V.kSoda = grains(grp(0, 0.002, 0, V.kGlass), 120, '#fbfbf7', 0.0022, 0.022, 0.008, 71);
    V.kBub = bubblePool(V.kGlass, 30, 0.002); V.kTh = thermo(V.kGlass); V.kTh.g.position.set(0.018, 0.003, -0.01); V.kTh.g.rotation.z = -0.2;
    V.lemon = grp(0.75, T, -0.45, G); { const l = sph(0.03, std('#c9d64a', { roughness: 0.6 }), V.lemon, 0, 0.02, 0, 24); l.scale.set(1.25, 0.8, 1); const h = cyl(0.029, 0.029, 0.004, std('#eef2a6', { roughness: 0.7 }), 0.05, 0.004, 0.03, V.lemon, 24); void h; }
    V.sodaBox = grp(0.3, T, -0.62, G); { box(0.06, 0.1, 0.035, std('#e8432e'), 0, 0.05, 0, V.sodaBox); const lt = label(0.06, 0.1, (c, w, h) => { c.fillStyle = '#e8432e'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.fillRect(0, h * 0.35, w, h * 0.3); c.fillStyle = '#c0392b'; c.textAlign = 'center'; c.font = `bold ${Math.round(h * 0.13)}px Arial`; c.fillText('SODA', w / 2, h * 0.55); }, 128); plane(0.06, 0.1, texM(lt), V.sodaBox, 0, 0.05, 0.0176); }
    V.spoonK = grp(0, 0, 0, G); { const s = cyl(0.0025, 0.0025, 0.12, metal, 0, 0, 0, V.spoonK, 8); s.rotation.z = Math.PI / 2; s.position.x = 0.06; const bw = sph(0.012, metal, V.spoonK, 0, 0, 0, 14); bw.scale.y = 0.35; }
    /* three pots of three metals on the counter (2ক): an iron কড়াই, a copper কলসি, an aluminium হাঁড়ি */
    V.pots3 = grp(0.6, T, -0.6, G);
    { const k = grp(-0.55, 0, 0, V.pots3); lathe([[0, 0.0], [0.08, 0.005], [0.16, 0.05], [0.18, 0.085], [0.185, 0.09]], std('#2e2f31', { metalness: 0.6, roughness: 0.55, side: THREE.DoubleSide }), k, 40);
      [-1, 1].forEach(sg => { const h = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.007, 8, 16, Math.PI), std('#2e2f31', { metalness: 0.6 })); h.position.set(sg * 0.2, 0.08, 0); h.rotation.y = sg > 0 ? 0 : Math.PI; h.rotation.x = Math.PI / 2; k.add(h); }); k.position.y = 0.01; }
    { const c = grp(-0.05, 0, 0, V.pots3); lathe([[0, 0], [0.07, 0.01], [0.13, 0.1], [0.12, 0.19], [0.06, 0.25], [0.05, 0.28], [0.065, 0.3]], std('#c46a3a', { metalness: 0.85, roughness: 0.3, side: THREE.DoubleSide }), c, 40); }
    { const a = grp(0.42, 0, 0, V.pots3); lathe([[0, 0], [0.11, 0], [0.12, 0.15], [0.13, 0.155]], std('#cfd3d8', { metalness: 0.85, roughness: 0.25, side: THREE.DoubleSide }), a, 40); const lid = cyl(0.125, 0.12, 0.012, std('#cfd3d8', { metalness: 0.85, roughness: 0.25 }), 0, 0.162, 0, a, 40); void lid; sph(0.015, std('#1a1a1a'), a, 0, 0.18, 0, 12); }
    V.kitL = new THREE.PointLight('#fff4e0', 0, 6, 1.5); V.kitL.position.set(0.2, 2.2, 0.8); G.add(V.kitL);
  }

  /* ================= L6: the village yard: a bucket of lime for চুনকাম, a mug pouring; a clay চুলা with firewood ================= */
  {
    const X = Q88.YARD, G = V.yard88 = grp(X + 2.2, 0, 1.6);
    V.bucket88 = grp(0, 0, 0, G); lathe([[0, 0], [0.13, 0], [0.16, 0.3], [0.165, 0.305]], std('#3f7fbf', { roughness: 0.4, side: THREE.DoubleSide }), V.bucket88, 36);
    { const h = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.004, 8, 30, Math.PI), metal); h.position.y = 0.3; V.bucket88.add(h); }
    V.limeLumps = grp(0, 0.01, 0, V.bucket88); for (let i = 0; i < 16; i++) { const l = new THREE.Mesh(new THREE.IcosahedronGeometry(0.025 + 0.015 * rnd(), 0), std('#f4f2ea', { roughness: 1, flatShading: true })); const a = rnd() * 6.28, d = 0.09 * Math.sqrt(rnd()); l.position.set(d * Math.cos(a), 0.02 + rnd() * 0.05, d * Math.sin(a)); V.limeLumps.add(l); }
    V.bWater = cyl(0.14, 0.13, 1, liqM('#e9ece6'), 0, 0.5, 0, V.bucket88, 32); V.bWater.renderOrder = 3;
    V.bSteam = bubblePool(V.bucket88, 22, 0.03, '#ffffff'); V.bBub = bubblePool(V.bucket88, 18, 0.008, '#ffffff');
    V.bTh = thermo(V.bucket88); V.bTh.g.position.set(0.1, 0.05, -0.05); V.bTh.g.scale.setScalar(1.6); V.bTh.g.rotation.z = -0.25;
    V.mug = grp(-0.25, 0.55, 0, G); lathe([[0, 0], [0.055, 0], [0.06, 0.14]], std('#c0392b', { roughness: 0.4, side: THREE.DoubleSide }), V.mug, 28); V.mugW = cyl(0.054, 0.052, 1, liqM('#cfe3ee'), 0, 0.5, 0, V.mug, 24);
    { const h = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 8, 20, Math.PI), std('#c0392b')); h.rotation.z = -Math.PI / 2; h.position.set(-0.06, 0.07, 0); V.mug.add(h); }
    V.stream = []; for (let i = 0; i < 26; i++) { const s = sph(0.008, liqM('#cfe3ee'), G, 0, 0, 0, 8); s.visible = false; V.stream.push(s); }
    /* the clay চুলা: a ring of clay with a mouth, firewood in it, flames */
    V.chula = grp(-1.5, 0, -0.6, G); { const cm = std('#9a5a36', { roughness: 1 }); const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.26, 0.24, 32, 1, true, 0.5, Math.PI * 2 - 1.0), std('#9a5a36', { roughness: 1, side: THREE.DoubleSide })); ring.position.y = 0.12; V.chula.add(ring); void cm;
      for (let i = 0; i < 4; i++) { const w = cyl(0.025, 0.03, 0.5, std('#6b4a2c', { roughness: 1 }), 0, 0, 0, V.chula, 10); w.rotation.z = Math.PI / 2 - 0.15; w.rotation.y = -0.2 + i * 0.13; w.position.set(0.15, 0.05 + 0.02 * (i % 2), -0.03 + 0.02 * i); }
      V.fire = []; for (let i = 0; i < 9; i++) { const f = candleFlame(grp((rnd() - 0.5) * 0.12, 0.06, (rnd() - 0.5) * 0.12, V.chula)); f.scale.setScalar(4 + 3 * rnd()); V.fire.push(f); }
      V.fireL = new THREE.PointLight('#ff9a40', 0, 3, 1.6); V.fireL.position.set(0, 0.3, 0); V.chula.add(V.fireL); }
    G.visible = false;
  }

  /* ================= L7: under water ================= */
  {
    const X = Q88.SEA, G = V.sea = grp(X);
    plane(40, 40, std('#c9b98a', { roughness: 1 }), G, 0, 0.001, 0, -Math.PI / 2);
    for (let i = 0; i < 30; i++) { const r = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1 + 0.25 * rnd(), 0), std('#7c7466', { roughness: 1, flatShading: true })); r.position.set((rnd() - 0.5) * 10, 0.05, -2 - rnd() * 8); G.add(r); }
    V.cyl88 = grp(0, 0.7, 0, G); { const c = cyl(0.09, 0.09, 0.6, std('#f2c230', { roughness: 0.35, metalness: 0.3 }), 0, 0, 0, V.cyl88, 32); void c; sph(0.09, std('#f2c230', { roughness: 0.35, metalness: 0.3 }), V.cyl88, 0, 0.3, 0, 24); sph(0.09, std('#f2c230', { roughness: 0.35, metalness: 0.3 }), V.cyl88, 0, -0.3, 0, 24);
      cyl(0.025, 0.025, 0.06, metal, 0, 0.41, 0, V.cyl88, 16); const v = cyl(0.03, 0.03, 0.02, std('#1a1a1a'), 0, 0.45, 0, V.cyl88, 16); void v;
      const lt = label(0.2, 0.12, (c, w, h) => { c.fillStyle = '#1f6b2e'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `bold ${Math.round(h * 0.55)}px Arial`; c.fillText('O₂', w / 2, h * 0.72); }, 256);
      const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.0905, 0.0905, 0.12, 32, 1, true, -0.6, 1.2), texM(lt)); V.cyl88.add(lb); }
    V.seaBub = bubblePool(G, 30, 0.02, '#e8f7ff');
    V.seaL = new THREE.PointLight('#7fd0ff', 0, 12, 1.2); V.seaL.position.set(1, 4, 3); G.add(V.seaL);
  }

  V.all88 = [V.lab, V.desk, V.stu, V.vroom, V.kit, V.sea];
};

/* the frame hook: q = o.v88 = {lab, desk, mol, vroom, kit, yard, sea}; every place is hidden unless named */
frameV3 = function (o) {
  _f88(o);
  const V = V88, q = o.v88 || {};
  V.lab.visible = !!q.lab; V.desk.visible = !!q.desk; V.stu.visible = !!q.mol; V.vroom.visible = !!q.vroom; V.kit.visible = !!q.kit; V.sea.visible = !!q.sea; V.yard88.visible = !!q.yard;
  const L = (l, on, i) => { l.intensity = on ? i : 0; };
  L(V.labL, q.lab, 1.0); L(V.labL2, q.lab, 0.45); L(V.deskL, q.desk, 0.9); L(V.stuL, q.mol, 1.4); L(V.stuL2, q.mol, 0.7); L(V.kitL, q.kit, 0.9); L(V.seaL, q.sea, 1.4);
  if (V.skySave88 === undefined) V.skySave88 = V.scene.background;
  V.scene.background = q.sea ? new THREE.Color('#0d4f73') : q.mol ? new THREE.Color(q.mol.light ? '#efe7d4' : '#0f1b3d') : (q.vroom ? new THREE.Color('#05070d') : V.skySave88);
  if (q.mol) { V.stuWall.material.color.set(q.mol.light ? '#efe7d4' : '#16234a'); V.stuFloor.material.color.set(q.mol.light ? '#e2d6bd' : '#1d2c5a'); V.disc.material.color.set(q.mol.light ? '#cdbd9c' : '#2a3d78'); V.disc.visible = q.mol.disc !== false; }
  if (V.scene.fog !== undefined) { if (q.sea) { V.fogSave = V.fogSave === undefined ? V.scene.fog : V.fogSave; V.scene.fog = new THREE.Fog('#0d4f73', 2, 14); } else if (V.fogSave !== undefined) { V.scene.fog = V.fogSave; } }
  if (q.vroom || q.sea || q.mol) { if (V.sun) V.sun.intensity = q.mol ? 0.25 : 0.05; if (V.hemi) V.hemi.intensity = q.mol ? 0.35 : (q.vroom ? 0.06 : 0.35); }

  /* ---------- the lab: q.lab = {show: [...names], ...state} ---------- */
  if (q.lab) {
    const s = new Set(q.lab.show || []), on = (m, k) => { m.visible = s.has(k); return m.visible; };
    on(V.scale, 'scale'); V.scaleFe.visible = (q.lab.scaleFe || 0) > 0; V.scaleS.visible = (q.lab.scaleS || 0) > 0;
    on(V.mortar, 'mortar'); V.mortarMix.visible = !!q.lab.mortarMix; V.pestle.rotation.set(0.35 * Math.sin(q.lab.grind || 0), 0, 0.35 * Math.cos(q.lab.grind || 0)); V.pestle.position.set(0.01 * Math.sin(q.lab.grind || 0), 0.03, 0.01 * Math.cos(q.lab.grind || 0));
    on(V.paper, 'paper'); on(V.magnet, 'magnet'); on(V.fes, 'fes');
    if (s.has('paper')) { const mx = q.lab.magX || 0, my = q.lab.magY === undefined ? 0.03 : q.lab.magY; V.magnet.position.set(-0.4 + mx, Q88.BENCH + my, 0.05); V.magnet.visible = s.has('magnet'); V.pulled.visible = !!q.lab.pulled; V.mixFe.visible = !q.lab.pulled; V.pulledG.position.set(mx, my - 0.012, 0); V.pulledG.scale.set(1, -1, 1); V.mixFe.visible = !q.lab.onlyS && !q.lab.pulled; V.mixS.visible = true;
      if (q.lab.fesOnPaper) { V.fes.position.set(-0.4 + (q.lab.fesX || 0), Q88.BENCH + 0.012, 0.05); V.mixFe.visible = V.mixS.visible = V.pulled.visible = false; } else V.fes.position.set(-0.32, Q88.BENCH + 0.012, 0.05); }
    /* stand 1 and tube 1: tilt (radians), content: 'mix' | 'glow' | 'fes' | 'lime'; cork and delivery for চিত্র ৮.১ */
    on(V.st1.g, 'st1'); V.st1.cl.position.y = q.lab.jaw1 === undefined ? 0.15 : q.lab.jaw1; V.tt1.g.rotation.z = q.lab.tilt1 || 0; V.tt1fill.visible = q.lab.tt1 === 'mix' || q.lab.tt1 === 'fes'; V.tt1fill.material.color.set(q.lab.tt1 === 'fes' ? '#4a4844' : '#7d7650');
    V.tt1glow.visible = !!q.lab.glow; if (V.tt1glow.visible) V.tt1glow.material.opacity = 0.35 + 0.55 * q.lab.glow; V.lumps.visible = q.lab.tt1 === 'lime'; V.cork.visible = !!q.lab.cork;
    on(V.lamp, 'lamp'); V.lampF.visible = !!q.lab.lampOn; if (q.lab.lampPos) V.lamp.position.set(q.lab.lampPos[0], Q88.BENCH, q.lab.lampPos[1]); else V.lamp.position.set(0.21, Q88.BENCH, -0.05);
    on(V.bun, 'bun'); V.bunF.visible = !!q.lab.bunOn; if (q.lab.bunPos) V.bun.position.set(q.lab.bunPos[0], Q88.BENCH, q.lab.bunPos[1]); else V.bun.position.set(0.6, Q88.BENCH, -0.05);
    on(V.st2.g, 'st2'); V.spoon.visible = s.has('spoon'); V.tongs.visible = s.has('tongs');
    if (V.spoon.visible) { const m = q.lab.melt || 0; V.sulf.material.color.set(m > 0.3 ? '#d98a1a' : '#f0cf2a'); V.sulf.scale.set(1 + 0.2 * m, 0.45 - 0.2 * m, 1 + 0.2 * m); V.sulfF.visible = !!q.lab.sulfBurn; if (V.sulfF.visible) V.sulfF.scale.set(1.3 * q.lab.sulfBurn, 1.2 * q.lab.sulfBurn, 1.3 * q.lab.sulfBurn); }
    if (V.tongs.visible) { const b = q.lab.mgBurn || 0, left = q.lab.mgLeft === undefined ? 1 : q.lab.mgLeft; V.rib.scale.x = Math.max(0.01, left); V.rib.position.x = 0.23 + 0.04 * left; V.rib.visible = left > 0.02; V.mgAsh.visible = left < 0.98;
      V.mgGlow.visible = b > 0; V.mgGlow.scale.setScalar(0.4 + 1.2 * b); V.mgGlow.position.x = 0.23 + 0.08 * left; V.mgL.intensity = 9 * b; V.mgL.position.x = V.mgGlow.position.x; }
    else V.mgL.intensity = 0;
    on(V.rack, 'rack'); if (s.has('rack')) { const c = new THREE.Color('#2f7fe0').lerp(new THREE.Color('#9fd18a'), q.lab.cuso4 || 0); V.tt2.set('#' + c.getHexString(), q.lab.tt2lev === undefined ? 0.28 : q.lab.tt2lev, 0.7 + 0.1 * (q.lab.cuso4 || 0)); V.tt2Fe.visible = !!q.lab.tt2Fe; V.tt2Cu.visible = (q.lab.cu || 0) > 0; V.tt2Cu.scale.setScalar(0.3 + 0.7 * (q.lab.cu || 0)); V.tt2.g.rotation.z = q.lab.shake ? 0.08 * Math.sin(q.lab.shake) : 0; }
    on(V.st3, 'st3'); if (s.has('st3')) { const m = q.lab.milky || 0; V.tt3.set('#' + new THREE.Color('#e6f2f7').lerp(new THREE.Color('#f3f3ee'), m).getHexString(), 0.35, 0.35 + 0.6 * m); }
    if (s.has('deliv')) { if (!V.deliv) { V.st1.g.updateMatrixWorld(true); const m = new THREE.Vector3(0, 0.16, 0); V.tt1.g.localToWorld(m); V.lab.worldToLocal(m); const end = V.st3.position.clone().add(new THREE.Vector3(0, 0.03, 0));
        V.deliv = (function () { const pts = [m, m.clone().add(new THREE.Vector3(0.03, 0.05, 0)), new THREE.Vector3(end.x - 0.02, end.y + 0.24, end.z), new THREE.Vector3(end.x, end.y + 0.2, end.z), new THREE.Vector3(end.x, end.y, end.z)];
          const cv = new THREE.CatmullRomCurve3(pts); const t = new THREE.Mesh(new THREE.TubeGeometry(cv, 64, 0.0025, 8, false), new THREE.MeshStandardMaterial({ color: '#e8f4fa', transparent: true, opacity: 0.5, roughness: 0.05, depthWrite: false })); t.renderOrder = 4; V.lab.add(t); return t; })(); }
      V.deliv.visible = true; } else if (V.deliv) V.deliv.visible = false;
    V.bub3.forEach((b, i) => { const n = q.lab.bub3; b.visible = n !== undefined && s.has('st3'); if (!b.visible) return; const u = ((n * 0.9 + i / V.bub3.length) % 1); b.position.set(0.003 * Math.sin(i * 2.1), 0.012 + 0.04 * u, 0.003 * Math.cos(i * 1.3)); });
    on(V.bk.g, 'beaker'); if (s.has('beaker')) { V.bk.set(q.lab.bkColor || '#dfe9ee', q.lab.bkLev || 0, q.lab.bkOp || 0.72); V.bkTh.set(q.lab.bkT === undefined ? 25 : q.lab.bkT); V.bkTh.g.visible = q.lab.bkTh !== false; V.bkPowder.visible = q.lab.powder !== false && (q.lab.powder || 0) > 0; if (V.bkPowder.visible) V.bkPowder.scale.set(1, q.lab.powder, 1);
      V.steamBk.forEach((b, i) => { const st = q.lab.steam || 0; b.visible = st > 0; if (!b.visible) return; const u = ((q.lab.t || 0) * 0.35 + i / V.steamBk.length) % 1; b.position.set(0.02 * Math.sin(i * 1.7 + u * 3), 0.1 + 0.12 * u, 0.02 * Math.cos(i * 2.3)); b.material.opacity = 0.35 * st * (1 - u); b.scale.setScalar(1 + 2 * u); }); }
    on(V.dropper, 'dropper'); on(V.dropStand, 'dropper'); if (s.has('dropper')) { V.dropper.position.set(-0.15, Q88.BENCH + 0.17, -0.05); const dp = q.lab.drop; V.drop.visible = dp !== undefined && dp >= 0; if (V.drop.visible) { const y = Q88.BENCH + 0.13 - 0.5 * 9.8 * dp * dp; V.drop.position.set(-0.15, Math.max(Q88.BENCH + 0.01 + (q.lab.bkLev || 0) * 0.095, y), -0.05); } } else V.drop.visible = false;
    on(V.nh, 'nh'); if (s.has('nh')) V.smoke.forEach((b, i) => { const sm = q.lab.smoke || 0; b.visible = sm > 0; if (!b.visible) return; const u = ((q.lab.t || 0) * 0.25 + i / V.smoke.length) % 1; b.position.set(-0.03 + 0.06 * ((i * 0.37) % 1), 0.15 + 0.1 * u, 0.02 * Math.sin(i * 1.9)); b.material.opacity = 0.5 * sm * (1 - 0.6 * u); b.scale.setScalar(1 + 1.5 * u); });
    on(V.circ, 'circ'); { const lit = q.lab.lit || 0; V.fil.material.emissiveIntensity = 3 * lit; V.bulbGlow.visible = s.has('circ') && lit > 0; V.bulbGlow.material.opacity = 0.6 * lit; V.bulbL.intensity = s.has('circ') ? 1.2 * lit : 0; }
    on(V.ely, 'ely'); if (s.has('ely')) { const bb = q.lab.elyBub; const fill = (pool, x) => pool.forEach((b, i) => { b.visible = bb !== undefined; if (!b.visible) return; const u = ((bb * 0.6 + i / pool.length) % 1); b.position.set(x + 0.009 * Math.sin(i * 2.7), 0.01 + 0.09 * u, 0.008 * Math.cos(i * 1.9)); }); fill(V.bubA, -0.065); fill(V.bubC, 0.065); }
    on(V.two, 'two'); V.twoBulbs.forEach((b, i) => { const lit = i === 0 ? (q.lab.twoLit || 0) : 0; b.gl.visible = s.has('two') && lit > 0; b.gl.material.opacity = 0.6 * lit; b.ll.intensity = s.has('two') ? lit : 0; });
    on(V.big, 'big'); if (s.has('big')) { const cut = q.lab.cut || 0; V.bigWhole.visible = cut < 0.02; V.bigJacket.visible = V.bigCut.visible = cut >= 0.02; V.big.rotation.y = q.lab.bigRy || 0; }
  } else { V.mgL.intensity = 0; V.bulbL.intensity = 0; V.twoBulbs.forEach(b => b.ll.intensity = 0); }

  /* ---------- the study room: q.desk = {write: 0..3 letters of H₂O, glass, kit, gadg, model: [...]} ---------- */
  if (q.desk) { V.kPage.material.map = V.pages[Math.max(0, Math.min(3, q.desk.write || 0))]; V.kPage.material.needsUpdate = true; V.khata.visible = q.desk.khata !== false; V.glassW.visible = q.desk.glass !== false;
    V.bowlC.visible = V.bowlP.visible = V.picks.visible = !!q.desk.kit; V.gadg.visible = !!q.desk.gadg;
    if (!V.kitBuilt && typeof MG88 !== 'undefined') { V.buildKit(); V.kitBuilt = true; }
    Object.entries(V.kitModels || {}).forEach(([nm, m]) => { const st = (q.desk.models || {})[nm]; m.g.visible = !!st; if (!st) return; const [x, z, k, ry = 0] = st; m.g.position.set(x, 0.775 + 0.03, z); m.g.rotation.y = ry;
      const n = m.picks.length; m.picks.forEach((p, i) => p.visible = k * 2 * n > i + 0.5); m.peas.forEach((p, i) => p.visible = (k - 0.5) * 2 * n > i + 0.5); }); }

  /* ---------- the studio: q.mol = {atoms: [[el, x, y, z, o]], bonds: [[i, j, o]], hands: [[i, dx, dy, dz, o]]} (local metres) ---------- */
  if (q.mol) { const used = {}; Object.values(V.pool).forEach(P => P.forEach(m => m.visible = false)); V.bondPool.forEach(m => m.visible = false); V.handPool.forEach(m => m.visible = false);
    const A = q.mol.atoms || [], pos = [];
    A.forEach(([el, x, y, z, op = 1, sc = 1]) => { const i = used[el] = (used[el] || 0); used[el]++; const m = V.atomMesh(el, i); m.visible = op > 0.02; m.position.set(x, y, z); m.scale.setScalar(sc); pos.push(new THREE.Vector3(x, y, z)); });
    (q.mol.bonds || []).forEach((bd, n) => { const m = V.bondMesh(n); let a, b, op; if (bd[0] === 'p') { a = new THREE.Vector3(...bd[1]); b = new THREE.Vector3(...bd[2]); op = bd[3] === undefined ? 1 : bd[3]; } else { a = pos[bd[0]]; b = pos[bd[1]]; op = bd[2] === undefined ? 1 : bd[2]; } if (op <= 0.02 || !a || !b) return; m.visible = true; const d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); });
    (q.mol.hands || []).forEach(([i, dx, dy, dz, op = 1], n) => { const m = V.handMesh(n); if (op <= 0.02 || !pos[i]) return; m.visible = true; const d = new THREE.Vector3(dx, dy, dz).normalize(), r = EL88[A[i][0]].r * (A[i][5] || 1); m.position.copy(pos[i]).add(d.clone().multiplyScalar(r + 0.05)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); m.scale.setScalar(op < 1 ? 0.5 + 0.5 * op : 1); });
    V.molG.rotation.y = q.mol.ry || 0; V.molG.position.set(q.mol.x || 0, q.mol.y || 0, q.mol.z || 0); }

  /* ---------- the village room: q.vroom = {h: candle height (m), lit, t, drips 0..1, vapour, shelf, torch} ---------- */
  if (q.vroom) { const h = q.vroom.h === undefined ? 0.12 : q.vroom.h, lit = q.vroom.lit !== false && q.vroom.lit !== 0;
    V.candle.scale.y = h; V.candle.position.y = 0.006 + h / 2; V.wick.position.y = 0.006 + h + 0.004; V.cFlameG.position.y = 0.006 + h + 0.006; V.cFlame.visible = lit;
    const fl = 1 + 0.06 * Math.sin((q.vroom.t || 0) * 13) + 0.04 * Math.sin((q.vroom.t || 0) * 7.3); V.cFlame.scale.set(1, fl, 1);
    const wp = V.cplate.getWorldPosition(new THREE.Vector3()); V.cL.position.set(wp.x, wp.y + h + 0.03, wp.z); V.cL.intensity = lit ? 1.5 * fl : 0;
    const dr = q.vroom.drips || 0; V.drips.forEach((d, i) => { const a = i * 1.7 + 0.4; d.visible = dr > 0; d.position.set(0.0115 * Math.cos(a), 0.006 + h - 0.015 - dr * (0.02 + 0.015 * i), 0.0115 * Math.sin(a)); });
    V.pool88.visible = dr > 0.3; V.pool88.scale.set(0.4 + 0.6 * dr, 1, 0.4 + 0.6 * dr);
    V.vapour.forEach((b, i) => { const vv = q.vroom.vapour || 0; b.visible = vv > 0; if (!b.visible) return; const u = ((q.vroom.t || 0) * 0.8 + i / V.vapour.length) % 1; b.position.set(0.0012 * Math.sin(i * 2.1), 0.006 + h + 0.002 + 0.022 * u, 0.0012 * Math.cos(i * 1.4)); b.material.opacity = 0.9 * vv * (1 - u); b.scale.setScalar(1 - 0.6 * u); });
    V.chunPot.visible = V.saltJar.visible = q.vroom.shelf !== false; V.vTorch.visible = !!q.vroom.torch; V.vroomL.intensity = q.vroom.amb || 0.12; }
  else { V.cL.intensity = 0; V.vroomL.intensity = 0; }

  /* ---------- the kitchen: q.kit = {flames: 0..1, glass: {soda, lev, foam, bub, T}, spoon: [x,y,z,tilt]} ---------- */
  if (q.kit) { const fl = q.kit.flames || 0; V.burners.forEach((b, j) => b.fl.forEach((f, i) => { f.visible = fl > 0 && (j === 0 || q.kit.both); f.scale.set(0.8, 0.7 * fl * (1 + 0.1 * Math.sin((q.kit.t || 0) * 9 + i)), 0.8); }));
    V.pot.visible = q.kit.pot !== false; V.pots3.visible = !!q.kit.pots3; V.potSteam.forEach((b, i) => { b.visible = !!q.kit.steam && V.pot.visible; if (!b.visible) return; const u = ((q.kit.t || 0) * 0.3 + i / V.potSteam.length) % 1; b.position.set(0.05 * Math.sin(i * 2.2), 0.14 + 0.25 * u, 0.05 * Math.cos(i * 1.6)); b.material.opacity = 0.35 * (1 - u); b.scale.setScalar(1 + 2 * u); });
    const g = q.kit.glass; V.kGlass.visible = V.lemon.visible = V.sodaBox.visible = !!g;
    if (g) { V.kSoda.visible = (g.soda || 0) > 0; V.kSoda.scale.set(1, g.soda || 0.01, 1); const lv = g.lev || 0; V.kLiq.visible = lv > 0.002; V.kLiq.scale.y = Math.max(0.0001, lv); V.kLiq.position.y = lv / 2 + 0.002; V.kFoam.visible = (g.foam || 0) > 0; V.kFoam.position.y = lv + 0.003 + 0.02 * (g.foam || 0); V.kFoam.scale.y = 1 + 3 * (g.foam || 0);
      V.kBub.forEach((b, i) => { b.visible = (g.bub || 0) > 0 && lv > 0.003; if (!b.visible) return; const u = ((q.kit.t || 0) * 1.2 + i / V.kBub.length) % 1; b.position.set(0.022 * Math.sin(i * 2.4), 0.004 + lv * u, 0.022 * Math.cos(i * 1.7)); b.material.opacity = 0.6 * g.bub; });
      V.kTh.g.visible = g.T !== undefined; V.kTh.set(g.T === undefined ? 25 : g.T); }
    V.spoonK.visible = !!q.kit.spoon; if (q.kit.spoon) { const [x, y, z, a] = q.kit.spoon; V.spoonK.position.set(x, y, z); V.spoonK.rotation.z = a || 0; } }

  /* ---------- the yard: q.yard = {pour: s since the pour began (or undefined), water: level m, T, steam 0..1, boil 0..1, fire, t} ---------- */
  if (q.yard) { const t = q.yard.t || 0;
    V.chula.visible = !!q.yard.fire; V.fire.forEach((f, i) => { f.visible = !!q.yard.fire; f.scale.y = (4 + 3 * ((i * 0.37) % 1)) * (1 + 0.15 * Math.sin(t * 9 + i * 2)); }); V.fireL.intensity = q.yard.fire ? 1.6 : 0;
    V.bucket88.visible = q.yard.bucket !== false; const wl = q.yard.water || 0; V.bWater.visible = wl > 0.005; V.bWater.scale.y = Math.max(0.0001, wl); V.bWater.position.y = wl / 2 + 0.01;
    V.bTh.g.visible = q.yard.T !== undefined; V.bTh.set(q.yard.T || 25);
    V.bSteam.forEach((b, i) => { const st = q.yard.steam || 0; b.visible = st > 0; if (!b.visible) return; const u = (t * 0.35 + i / V.bSteam.length) % 1; b.position.set(0.1 * Math.sin(i * 2.4 + u), 0.3 + 0.6 * u, 0.1 * Math.cos(i * 1.7)); b.material.opacity = 0.45 * st * (1 - u); b.scale.setScalar(1 + 2.5 * u); });
    V.bBub.forEach((b, i) => { const bo = q.yard.boil || 0; b.visible = bo > 0 && wl > 0.02; if (!b.visible) return; const u = (t * 1.5 + i / V.bBub.length) % 1; b.position.set(0.1 * Math.sin(i * 2.9), 0.01 + wl * u, 0.1 * Math.cos(i * 1.3)); b.material.opacity = 0.6 * bo; });
    /* the mug tips by itself to 115°; the stream leaves its lip with v₀ = 0.6 m/s sideways and falls as y = ½gt² into the bucket */
    V.mug.visible = q.yard.pour !== undefined; V.stream.forEach(s => s.visible = false);
    if (V.mug.visible) { const tp = Math.max(0, q.yard.pour), tilt = Math.min(1, tp / 1.2) * 2.0; V.mug.rotation.z = -tilt; V.mugW.visible = tp < 6; V.mugW.scale.y = Math.max(0.0001, 0.1 * Math.max(0, 1 - tp / 6)); V.mugW.position.y = V.mugW.scale.y / 2 + 0.003;
      if (tp > 1.0 && tp < 6) { const lip = new THREE.Vector3(0.06 * Math.cos(-tilt) - 0.14 * Math.sin(-tilt), 0.06 * Math.sin(-tilt) + 0.14 * Math.cos(-tilt), 0); lip.add(V.mug.position); const v0 = 0.6;
        V.stream.forEach((s, i) => { const tt = i * 0.018; const y = lip.y - 0.5 * 9.8 * tt * tt; if (y < wl + 0.02) return; s.visible = true; s.position.set(lip.x + v0 * tt, y, 0); s.scale.set(1 - 0.02 * i, 1 + 0.15 * i, 1 - 0.02 * i); }); } } }

  /* ---------- under water ---------- */
  if (q.sea) { const t = q.sea.t || 0; V.seaBub.forEach((b, i) => { const u = (t * 0.25 + i / V.seaBub.length) % 1; b.visible = true; b.position.set(0.05 * Math.sin(i * 2.3 + u * 6), 1.2 + 3.5 * u, 0.05 * Math.cos(i * 1.7)); b.scale.setScalar(0.4 + 1.2 * u * ((i % 3) / 2 + 0.5)); }); }
};

/* cameras of these places: level (upright things stay upright), near 1 cm */
const CV88 = {};
['LAB', 'DESK', 'STU', 'VROOM', 'KIT', 'YARD', 'SEA'].forEach(k => { CV88[k.toLowerCase()] = (pos, look, fov = 40, lvl = true) => ({ pos: [Q88[k] + pos[0], pos[1], pos[2]], look: [Q88[k] + look[0], look[1], look[2]], fov, level: lvl, near: 0.01 }); });
