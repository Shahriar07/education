/* Class 8 chapter 5 video 1: the other places, through the same hooks (buildV3 / frameV3). Metres. Shown only when o.v85b has their key.
   STU (x 15100) a studio table: the five stages of the life cycle (২ক), a twig in a bottle (২খ), gibberellin vials and seeds (৩খ).
   DBX (x 15200) a dim lab bench: a cardboard box open towards us, a hole in its left side and a desk lamp, coleoptiles in a pot (৩ক).
   KIT (x 15300) a city kitchen counter with a hand of bananas that ripens (৩গ).
   LAB (x 15400) a school lab with a grill window: the bottle, nutrient solution, cork and seedling of চিত্র ৫.১ (৫ক-৫গ).
   DRK (x 15500) a dark store room with a narrow gap in its wall, a seedling in a pot on the floor (৭গ).
   In the village yard (x 840): a branch hanging into the frame (৩গ, ৭খ), a bean trellis (শিমের মাচা, ৬খ), nursery cuttings (৭ক), a banana stall (৭খ).
   Plants (rule 04): only the parts the lesson needs: stems, leaves, roots, buds, flowers, fruit; never a whole tree.
   Small openings (the box hole, the gap): the sun's shadow box is tightened round the place (q.light), so the light patch is sharp. */
const Q85B = { STU: 15100, DBX: 15200, KIT: 15300, LAB: 15400, DRK: 15500, VIL: 840 };
PSRC.beak851 = { r: 0.068, b: 0.004, H: 0.17, lipR: 0.071 };   /* a 2.4 litre lab beaker for the nutrient solution (pour3.js) */
let V85B = null;
const _b85b = buildV3, _f85b = frameV3;

buildV3 = function (k) {
  _b85b(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const V = V85B = {}, { v, rod, at, sstep, pothosTex, ovalTex, leafMat, blade, aimBlade, setTaper, setTube, pot } = PL85;
  const add = (m, p, x = 0, y = 0, z = 0, sh = true) => { m.position.set(x, y, z); m.castShadow = sh; m.receiveShadow = true; p.add(m); return m; };
  const tube = (p, m) => { const t = new THREE.Mesh(new THREE.BufferGeometry(), m); t.castShadow = true; t.receiveShadow = true; p.add(t); return t; };
  const glassM = new THREE.MeshStandardMaterial({ color: '#e4f2f6', transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.1, side: THREE.DoubleSide, depthWrite: false });
  const waterM = new THREE.MeshStandardMaterial({ color: '#bfe2ef', transparent: true, opacity: 0.5, roughness: 0.1, depthWrite: false });
  const stemM = new THREE.MeshStandardMaterial({ color: '#5f8f2e', roughness: 0.6 }), rootM = new THREE.MeshStandardMaterial({ color: '#efe6cf', roughness: 0.7 });
  const LMg = leafMat(ovalTex('#2e7d32', '#5cab4e', 0.36, 6)), LMy = leafMat(ovalTex('#b8901c', '#e3c440', 0.36, 6, 0.0)), LMm = leafMat(ovalTex('#1f5e24', '#3f8a3a', 0.2, 9));
  const LMmy = leafMat(ovalTex('#c09420', '#e9cf4e', 0.2, 9)), LMb = leafMat(ovalTex('#2f6e2a', '#56a046', 0.42, 5));
  V.LM = { g: LMg, y: LMy, m: LMm, my: LMmy, b: LMb };
  /* a vertical vial or bottle of glass (lathe), open at the top */
  function vial(p, R, H, x, z, neck = 0) { const prof = [[0, 0.002], [R * 0.92, 0.002], [R, 0.01], [R, H - neck * 1.6], [neck || R, H - (neck ? 0.004 : 0)], [neck || R, H]].map(([a, b]) => new THREE.Vector2(a, b));
    const g = new THREE.Mesh(new THREE.LatheGeometry(prof, 36), glassM); g.position.set(x, 0, z); g.renderOrder = 3; p.add(g); return g; }
  function liquid(p, R, x, z, col = '#bfe2ef', op = 0.5) { const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 1, 32), new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: op, roughness: 0.1, depthWrite: false })); m.position.set(x, 0, z); m.renderOrder = 2; p.add(m); return m; }
  const setLiq = (m, y0, h) => { m.visible = h > 0.0005; m.scale.y = Math.max(h, 1e-4); m.position.y = y0 + h / 2; };
  /* a mango (shoulder fuller, a slight beak), length L, colour by canvas: green (young) or ripe */
  function mango(L, ripe) {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const g = cv.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 256, 0);
    if (ripe) { gr.addColorStop(0, '#e9a93a'); gr.addColorStop(0.55, '#f2c443'); gr.addColorStop(1, '#d9c046'); } else { gr.addColorStop(0, '#4f8f2f'); gr.addColorStop(0.6, '#6aa83c'); gr.addColorStop(1, '#86b84a'); }
    g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
    if (ripe) { const rg = g.createRadialGradient(60, 40, 5, 60, 40, 70); rg.addColorStop(0, 'rgba(214,80,40,0.75)'); rg.addColorStop(1, 'rgba(214,80,40,0)'); g.fillStyle = rg; g.fillRect(0, 0, 256, 128); }
    for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,220,${0.15 + 0.2 * Math.random()})`; g.fillRect(Math.random() * 256, Math.random() * 128, 1.5, 1.5); }
    const tx = new THREE.CanvasTexture(cv); tx.encoding = THREE.sRGBEncoding;
    const geo = new THREE.SphereGeometry(1, 32, 20), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const s = (y + 1) / 2;   /* y along the length: −1 the tip, +1 the stalk end */
      const w = 0.62 + 0.13 * s - 0.1 * s * s; x *= w; z *= w * 0.88; if (y < -0.4) x += 0.18 * (-0.4 - y) * 1.2;   /* the beak near the tip, to one side */
      p.setXYZ(i, x * L / 2, y * L / 2, z * L / 2); }
    geo.computeVertexNormals(); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tx, roughness: 0.45 })); m.castShadow = m.receiveShadow = true;
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.003, L * 0.25, 8), mat('#5b4a2a')); st.position.y = L / 2 + L * 0.1; m.add(st); return m;
  }
  /* a banana (one finger): an arc with ridged sides; ripe 0..1 sets the colour; returns the mesh */
  const banM = []; function banana(L = 0.17) {
    const pts = [], R = 0.13, a0 = -L / R / 2; for (let i = 0; i <= 24; i++) { const a = a0 + (L / R) * i / 24; pts.push(v(R * Math.sin(a), R * (1 - Math.cos(a)), 0)); }
    const curve = new THREE.CatmullRomCurve3(pts), seg = 30, rs = 6, geo = new THREE.TubeGeometry(curve, seg, 1, rs, false), p = geo.attributes.position, fr = curve.computeFrenetFrames(seg, false);
    for (let i = 0; i <= seg; i++) { const s = i / seg, c = curve.getPointAt(s), r = 0.018 * Math.pow(Math.sin(Math.PI * (0.06 + 0.88 * s)), 0.55) * (s < 0.12 ? 0.55 + 0.45 * s / 0.12 : 1);
      for (let j = 0; j <= rs; j++) { const k = i * (rs + 1) + j, a = j / rs * Math.PI * 2, N = fr.normals[i], B = fr.binormals[i];
        p.setXYZ(k, c.x + r * (Math.cos(a) * N.x + Math.sin(a) * B.x), c.y + r * (Math.cos(a) * N.y + Math.sin(a) * B.y), c.z + r * (Math.cos(a) * N.z + Math.sin(a) * B.z)); } }
    geo.computeVertexNormals(); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#5f9e2f', roughness: 0.55, flatShading: false })); m.castShadow = m.receiveShadow = true; banM.push(m.material);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.005, 8, 6), mat('#3b2a1a')); tip.position.copy(pts[24]); m.add(tip);
    const stk = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.007, 0.025, 6), mat('#6f7f3a')); stk.position.copy(pts[0]).add(v(-0.01, 0.004, 0)); stk.rotation.z = Math.PI / 2 + 0.6; m.add(stk); return m;
  }
  /* a hand of bananas (কলার ছড়ার এক ফানা): n fingers fanned from a crown */
  function bananaHand(n = 6) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const b = banana(0.16 + 0.015 * Math.sin(i * 1.7)), a = (i - (n - 1) / 2) * 0.17; b.rotation.set(0, a, 0.15 * (i % 2)); b.position.set(0, 0.012 * (i % 2), 0); g.add(b); }
    const cr = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.07), mat('#6b7a33')); cr.position.set(-0.085, 0.012, 0); g.add(cr); return g; }
  V.setRipe = k => { const c0 = new THREE.Color('#5f9e2f'), c1 = new THREE.Color('#f0cb3a'); banM.forEach(m => m.color.copy(c0).lerp(c1, cl(k))); };
  /* a hibiscus (জবা) bud that opens: five red petals round a column; open 0 (bud) .. 1 (open) */
  const petT = canvasTex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.beginPath(); g.moveTo(64, 250); g.bezierCurveTo(10, 200, 0, 60, 40, 14); g.quadraticCurveTo(64, 0, 88, 14); g.bezierCurveTo(128, 60, 118, 200, 64, 250); g.closePath();
    const gr = g.createLinearGradient(0, 250, 0, 0); gr.addColorStop(0, '#7a0f18'); gr.addColorStop(0.25, '#c8192a'); gr.addColorStop(1, '#e8343a'); g.fillStyle = gr; g.fill();
    g.strokeStyle = 'rgba(120,10,20,.35)'; g.lineWidth = 2; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(64, 246); g.quadraticCurveTo(64 + i * 12, 130, 64 + i * 16, 20); g.stroke(); } });
  const petM = new THREE.MeshStandardMaterial({ map: petT, transparent: false, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.55 });
  function hibiscus(sz = 0.05) { const g = new THREE.Group(), pets = [];
    for (let i = 0; i < 5; i++) { const piv = new THREE.Group(); piv.rotation.y = i * Math.PI * 2 / 5; g.add(piv); const hinge = new THREE.Group(); piv.add(hinge);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(sz * 0.6, sz * 1.1), petM); pl.position.set(0, sz * 0.55, 0); pl.castShadow = true; hinge.add(pl); hinge.position.z = 0.004; pets.push(hinge); }
    const cal = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.022, 10, 1, true), new THREE.MeshStandardMaterial({ color: '#4f7f2a', side: THREE.DoubleSide })); cal.rotation.x = Math.PI; cal.position.y = 0.006; g.add(cal);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0022, sz * 1.25, 6), mat('#e85a3a')); col.position.y = sz * 0.62; g.add(col);
    const anth = new THREE.Mesh(new THREE.SphereGeometry(0.004, 8, 6), mat('#f2c443')); anth.position.y = sz * 1.25; g.add(anth);
    g.userData.set = o => { pets.forEach((h, i) => { h.rotation.x = 0.08 + 1.05 * o; h.rotation.z = 0.12 * o; }); col.visible = anth.visible = o > 0.35; };
    g.userData.set(0); return g; }
  /* a rounded green bud (a leaf bud or a flower bud) */
  const budG = (r, c = '#6a9a3a') => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 })); m.scale.set(1, 1.6, 1); m.castShadow = true; return m; };

  /* ================= STU: the studio table ================= */
  {
    const G = V.stu = new THREE.Group(); G.position.x = Q85B.STU; scene.add(G);
    const sweep = mat('#dfe8e4', { roughness: 1 }); box(8, 0.02, 6, mat('#cfdad5', { roughness: 1 }), 0, -0.01, 0, G); box(8, 4, 0.05, sweep, 0, 2, -1.6, G);
    const topT = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#caa374'; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(120,80,40,${0.08 + Math.random() * 0.12})`; g.lineWidth = 1 + Math.random() * 2; g.beginPath(); const y = Math.random() * h; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 8 * Math.sin(i), w * 0.6, y - 6, w, y + 4); g.stroke(); } });
    box(1.8, 0.04, 1.0, new THREE.MeshStandardMaterial({ map: topT, roughness: 0.6 }), 0, 0.74, 0, G);
    [[-0.82, -0.42], [0.82, -0.42], [-0.82, 0.42], [0.82, 0.42]].forEach(([x, z]) => box(0.05, 0.72, 0.05, mat('#7a5630'), x, 0.36, z, G));
    const T = new THREE.Group(); T.position.y = 0.76; G.add(T); V.stuT = T;
    /* ২ক: five stages in a ring, from the left, clockwise as seen from above */
    const ring = V.lcRing = [], pos = [[-0.3, -0.04], [-0.12, -0.27], [0.17, -0.25], [0.31, 0.04], [0.02, 0.24]]; V.lcPos = pos;
    const LC = V.lc = new THREE.Group(); T.add(LC);
    pos.forEach(([x, z]) => { const r = new THREE.Mesh(new THREE.RingGeometry(0.075, 0.095, 40), new THREE.MeshBasicMaterial({ color: '#FFC83D', transparent: true, opacity: 0, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.set(x, 0.002, z); LC.add(r); ring.push(r); });
    { /* 1 sprouted chickpeas on a white saucer */
      const g = new THREE.Group(); g.position.set(pos[0][0], 0, pos[0][1]); LC.add(g);
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.008, 32), mat('#f4f2ee', { roughness: 0.3 })), g, 0, 0.004, 0);
      for (let i = 0; i < 7; i++) { const a = i * 2.3, r = 0.022 * Math.sqrt((i + 0.5) / 7), c = new THREE.Group(); c.position.set(r * Math.cos(a), 0.014, r * Math.sin(a)); c.rotation.y = a * 1.7; g.add(c);
        const pea = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 14, 10), mat('#d9b878', { roughness: 0.8 })); pea.scale.set(1, 0.92, 0.95); pea.castShadow = true; c.add(pea);
        const beak = new THREE.Mesh(new THREE.ConeGeometry(0.0025, 0.004, 8), mat('#d2ae6c')); beak.position.set(0.0055, 0.001, 0); beak.rotation.z = -Math.PI / 2; c.add(beak);
        const sp = tube(c, rootM); setTaper(sp, [v(0.005, 0, 0), v(0.011, -0.002, 0.002), v(0.017, -0.004, 0.006), v(0.021, -0.005, 0.012)], 0.0014, 0.0009, 8, 5); } }
    { /* 2 a hibiscus bud opening, in a small bud vase */
      const g = new THREE.Group(); g.position.set(pos[1][0], 0, pos[1][1]); LC.add(g); vial(g, 0.014, 0.07, 0, 0, 0.007);
      const st = tube(g, stemM); setTaper(st, [v(0, 0.01, 0), v(0.002, 0.06, 0), v(0.004, 0.1, 0.002), v(0.006, 0.13, 0.004)], 0.0025, 0.002, 8, 6);
      const lf = blade(0.06, LMb, 236); aimBlade(lf, v(0.002, 0.085, 0.001), v(1, 0.5, 0.3), v(0, 1, 0.3)); g.add(lf);
      const h = V.lcFlower = hibiscus(0.05); h.position.set(0.006, 0.13, 0.004); h.rotation.x = -0.25; g.add(h); }
    { /* 3 a young green mango with its stalk */
      const m = mango(0.075, false); m.rotation.set(0, 0.4, Math.PI / 2 - 0.1); m.position.set(pos[2][0], 0.024, pos[2][1]); LC.add(m); }
    { /* 4 a yellow old leaf, lying */
      const b = blade(0.16, LMmy, 236); b.position.set(pos[3][0] + 0.02, 0.008, pos[3][1] + 0.06); b.rotation.set(-Math.PI / 2 + 0.06, 0, 2.6); LC.add(b);
      const pt = tube(LC, mat('#8a6a2a')); setTaper(pt, [v(pos[3][0] + 0.02, 0.008, pos[3][1] + 0.06), v(pos[3][0] + 0.04, 0.006, pos[3][1] + 0.09)], 0.0018, 0.0015, 4, 5); }
    { /* 5 dry bean seeds in a little heap */
      const g = new THREE.Group(); g.position.set(pos[4][0], 0, pos[4][1]); LC.add(g);
      for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.03 * Math.sqrt((i + 0.5) / 9), s = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), mat(i % 3 ? '#7a4528' : '#8d5634', { roughness: 0.5 }));
        s.scale.set(0.011, 0.0065, 0.007); s.position.set(r * Math.cos(a), 0.0065 + (i > 6 ? 0.008 : 0), r * Math.sin(a)); s.rotation.y = a; s.castShadow = true; g.add(s); } }
    /* ২খ: a cut twig standing in a bottle of water: four leaves, a bud at its tip */
    { const g = V.twig = new THREE.Group(); T.add(g); vial(g, 0.034, 0.16, 0, 0, 0.018); const w = liquid(g, 0.032, 0, 0); setLiq(w, 0.004, 0.1);
      const pts = rod(v(0, 0.02, 0), v(0.05, 1, 0), 0.42, (s, d) => v(-0.6, 0, 0).addScaledVector(d, 0).multiplyScalar(0.3 * s), 30);
      V.twigPts = pts; const st = tube(g, mat('#6b5a2e')); setTaper(st, pts, 0.004, 0.0022);
      V.twigLeaves = [[0.42, 1], [0.56, -1], [0.7, 1], [0.84, -1]].map(([s, sd]) => { const { p, t } = at(pts, s), dir = v(sd * 0.85, 0.5, sd * 0.25).normalize(), tip = p.clone().addScaledVector(dir, 0.035);
        const pt = tube(g, stemM); setTaper(pt, [p, p.clone().addScaledVector(dir, 0.018).add(v(0, 0.004, 0)), tip], 0.0016, 0.0013, 6, 5);
        const b = blade(0.1, LMb, 236); aimBlade(b, tip, v(sd * 0.9, 0.15, 0.2).normalize(), v(0, 1, 0.4)); g.add(b);
        /* the leaf's middle, for the hormone path */
        const mid = tip.clone().addScaledVector(v(sd * 0.9, 0.15, 0.2).normalize(), 0.045); void t; return { p, tip, mid }; });
      const top = pts[pts.length - 1]; const bd = V.twigBud = budG(0.008, '#7aa040'); bd.position.copy(top).add(v(0, 0.008, 0)); g.add(bd);
      const h = V.twigFlower = hibiscus(0.045); h.position.copy(top).add(v(0, 0.004, 0)); h.visible = false; g.add(h); }
    /* ৩খ: three vials with stem pieces (dwarf, dwarf + gibberellin, ordinary), and a dish of seeds */
    { const g = V.gib = new THREE.Group(); T.add(g); V.gibStems = [];
      [[-0.26, 0.022, false], [0, 0.022, true], [0.26, 0.046, false]].forEach(([x, l0, treated], i) => {
        vial(g, 0.022, 0.1, x, -0.05); const w = liquid(g, 0.02, x, -0.05, treated ? '#7fd8c9' : '#bfe2ef', treated ? 0.6 : 0.5); setLiq(w, 0.004, 0.07);
        const s = new THREE.Group(); s.position.set(x, 0.015, -0.05); g.add(s);
        const cylM = new THREE.MeshStandardMaterial({ color: '#6a9a3a', roughness: 0.6 }), nodeM = mat('#3f6b22');
        const segs = [], nodes = []; for (let j = 0; j < 5; j++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0046, 1, 12), cylM); c.castShadow = true; s.add(c); segs.push(c);
          const n = new THREE.Mesh(new THREE.TorusGeometry(0.0052, 0.0016, 6, 16), nodeM); n.rotation.x = Math.PI / 2; s.add(n); nodes.push(n); }
        const lv = [-1, 1].map(sd => { const b = blade(0.045, LMg, 236); s.add(b); return [b, sd]; });
        V.gibStems.push({ s, segs, nodes, lv, l0, treated }); });
      /* the seeds: a glass dish with wet tissue, a dry bean on the left, a bean with the gibberellin drop on the right that sprouts */
      const d = new THREE.Group(); d.position.set(0, 0, 0.2); g.add(d); V.dish = d;
      const dm = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.014, 40, 1, true), glassM); dm.position.y = 0.007; d.add(dm);
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.073, 0.073, 0.002, 40), mat('#f3f1ea', { roughness: 1 })), d, 0, 0.002, 0, false);
      V.seeds = [-0.03, 0.03].map((x, i) => { const s = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat('#7a4528', { roughness: 0.5 })); s.scale.set(0.012, 0.0068, 0.0075); s.position.set(x, 0.009, 0); s.castShadow = true; d.add(s);
        const r = tube(d, rootM); r.visible = false; return { s, r, x }; });
      V.drop = new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 8), new THREE.MeshStandardMaterial({ color: '#5fe0cf', transparent: true, opacity: 0.8 })); d.add(V.drop); }
  }

  /* ================= DBX: Darwin's coleoptiles in a dark box ================= */
  {
    const G = V.dbx = new THREE.Group(); G.position.x = Q85B.DBX; scene.add(G);
    box(6, 0.02, 5, mat('#4a4f5a', { roughness: 1 }), 0, -0.01, 0, G); box(6, 3.2, 0.06, mat('#59627a', { roughness: 1 }), 0, 1.6, -1.0, G);
    box(1.8, 0.05, 0.85, mat('#8a6a45', { roughness: 0.6 }), 0, 0.8, 0, G); [[-0.85, -0.38], [0.85, -0.38], [-0.85, 0.38], [0.85, 0.38]].forEach(([x, z]) => box(0.05, 0.78, 0.05, mat('#5a4228'), x, 0.39, z, G));
    const B = new THREE.Group(); B.position.set(0.15, 0.825, -0.05); G.add(B); V.dbxB = B;
    const cardT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#b98b55'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(90,60,30,${Math.random() * 0.12})`; g.fillRect(Math.random() * w, Math.random() * h, 3, 1); } });
    const card = new THREE.MeshStandardMaterial({ map: cardT, roughness: 0.95 }), cardIn = new THREE.MeshStandardMaterial({ color: '#8f6a3f', roughness: 1 });
    const W = 0.7, H = 0.45, D = 0.45, th = 0.008, hz = 0, hy = 0.2, hs = 0.12; V.dbxDim = { W, H, D, hy, hs };
    box(W, th, D, card, 0, th / 2, 0, B); box(W, th, D, card, 0, H - th / 2, 0, B); box(W, H, th, card, 0, H / 2, -D / 2 + th / 2, B);
    box(th, H, D, card, W / 2 - th / 2, H / 2, 0, B);
    /* the left wall with a square hole */
    const xl = -W / 2 + th / 2; box(th, hy - hs / 2, D, card, xl, (hy - hs / 2) / 2, 0, B); box(th, H - hy - hs / 2, D, card, xl, (H + hy + hs / 2) / 2, 0, B);
    box(th, hs, (D - hs) / 2, card, xl, hy, -(D + hs) / 4, B); box(th, hs, (D - hs) / 2, card, xl, hy, (D + hs) / 4, B);
    /* the open flaps of the front, folded down */
    [[-1], [1]].forEach(([sd]) => { const f = box(W / 2, 0.15, th, cardIn, sd * W / 4, -0.075, D / 2, B, false); f.rotation.x = 0.3; });
    /* the pot inside, and seven coleoptiles: pale green sheaths with rounded tips */
    const P = pot(0.055, 0.08, '#a85a33'); P.position.set(0.1, th, 0); B.add(P);
    const colM = new THREE.MeshStandardMaterial({ color: '#c3e08f', roughness: 0.55 });
    V.coleo = []; for (let i = 0; i < 7; i++) { const a = i * 2.4, r = 0.03 * Math.sqrt((i + 0.5) / 7), m = tube(B, colM), cap = new THREE.Mesh(new THREE.SphereGeometry(0.0026, 10, 8), colM); cap.castShadow = true; B.add(cap);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0034, 10, 8), new THREE.MeshBasicMaterial({ color: '#7CE38B' })); B.add(dot);
      V.coleo.push({ x: 0.1 + r * Math.cos(a), z: r * Math.sin(a), y: th + 0.08 * 0.9, L: 0.07 + 0.012 * ((i * 7) % 3), m, cap, dot }); }
    /* the desk lamp, outside the hole, aimed at it */
    const L = new THREE.Group(); L.position.set(-0.6, 0.825, -0.05 + hz); G.add(L); V.lamp = L;
    const lm = mat('#2c3e50', { metalness: 0.4, roughness: 0.4 });
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.02, 30), lm), L, 0, 0.01, 0);
    const arm = box(0.02, 0.3, 0.02, lm, 0, 0.16, 0, L); arm.rotation.z = -0.15;
    const sh = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.1, 30, 1, true), new THREE.MeshStandardMaterial({ color: '#2c3e50', side: THREE.DoubleSide, metalness: 0.3, roughness: 0.4 }));
    sh.position.set(0.03, 0.3, 0); sh.rotation.z = Math.PI / 2 + 0.25; sh.castShadow = true; L.add(sh);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff3c4' })); bulb.position.set(0.06, 0.292, 0); L.add(bulb);
    V.lampHead = v(Q85B.DBX - 0.6 + 0.07, 0.825 + 0.29, -0.05);
  }

  /* ================= KIT: a city kitchen counter with bananas ================= */
  {
    const G = V.kit = new THREE.Group(); G.position.x = Q85B.KIT; scene.add(G);
    const tile = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f2efe8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9c3b5'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } });
    tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(5, 2);
    box(5, 0.02, 4, mat('#9a8c7a'), 0, -0.01, 0, G); box(4, 1.6, 0.05, new THREE.MeshStandardMaterial({ map: tile, roughness: 0.4 }), 0, 1.7, -0.35, G);
    box(4, 1.2, 0.05, mat('#e9e0cf'), 0, 3.1, -0.35, G);
    box(3.2, 0.86, 0.6, mat('#7b5a3a', { roughness: 0.7 }), 0, 0.43, -0.03, G);
    box(3.3, 0.04, 0.64, mat('#3a3a40', { roughness: 0.3, metalness: 0.2 }), 0, 0.88, -0.03, G);
    /* a gas stove on the right, a window above on the left (light only, no view needed) */
    box(0.6, 0.08, 0.38, mat('#20242a', { metalness: 0.5, roughness: 0.3 }), 0.9, 0.94, -0.05, G);
    [0.75, 1.05].forEach(x => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 20), mat('#555', { metalness: 0.6 })); r.rotation.x = Math.PI / 2; r.position.set(x, 0.985, -0.05); G.add(r); });
    box(0.9, 0.7, 0.04, mat('#cfe3ef', { roughness: 0.1 }), -0.9, 1.85, -0.32, G); box(0.96, 0.05, 0.08, mat('#f6f6f6'), -0.9, 1.48, -0.3, G);
    /* a steel thala with a hand of bananas */
    const th = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.015, 40), mat('#c9ccd0', { metalness: 0.85, roughness: 0.25 })); th.position.set(0, 0.908, 0.02); th.castShadow = th.receiveShadow = true; G.add(th);
    const bh = V.kitBan = bananaHand(6); bh.position.set(0.02, 0.935, 0.02); bh.rotation.y = 0.3; G.add(bh);
  }

  /* ================= LAB: চিত্র ৫.১ by a grill window ================= */
  {
    const G = V.lab = new THREE.Group(); G.position.x = Q85B.LAB; scene.add(G);
    const W = 4.4, D = 3.4, H = 3.0, T = 0.12, WZ = -0.3, y0 = 0.95, WH = 1.2, WW = 1.2; V.labR = { W, D, H, WZ, y0, WH, WW };
    const flT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#b9b6ad'; g.fillRect(0, 0, w, h); for (let i = 0; i < 800; i++) { g.fillStyle = ['#8e8b84', '#d6d3cb', '#a19d93'][i % 3]; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); } g.strokeStyle = '#8f8b82'; g.lineWidth = 3; g.strokeRect(1, 1, 254, 254); });
    flT.wrapS = flT.wrapT = THREE.RepeatWrapping; flT.repeat.set(W / 0.5, D / 0.5);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ map: flT, roughness: 0.7 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; G.add(fl);
    const paint = mat('#d8e6e0', { roughness: 0.95 });
    box(W + 2 * T, H, T, paint, 0, H / 2, -D / 2 - T / 2, G); box(W + 2 * T, H, T, paint, 0, H / 2, D / 2 + T / 2, G); box(T, H, D, paint, W / 2 + T / 2, H / 2, 0, G); box(W + 2 * T, T, D + 2 * T, mat('#f1efe8'), 0, H + T / 2, 0, G);
    const zA = WZ - WW / 2, zB = WZ + WW / 2, y1 = y0 + WH, xw = -W / 2 - T / 2;
    box(T, y0, D, paint, xw, y0 / 2, 0, G); box(T, H - y1, D, paint, xw, (H + y1) / 2, 0, G); box(T, WH, zA + D / 2, paint, xw, y0 + WH / 2, (zA - D / 2) / 2, G); box(T, WH, D / 2 - zB, paint, xw, y0 + WH / 2, (zB + D / 2) / 2, G);
    const grill = mat('#3e4347', { metalness: 0.5, roughness: 0.5 }), xg = -W / 2 + 0.03;
    for (let z = zA + 0.06; z < zB - 0.03; z += 0.11) box(0.012, WH - 0.02, 0.012, grill, xg, y0 + WH / 2, z, G);
    [y0 + 0.4, y0 + 0.85].forEach(y => box(0.015, 0.03, WW - 0.02, grill, xg, y, WZ, G)); box(0.015, 0.02, WW, grill, xg, y0 + 0.02, WZ, G); box(0.015, 0.02, WW, grill, xg, y1 - 0.02, WZ, G);
    const alu = mat('#b9bec4', { metalness: 0.6, roughness: 0.35 }); box(0.06, 0.04, WW, alu, -W / 2 - 0.035, y0 + 0.02, WZ, G); box(0.06, 0.04, WW, alu, -W / 2 - 0.035, y1 - 0.02, WZ, G);
    /* outside: a school field and the next building, lit */
    box(30, 0.02, 30, mat('#8aa06a', { roughness: 1 }), -W / 2 - 16, -1.2, 0, G, false); const ob = box(4, 9, 14, mat('#e2d2b0'), -W / 2 - 14, 3, -1, G); ob.castShadow = false;
    /* the lab bench under the window, white top */
    box(0.7, 0.05, 2.6, mat('#f4f4f0', { roughness: 0.35 }), -W / 2 + 0.42, 0.85, -0.3, G); box(0.66, 0.8, 2.5, mat('#6d8aa0', { roughness: 0.7 }), -W / 2 + 0.42, 0.42, -0.3, G);
    /* a blackboard on the back wall, a table, so the room reads as a lab */
    box(2.0, 1.0, 0.04, mat('#24433a'), 0.6, 1.6, -D / 2 + 0.03, G); box(2.1, 0.06, 0.08, mat('#8a6a45'), 0.6, 1.07, -D / 2 + 0.06, G);
    const B = V.labB = new THREE.Group(); B.position.set(-W / 2 + 0.42, 0.875, -0.3); G.add(B);   /* bench-top frame: the bottle at its origin */
    /* the wide-mouthed bottle (lathe): body R 0.06 to 0.17, shoulder to a 0.044 mouth at 0.205 */
    const prof = [[0, 0.003], [0.056, 0.003], [0.06, 0.012], [0.06, 0.17], [0.05, 0.19], [0.045, 0.198], [0.045, 0.212], [0.048, 0.215]].map(([a, b]) => new THREE.Vector2(a, b));
    const bt = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), glassM); bt.renderOrder = 3; B.add(bt);
    V.sol = liquid(B, 0.057, 0, 0, '#d8e8a8', 0.55);
    /* the beaker for the pour, its water drawn by pour3.js */
    const bk = V.beak = new THREE.Group(); B.add(bk); const s = PSRC.beak851;
    const bprof = [[0, 0.002], [s.r + 0.002, 0.002], [s.r + 0.002, s.H], [s.lipR, s.H + 0.004]].map(([a, b]) => new THREE.Vector2(a, b));
    const bg = new THREE.Mesh(new THREE.LatheGeometry(bprof, 36), glassM); bg.renderOrder = 3; bk.add(bg);
    for (let i = 1; i <= 4; i++) { const mk = box(0.002, 0.002, 0.02, mat('#33507a'), -s.r - 0.002, s.b + i * 0.025, 0, bk, false); void mk; }
    V.beakW = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ color: '#d8e8a8', transparent: true, opacity: 0.6, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false })); V.beakW.renderOrder = 2; bk.add(V.beakW);
    V.stream = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ color: '#d8e8a8', transparent: true, opacity: 0.75, roughness: 0.1 })); B.add(V.stream);
    /* the cork with a hole, and the seedling */
    const ck = V.cork = new THREE.Group(); B.add(ck);
    const corkT = canvasTex(128, 64, (g, w, h) => { g.fillStyle = '#b07c4a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${80 + Math.random() * 60},50,20,${0.3 * Math.random()})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.044, 0.03, 30), new THREE.MeshStandardMaterial({ map: corkT, roughness: 0.95 })), ck, 0, 0.215, 0);
    add(new THREE.Mesh(new THREE.CircleGeometry(0.004, 12), mat('#2a1a0a')), ck, 0, 0.2302, 0).rotation.x = -Math.PI / 2;
    const sd = V.seed = new THREE.Group(); B.add(sd);
    V.sdStem = tube(sd, stemM); V.sdLeaves = [0, 1, 2].map(i => { const b = blade(0.04 - 0.006 * i, LMg, 236); sd.add(b); const pt = tube(sd, stemM); return { b, pt }; });
    V.sdRoots = [0, 1, 2, 3, 4].map(() => tube(sd, rootM));
  }

  /* ================= DRK: a dark store room with a gap in the wall ================= */
  {
    const G = V.drk = new THREE.Group(); G.position.x = Q85B.DRK; scene.add(G);
    const W = 3.2, D = 3.0, H = 2.7, T = 0.12, gw = 0.09, gy0 = 0.25, gy1 = 1.95; V.drkR = { W, D, H, gw, gy0, gy1 };
    const flT = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#7d7568'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(40,30,20,${Math.random() * 0.2})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    flT.wrapS = flT.wrapT = THREE.RepeatWrapping; flT.repeat.set(4, 4);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ map: flT, roughness: 1 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; G.add(fl);
    const wall = mat('#b6ada0', { roughness: 1 });
    box(W + 2 * T, H, T, wall, 0, H / 2, -D / 2 - T / 2, G); box(W + 2 * T, H, T, wall, 0, H / 2, D / 2 + T / 2, G); box(T, H, D, wall, W / 2 + T / 2, H / 2, 0, G); box(W + 2 * T, T, D + 2 * T, wall, 0, H + T / 2, 0, G);
    const xw = -W / 2 - T / 2; box(T, H, D / 2 - gw / 2, wall, xw, H / 2, -(D / 2 + gw / 2) / 2, G); box(T, H, D / 2 - gw / 2, wall, xw, H / 2, (D / 2 + gw / 2) / 2, G);
    box(T, gy0, gw, wall, xw, gy0 / 2, 0, G); box(T, H - gy1, gw, wall, xw, (H + gy1) / 2, 0, G);
    /* a few stored things so it reads as a room: sacks, a trunk */
    box(0.6, 0.5, 0.45, mat('#6b4a2c'), 1.1, 0.25, -1.1, G); box(0.62, 0.06, 0.47, mat('#8a6a45'), 1.1, 0.53, -1.1, G);
    [[0.4, -1.2], [-0.2, -1.25]].forEach(([x, z]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), mat('#c9b48a', { roughness: 1 })); s.scale.set(1, 1.2, 0.8); s.position.set(x, 0.3, z); s.castShadow = s.receiveShadow = true; G.add(s); });
    const P = V.drkPot = pot(0.075, 0.13); P.position.set(-0.45, 0, -0.25); G.add(P);
    V.drStem = tube(G, stemM); V.drLeaves = [0, 1, 2, 3].map(i => { const b = blade(0.06 - 0.008 * i, LMg, 236); G.add(b); const pt = tube(G, stemM); return { b, pt }; });
  }

  /* ================= the village yard: branch, trellis, nursery, stall ================= */
  {
    const X = Q85B.VIL;
    /* a mango branch hanging into the frame from above: no trunk shown */
    const Bg = V.branch = new THREE.Group(); Bg.position.set(X + 4, -0.7, 1); scene.add(Bg);
    const bp = rod(v(8.2, 8.0, -0.6), v(-1, -0.7, 0.1), 8.0, (s, d) => v(0, 0.12, 0).multiplyScalar(s), 30); const bt = tube(Bg, mat('#5a4126', { roughness: 0.9 })); setTaper(bt, bp, 0.11, 0.014);
    V.brLeaves = []; const twigs = [[0.62, 1], [0.72, -1], [0.8, 1], [0.9, -1], [0.98, 1]];
    twigs.forEach(([s, sd], i) => { const { p } = at(bp, s), tp = rod(p, v(0.4, -0.3 + 0.3 * sd, sd * 0.6).normalize(), 0.35, () => v(0, -0.6, 0), 10), tt = tube(Bg, mat('#6b5a2e')); setTaper(tt, tp, 0.008, 0.004);
      for (let j = 0; j < 4; j++) { const q = at(tp, 0.45 + 0.17 * j), yel = (i + j) % 3 === 0, b = blade(0.2, yel ? LMmy : LMm, 236); const dir = v(0.3 * sd, -0.8, 0.35 * (j % 2 ? 1 : -1)).normalize();
        aimBlade(b, q.p, dir, v(0, 1, 0.4)); Bg.add(b); V.brLeaves.push({ b, p0: q.p.clone(), q0: b.quaternion.clone(), yel, k: i * 4 + j }); } });
    { const { p } = at(bp, 0.86); const st = tube(Bg, mat('#5b4a2a')); V.mgTop = p.clone(); setTaper(st, [p, p.clone().add(v(0.02, -0.1, 0.03)), p.clone().add(v(0.03, -0.18, 0.05))], 0.003, 0.0025, 6, 5);
      V.mgRipe = mango(0.1, true); V.mgGreen = mango(0.1, false); V.mg0 = p.clone().add(v(0.03, -0.24, 0.05)); [V.mgRipe, V.mgGreen].forEach(m => { m.position.copy(V.mg0); Bg.add(m); }); }
    /* the crown of the same tree coming in from the right edge (only branches and leaves, the trunk stays outside the frame): more
       branches from beyond x 8.5 (local), each with leaf twigs whose leaves gather at the twig ends, as mango leaves do. One blade
       geometry is shared by all these leaves. */
    { const hs = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
      const LMs = [LMm, leafMat(ovalTex('#2a6e2c', '#4f9a43', 0.2, 9)), leafMat(ovalTex('#1d5a22', '#3a8136', 0.2, 9))], wood = mat('#5a4126', { roughness: 0.9 }), twigM = mat('#6b5a2e');
      const geo = PL85.bladeGeo(0.22, 236), M = [[], [], []], dmy = new THREE.Object3D();
      /* branches from beyond the right edge: [x, y, z, rise, length] in the branch group's frame (world y = y - 0.7) */
      const B2 = [[9.5, 7.4, 0.5, -0.3, 4.2], [9.5, 6.4, -0.3, -0.28, 4.6], [9.5, 5.4, 0.9, -0.2, 4.2], [9.5, 4.6, -0.1, -0.12, 3.8], [9.5, 3.9, 1.6, -0.05, 3.2], [9.5, 3.3, 0.6, 0.02, 2.8], [9.5, 2.8, 2.2, 0.05, 2.4]];
      const paths = B2.map(([x, y, z, dy, L], bi) => { const pts = rod(v(x, y, z), v(-1, dy, 0.08 * (bi % 2 ? 1 : -1)), L, (s2) => v(0, -0.3, 0).multiplyScalar(s2), 24), t = tube(Bg, wood); setTaper(t, pts, 0.1 - 0.01 * bi, 0.014); return [pts, L, 0.08, 1]; });
      paths.push([bp, 8.0, 0.02, 0.98]);   /* the main branch too; no leaves right round the mango, so it stays in sight */
      paths.forEach(([pts, L, sA, sB], bi) => {
        const nT = Math.round(L * (sB - sA) / 0.07);
        for (let k = 0; k < nT; k++) { const r = hs(bi * 100 + k), s2 = sA + (sB - sA) * k / nT, { p } = at(pts, s2), sd = k % 2 ? 1 : -1;
          const d0 = v(-0.5 + 0.7 * r, -0.35 + 0.9 * hs(bi * 100 + k + 50), sd * (0.4 + 0.5 * r)).normalize(), tp = rod(p, d0, 0.25 + 0.3 * r, () => v(0, -0.5, 0), 6);
          const tip = tp[tp.length - 1], td = tip.clone().sub(tp[tp.length - 2]).normalize();
          if (tip.distanceTo(V.mg0) < 0.45 || p.distanceTo(V.mg0) < 0.35) continue;
          { const tt = tube(Bg, twigM); setTaper(tt, tp, 0.008, 0.004, 5, 4); tt.castShadow = false; }
          for (let j = 0; j < 9; j++) { const a2 = j / 9 * Math.PI * 2 + r * 3, side = v(Math.cos(a2), 0, Math.sin(a2)), dir = td.clone().multiplyScalar(0.5).addScaledVector(side, 0.85).add(v(0, -0.5 - 0.35 * hs(k * 9 + j + bi), 0)).normalize();
            aimBlade(dmy, tip, dir, v(0, 1, 0).addScaledVector(dir, -0.2)); dmy.scale.setScalar(1.0 + 0.45 * hs(bi * 1000 + k * 10 + j)); dmy.updateMatrix(); M[(j + k + bi) % 3].push(dmy.matrix.clone()); } } });
      M.forEach((ms, i) => { const im = new THREE.InstancedMesh(geo, LMs[i].m, ms.length); ms.forEach((m, k) => im.setMatrixAt(k, m)); im.customDepthMaterial = LMs[i].dm; im.castShadow = true; im.receiveShadow = true; Bg.add(im); }); }
    /* the bean trellis (শিমের মাচা): four bamboo poles, a frame and strings at 1.75 m, one vine with trifoliate leaves */
    const Tg = V.trel = new THREE.Group(); Tg.position.set(X + 12, 0, -1.5); scene.add(Tg);
    const bam = mat('#b9955a', { roughness: 0.8 }); [[-0.6, -0.5], [0.6, -0.5], [-0.6, 0.5], [0.6, 0.5]].forEach(([x, z]) => cyl(0.025, 0.028, 1.85, bam, x, 0.925, z, Tg));
    box(1.3, 0.04, 0.04, bam, 0, 1.78, -0.5, Tg); box(1.3, 0.04, 0.04, bam, 0, 1.78, 0.5, Tg); box(0.04, 0.04, 1.1, bam, -0.6, 1.8, 0, Tg); box(0.04, 0.04, 1.1, bam, 0.6, 1.8, 0, Tg);
    for (let i = -2; i <= 2; i++) box(0.006, 0.006, 1.0, mat('#c8b88a'), i * 0.24, 1.8, 0, Tg, false);
    const vp = rod(v(-0.6, 0.02, 0.52), v(0.05, 1, 0), 2.3, (s, d) => s < 0.72 ? v(0, 0, 0) : v(1.2, -0.6, -0.4).multiplyScalar(3), 50);
    V.vinePts = vp; const vt = tube(Tg, stemM); setTaper(vt, vp.map((p, i) => p.clone().add(v(0.004 * Math.cos(i * 0.9), 0, 0.004 * Math.sin(i * 0.9)))), 0.004, 0.0025);
    V.beanLeaves = []; [0.2, 0.34, 0.48, 0.6, 0.7, 0.8, 0.9].forEach((s, i) => { const { p } = at(vp, s), sd = i % 2 ? 1 : -1, dir = v(sd * 0.7, 0.35, 0.6).normalize(), L = 0.08, pj = p.clone().addScaledVector(dir, L);
      const pt = tube(Tg, stemM); setTaper(pt, [p, p.clone().addScaledVector(dir, L * 0.5).add(v(0, 0.01, 0)), pj], 0.0018, 0.0015, 6, 5);
      [[0, 0], [1, 1.1], [-1, -1.1]].forEach(([k, a]) => { const b = blade(0.085, LMb, 236), d2 = dir.clone().applyAxisAngle(v(0, 1, 0), a * 0.9).add(v(0, -0.25, 0)).normalize(); aimBlade(b, pj, d2, v(0, 1, 0.3)); Tg.add(b); void k; });
      V.beanLeaves.push({ p, pj, dir, s }); });
    /* the leaf whose axil grows the flower: the fourth leaf (s 0.6) */
    { const L = V.beanLeaves[3]; V.axil = L.p.clone().add(v(0, 0.012, 0.012));
      V.beanBud = budG(0.009, '#7aa040'); V.beanBud.position.copy(V.axil); Tg.add(V.beanBud);
      V.beanFlBud = budG(0.012, '#b77ab8'); V.beanFlBud.position.copy(V.axil).add(v(0, 0.01, 0.01)); Tg.add(V.beanFlBud);
      /* a bean flower: the standard petal, two wings, a keel */
      const F = V.beanFl = new THREE.Group(); F.position.copy(V.axil).add(v(0, 0.02, 0.03)); Tg.add(F); F.userData.s = 2.2;
      const std = new THREE.Mesh(new THREE.CircleGeometry(0.016, 24), new THREE.MeshStandardMaterial({ color: '#c58ad0', side: THREE.DoubleSide, roughness: 0.6 })); std.position.set(0, 0.008, -0.004); std.rotation.x = -0.3; F.add(std);
      [-1, 1].forEach(sd => { const w = new THREE.Mesh(new THREE.SphereGeometry(0.008, 12, 8), mat('#9b5aa8')); w.scale.set(0.7, 1, 1.3); w.position.set(sd * 0.007, 0, 0.006); F.add(w); });
      const kl = new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 8), mat('#efe3f2')); kl.scale.set(0.8, 0.8, 1.6); kl.position.set(0, -0.004, 0.01); F.add(kl);
      V.leafMid = V.beanLeaves[3].pj.clone().addScaledVector(V.beanLeaves[3].dir, 0.05).add(v(0, -0.012, 0)); }
    /* nursery: a bamboo bench with three pots of stem cuttings; the front pot is cut in half to show the soil and the new roots */
    const Ng = V.nur = new THREE.Group(); Ng.position.set(X - 10, 0, 2); scene.add(Ng);
    box(1.6, 0.04, 0.6, bam, 0, 0.5, 0, Ng); [[-0.75, -0.27], [0.75, -0.27], [-0.75, 0.27], [0.75, 0.27]].forEach(([x, z]) => cyl(0.025, 0.025, 0.5, bam, x, 0.25, z, Ng));
    V.cut = [];
    [[-0.45, -0.1, false], [0.45, -0.1, false], [0, 0.08, true]].forEach(([x, z, half]) => {
      const R = 0.1, Hh = 0.17, pm = new THREE.MeshStandardMaterial({ color: '#2b2b2b', roughness: 0.95, side: THREE.DoubleSide });   /* a black poly bag pot, as in a nursery */
      const g = new THREE.Group(); g.position.set(x, 0.52, z); Ng.add(g);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.92, Hh, 32, 1, true, half ? Math.PI : 0, half ? Math.PI : Math.PI * 2), pm); body.position.y = Hh / 2; body.castShadow = body.receiveShadow = true; g.add(body);
      const soilM = new THREE.MeshStandardMaterial({ color: '#4a3424', roughness: 1, side: THREE.DoubleSide });
      const top = new THREE.Mesh(new THREE.CircleGeometry(R - 0.004, 32, half ? Math.PI : 0, half ? Math.PI : Math.PI * 2), soilM); top.rotation.x = -Math.PI / 2; top.position.y = Hh - 0.01; g.add(top);
      if (half) { /* the cut face: soil seen in section, facing the camera (+z) */
        const sT = canvasTex(256, 256, (gg, w, h) => { gg.fillStyle = '#5a3f2a'; gg.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { gg.fillStyle = ['#3e2a1c', '#6e5036', '#8a6a48', '#2e1f14'][i % 4]; gg.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 3, 2 + Math.random() * 3); } });
        const face = new THREE.Mesh(new THREE.PlaneGeometry(2 * R, Hh - 0.01), new THREE.MeshStandardMaterial({ map: sT, roughness: 1 })); face.position.set(0, (Hh - 0.01) / 2, 0.0005); face.receiveShadow = true; g.add(face); }
      /* the cutting: a woody stem piece with two small leaves at its top; in the cut pot it stands at the cut face */
      const zc = half ? 0.012 : 0, cp = [v(0, 0.03, zc), v(0, Hh, zc), v(0.005, Hh + 0.2, zc)], ct = tube(g, mat('#6b5a2e')); setTaper(ct, cp, 0.007, 0.0055, 8, 8);
      [-1, 1].forEach(sd => { const b = blade(0.06, LMg, 236); aimBlade(b, v(0.005, Hh + 0.19, zc), v(sd * 0.8, 0.6, 0.2).normalize(), v(0, 1, 0.5)); g.add(b); });
      const roots = half ? [0, 1, 2, 3, 4, 5].map(() => tube(g, rootM)) : [];
      V.cut.push({ g, roots, half, zc, Hh, cp }); });
    /* a cut branch that heals: a thick stem in a pot, with the stub of a cut side branch; the cut face closes with callus */
    { const g = new THREE.Group(); g.position.set(0.66, 0.52, 0.1); Ng.add(g); V.heal = g;
      const pb = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.18, 32), new THREE.MeshStandardMaterial({ color: '#a85a33', roughness: 0.9 })); pb.position.y = 0.09; pb.castShadow = true; g.add(pb);
      const st = tube(g, mat('#6b5a2e', { roughness: 0.85 })); setTaper(st, [v(0, 0.17, 0), v(0, 0.4, 0), v(0.01, 0.62, 0)], 0.016, 0.012, 10, 10);
      const sb = new THREE.Group(); sb.position.set(0, 0.42, 0); sb.rotation.z = -0.9; g.add(sb);
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.012, 0.05, 16), mat('#6b5a2e')), sb, 0, 0.025, 0);
      V.cutFace = add(new THREE.Mesh(new THREE.CircleGeometry(0.0105, 24), mat('#e2c98f', { roughness: 0.8 })), sb, 0, 0.0505, 0); V.cutFace.rotation.x = -Math.PI / 2;
      V.callus = add(new THREE.Mesh(new THREE.RingGeometry(0.004, 0.0108, 24), new THREE.MeshStandardMaterial({ color: '#9aa060', roughness: 0.9, side: THREE.DoubleSide })), sb, 0, 0.0508, 0); V.callus.rotation.x = -Math.PI / 2;
      V.cutTip = () => { const p = v(0, 0.051, 0); sb.localToWorld(p); return p; };
      [-1, 1].forEach(sd => { const b = blade(0.07, LMg, 236); aimBlade(b, v(0.01, 0.6, 0), v(sd * 0.8, 0.6, 0.2).normalize(), v(0, 1, 0.5)); g.add(b); }); }
    /* a banana stall at the edge of the yard: bamboo posts, a tin roof, a counter, hands of bananas on it and hanging */
    const Sg = V.stall = new THREE.Group(); Sg.position.set(X + 20, 0, 2); scene.add(Sg);
    [[-0.9, -0.5], [0.9, -0.5], [-0.9, 0.5], [0.9, 0.5]].forEach(([x, z]) => cyl(0.03, 0.03, 2.3, bam, x, 1.15, z, Sg));
    const roof = box(2.1, 0.02, 1.4, mat('#8f9aa3', { metalness: 0.5, roughness: 0.45 }), 0, 2.35, 0, Sg); roof.rotation.x = 0.12;
    box(1.8, 0.05, 0.8, mat('#8a6a45'), 0, 0.8, 0, Sg); box(1.75, 0.75, 0.04, mat('#6b4a2c'), 0, 0.4, 0.38, Sg);
    const sign = canvasTex(256, 96, (g, w, h) => { g.fillStyle = '#f6e7a8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a3a0e'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#8a3a0e'; g.font = 'bold 64px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('কলা', w / 2, 72); });
    box(0.7, 0.26, 0.02, new THREE.MeshStandardMaterial({ map: sign }), 0, 2.08, 0.52, Sg, false);
    box(1.8, 0.01, 0.01, mat('#4a3b2c'), 0, 1.95, 0.2, Sg, false);
    V.stallBan = [];
    [[-0.62, 0.83, -0.12, 0], [-0.3, 0.83, 0.1, 0.7], [0, 0.83, -0.12, 2.0], [0.3, 0.83, 0.1, 1.2], [0.62, 0.83, -0.1, 2.6], [-0.15, 0.86, 0.0, 3.6], [0.45, 0.86, 0.0, 0.3]].forEach(([x, y, z, r]) => { const h = bananaHand(6); h.position.set(x, y + 0.025, z); h.rotation.y = r; Sg.add(h); V.stallBan.push(h); });
    [-0.6, -0.2, 0.2, 0.6].forEach(x => { const h = bananaHand(5); h.position.set(x, 1.72, 0.2); h.rotation.set(0, 0, -Math.PI / 2 + 0.2); Sg.add(h); });
  }
  /* ================= the chickpea glass (নিজে করো) on the study table of the hook's room ================= */
  { const G = V.cg = new THREE.Group(); G.position.set(1.45, 0.755, -1.3); V85.rm.add(G);
    const GG = V.cgG = new THREE.Group(); G.add(GG);
    const prof = [[0, 0.002], [0.033, 0.002], [0.035, 0.01], [0.037, 0.1]].map(([a, b]) => new THREE.Vector2(a, b));
    const gl = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), glassM); gl.renderOrder = 3; GG.add(gl);
    const tis = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.029, 0.085, 40, 1, true), new THREE.MeshStandardMaterial({ color: '#f7f5ef', roughness: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }));
    tis.position.y = 0.05; tis.receiveShadow = true; GG.add(tis);
    V.cgSeeds = [[1.25, 0.062, 1], [1.62, 0.07, -1], [1.95, 0.058, 1]].map(([phi, y, sd]) => {
      const pea = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 14, 10), mat('#d9b878', { roughness: 0.8 })); pea.position.set(0.0325 * Math.cos(phi), y, 0.0325 * Math.sin(phi)); pea.castShadow = true; GG.add(pea);
      return { phi, y, sd, pea, root: tube(GG, rootM), shoot: tube(GG, new THREE.MeshStandardMaterial({ color: '#d7dc8a', roughness: 0.6 })) }; });
    /* a cardboard box that comes down over the glass: the dark */
    const cv = V.cgBox = new THREE.Group(); G.add(cv); const card = new THREE.MeshStandardMaterial({ color: '#b98b55', roughness: 0.95, side: THREE.DoubleSide });
    [[0, 0.11, 0, 0.2, 0.004, 0.2], [0, 0.055, -0.1, 0.2, 0.11, 0.004], [0, 0.055, 0.1, 0.2, 0.11, 0.004], [-0.1, 0.055, 0, 0.004, 0.11, 0.2], [0.1, 0.055, 0, 0.004, 0.11, 0.2]].forEach(([x, y, z, w, h, d]) => box(w, h, d, card, x, y, z, cv)); }
  V.ripeAll = k => V.setRipe(k);
};
/* a root or a shoot pressed between the glass and the tissue: it stays on the cylinder r = 0.0325. Its direction in the wall is an
   angle a (0 = round the glass, +pi/2 = up the glass); each phase grows L metres and turns its tip, within 1.2 cm, to the angle aT
   (the real down for a root, up for a shoot, as seen in the glass's own frame). Old parts keep their shape. */
function sprout85(phi0, y0, a0, phases) {
  const R = 0.0325, P = (f, y) => PL85.v(R * Math.cos(f), y, R * Math.sin(f)), pts = [P(phi0, y0)]; let f = phi0, y = y0, a = a0;
  phases.forEach(ph => { if (ph.L <= 1e-5) return; const n = Math.max(2, Math.ceil(ph.L / 0.0015)), ds = ph.L / n, aS = a; let dA = ph.aT - aS; while (dA > Math.PI) dA -= 2 * Math.PI; while (dA < -Math.PI) dA += 2 * Math.PI;
    for (let k = 0; k < n; k++) { const s = (k + 0.5) * ds; a = aS + dA * Math.min(1, s / 0.012); f -= Math.cos(a) * ds / R; y += Math.sin(a) * ds; pts.push(P(f, y)); } });
  return pts;
}

/* the seedling of চিত্র ৫.১ (and of the dark room): a stem from (x, y, z) going up, its tip bending towards the light h (a
   horizontal unit vector) by b (0..1) in its growing part only; leaves at its top; roots going down from the base, bending
   away from the light by br. Returns the stem points. */
function seedling85(stem, leaves, roots, base, L, h, b, br, rootL = 0, rootBase = null) {
  const { v, rod, at, sstep, aimBlade, setTaper } = PL85, UP = v(0, 1, 0);
  const n = 30, pts = [base.clone()], p = base.clone();
  for (let i = 0; i < n; i++) { const s = (i + 0.5) / n, th = 1.15 * b * sstep(0.35, 1, s), d = v(Math.sin(th) * h.x, Math.cos(th), Math.sin(th) * h.z); p.addScaledVector(d, L / n); pts.push(p.clone()); }
  setTaper(stem, pts, 0.0032, 0.0022);
  leaves.forEach((lf, i) => { const s = [0.78, 0.9, 1][i] || 1, q = at(pts, s), sd = i % 2 ? 1 : -1, side = q.t.clone().cross(v(0, 0, 1)); if (side.lengthSq() < 1e-6) side.set(1, 0, 0); side.normalize().multiplyScalar(sd);
    const dir = side.clone().multiplyScalar(0.8).addScaledVector(q.t, 0.6).normalize(), tip = q.p.clone().addScaledVector(dir, 0.012);
    setTaper(lf.pt, [q.p, tip], 0.0012, 0.001, 3, 4); aimBlade(lf.b, tip, dir.clone().add(v(0, -0.1, 0)).normalize(), v(0, 1, 0).addScaledVector(h, -0.5).normalize()); });
  if (roots && rootL > 0) { const rb = rootBase || base;
    roots.forEach((r, i) => { const a = i * 2 * Math.PI / roots.length + 0.4, sp = v(Math.cos(a) * 0.25, 0, Math.sin(a) * 0.25), Lr = rootL * (0.75 + 0.25 * ((i * 3) % 4) / 3);
      const rp = [rb.clone()], q = rb.clone();
      for (let k = 0; k < 24; k++) { const s = (k + 0.5) / 24, th = 0.9 * br * sstep(0.2, 1, s), d = v(sp.x + Math.sin(th) * -h.x, -Math.cos(th), sp.z + Math.sin(th) * -h.z).normalize(); q.addScaledVector(d, Lr / 24); rp.push(q.clone()); }
      setTaper(r, rp, 0.0022, 0.0012, 24, 5); }); }
  return pts;
}

frameV3 = function (o) {
  _f85b(o);
  const V = V85B, q = o.v85b || {}, { v, at, sstep, setTaper } = PL85;
  ['stu', 'dbx', 'kit', 'lab', 'drk', 'branch', 'trel', 'nur', 'stall'].forEach(k => V[k].visible = !!q[k]);
  /* lights: q.sunK, q.skyK scale the sun and the sky light (a dim room); q.light = {from, to, R} aims the sun from a point
     (a lamp, a gap) and tightens its shadow box round the place, so a small opening casts a sharp patch */
  const sun = V85.sun, hemi = V85.hemi;
  if (q.sunK !== undefined && sun) sun.intensity = V85.sunI * q.sunK;
  if (q.skyK !== undefined && hemi) hemi.intensity = V85.hemiI * q.skyK;
  if (sun) { const sc = sun.shadow.camera;
    if (q.light) { const f = q.light.from, t = q.light.to, d = v(t[0] - f[0], t[1] - f[1], t[2] - f[2]).normalize(), R = q.light.R || 2.5;
      sun.position.set(t[0] - d.x * 20, t[1] - d.y * 20, t[2] - d.z * 20); sun.target.position.set(t[0], t[1], t[2]); sun.target.updateMatrixWorld();
      if (sc.right !== R) { sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.near = 1; sc.far = 45; sc.updateProjectionMatrix(); } }
    else if (sc.right !== 46) { sc.left = -46; sc.right = 46; sc.top = 34; sc.bottom = -34; sc.near = 1; sc.far = 150; sc.updateProjectionMatrix(); } }
  /* STU */
  if (q.stu) { const s = q.stu;
    V.lc.visible = !!s.lc; if (s.lc) { V.lcRing.forEach((r, i) => r.material.opacity = 0.85 * cl((s.lc.glow || [])[i] || 0)); V.lcFlower.userData.set(s.lc.open === undefined ? 0.8 : s.lc.open); }
    V.twig.visible = !!s.twig; if (s.twig) { const k = cl(s.twig.bud || 0); V.twigBud.visible = k < 0.5; V.twigBud.scale.set(1 + k, 1.6 * (1 + k), 1 + k); V.twigFlower.visible = k >= 0.5; V.twigFlower.userData.set((k - 0.5) * 2 * 0.85); }
    V.gib.visible = !!s.gib; if (s.gib) { const g = s.gib;
      V.gibStems.forEach(st => { const l = st.treated ? st.l0 + (0.062 - st.l0) * cl(g.grow || 0) : st.l0; let y = 0;
        st.segs.forEach((c, j) => { c.scale.y = l; c.position.y = y + l / 2; st.nodes[j].position.y = y + l; y += l; });
        st.lv.forEach(([b, sd]) => PL85.aimBlade(b, v(0, y, 0), v(sd * 0.85, 0.5, 0.15).normalize(), v(0, 1, 0.4))); st.top = y; });
      V.drop.visible = (g.drop || 0) > 0 && (g.drop || 0) < 1; V.drop.position.set(0.03, 0.012 + 0.08 * (1 - cl(g.drop || 0)), 0);
      const sp = cl(g.sprout || 0), sd = V.seeds[1]; sd.r.visible = sp > 0.02; if (sp > 0.02) { const L = 0.05 * sp, p0 = v(sd.x + 0.008, 0.01, 0.002); setTaper(sd.r, [p0, p0.clone().add(v(L * 0.4, -0.002, L * 0.2)), p0.clone().add(v(L * 0.8, -0.004, L * 0.5)), p0.clone().add(v(L, -0.005, L * 0.9))], 0.0018, 0.001, 10, 5); }
      V.seeds[1].s.material.color.set(sp > 0.05 ? '#8f5a36' : '#7a4528'); } }
  /* DBX: the coleoptiles bend towards the hole (−x); auxin dots at their tips */
  if (q.dbx) { const s = q.dbx, b = cl(s.bend || 0), h = v(-0.96, 0, 0.28).normalize();
    V.coleo.forEach(c => { const n = 16, pts = [v(c.x, c.y, c.z)], p = pts[0].clone(); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, th = 1.0 * b * sstep(0.3, 1, u), d = v(Math.sin(th) * h.x, Math.cos(th), Math.sin(th) * h.z); p.addScaledVector(d, c.L / n); pts.push(p.clone()); }
      setTaper(c.m, pts, 0.0026, 0.0026, 16, 8); c.cap.position.copy(pts[n]); c.tip = pts[n].clone().add(V.dbxB.position).add(V.dbx.position);
      c.dot.visible = (s.aux || 0) > 0; c.dot.position.copy(pts[n]).add(v(0, 0.001, 0)); c.dot.scale.setScalar(0.6 + 0.6 * cl(s.aux || 0)); }); }
  /* KIT */
  if (q.kit) V.setRipe(q.kit.ripe || 0);
  /* LAB: the pour (pour3.js), the solution level, the cork, and the seedling's bend */
  if (q.lab) { const s = q.lab, bt = PSRC.beak851, R2 = Math.PI * 0.057 * 0.057, lvl = ml => 0.004 + ml * 1e-6 / R2;
    V.stream.visible = false; V.beakW.visible = false;
    if (s.pour !== undefined && s.pour < 1.2) { const r = pourAt({ src: 'beak851', V0: 1650, d: -1, rest: { x: 0.24, z: 0.02 }, tgt: { x: 0, z: 0, top: 0.215, ml0: 0, lvl } }, cl(s.pour), cl(s.pourP === undefined ? s.pour : s.pourP));
      V.beak.visible = true; V.beak.position.set(r.pose.x, r.pose.y, r.pose.z); V.beak.rotation.set(0, 0, r.pose.rz);
      if (r.left > 0.05) { const pos = []; pWater(bt, r.pose.rz, r.left).forEach(f => { for (let i = 1; i + 1 < f.length; i++) [f[0], f[i], f[i + 1]].forEach(p => pos.push(p[0], p[1], p[2])); });
        V.beakW.geometry.dispose(); V.beakW.geometry = new THREE.BufferGeometry(); V.beakW.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); V.beakW.geometry.computeVertexNormals(); V.beakW.visible = true; }
      if (r.stream) { V.stream.visible = true; setTaper(V.stream, r.stream.pts.map(p => v(p[0], p[1], p[2])), r.stream.r[0], r.stream.r[r.stream.r.length - 1], 20, 8); }
      setLiq(V.sol, 0.004, lvl(r.poured)); }
    else { V.beak.visible = !!s.beakShown; setLiq(V.sol, 0.004, lvl(s.ml === undefined ? 1650 : s.ml)); }
    V.cork.visible = !!s.cork; V.cork.position.y = s.cork ? 0.12 * (1 - ease(cl(s.corkIn === undefined ? 1 : s.corkIn))) : 0;
    V.seed.visible = !!s.seed; if (s.seed) { const y = V.cork.position.y;
      seedling85(V.sdStem, V.sdLeaves, V.sdRoots, v(0, 0.23 + y, 0), 0.11 + 0.02 * cl(s.days || 0), v(-1, 0, 0), cl(s.bend || 0), cl(s.bend || 0), 0.125, v(0, 0.2 + y, 0)); } }
  /* DRK: the seedling bends towards the gap */
  if (q.drk) { const s = q.drk, base = v(-0.45, V.drkPot.userData.soilY, -0.25), h = v(-0.98, 0, 0.2).normalize();
    seedling85(V.drStem, V.drLeaves, null, base, 0.18 + 0.03 * cl(s.bend || 0), h, cl(s.bend || 0), 0); }
  /* the village branch: leaves and the mango fall (q.branch = {fall: seconds since letting go, ripe: true|false, drop: true}) */
  if (q.branch) { const s = q.branch, tf = s.fall || 0;
    V.brLeaves.forEach(L => { const go = s.drop && L.yel, t0 = (L.k % 5) * 0.35, tt = Math.max(0, tf - t0);
      if (!go || tt <= 0) { L.b.position.copy(L.p0); L.b.quaternion.copy(L.q0); L.b.visible = true; return; }
      /* a leaf falls at about 1 m/s once the air holds it back, swaying (rule 03 note in the plan) */
      const y = L.p0.y - Math.min(L.p0.y - 0.01 + V.branch.position.y, 0.5 * 9.8 * Math.min(tt, 0.1) ** 2 + 1.0 * Math.max(0, tt - 0.1));
      L.b.position.set(L.p0.x + 0.18 * Math.sin(tt * 3 + L.k), y, L.p0.z + 0.1 * Math.cos(tt * 2.3 + L.k)); L.b.quaternion.copy(L.q0); L.b.rotateZ(0.6 * Math.sin(tt * 3 + L.k)); });
    V.mgRipe.visible = !!s.ripe; V.mgGreen.visible = !s.ripe;
    const m = s.ripe ? V.mgRipe : V.mgGreen, tm = s.ripe && s.drop ? Math.max(0, tf - 0.8) : 0, yFloor = 0.05 - V.branch.position.y;
    m.position.set(V.mg0.x, Math.max(yFloor, V.mg0.y - 0.5 * 9.8 * tm * tm), V.mg0.z); m.rotation.set(0, 0, tm > 0 && m.position.y <= yFloor + 1e-3 ? Math.PI / 2 : 0); }
  /* the trellis: the axil bud becomes a flower bud, then a flower (q.trel.f 0..1) */
  if (q.trel) { const f = cl(q.trel.f || 0); V.beanBud.visible = f < 0.33; V.beanFlBud.visible = f >= 0.33 && f < 0.66; V.beanFlBud.scale.set(1 + (f - 0.33) * 2, 1.6 * (1 + (f - 0.33) * 2), 1 + (f - 0.33) * 2); V.beanFl.visible = f >= 0.66; V.beanFl.scale.setScalar(2.2 * (0.4 + 0.6 * cl((f - 0.66) / 0.3))); }
  /* the nursery: roots grow from the cutting's base in the cut pot; the cut face of the branch closes */
  if (q.nur) { const s = q.nur, gr = cl(s.roots || 0);
    V.cut.forEach(c => { c.roots.forEach((r, i) => { r.visible = gr > 0.02; if (!r.visible) return; const a = -1.2 + i * 0.48, L = 0.06 * gr * (0.7 + 0.3 * ((i * 5) % 3) / 2), p0 = v(0, 0.035 + 0.006 * (i % 3), c.zc + 0.004);
      setTaper(r, [p0, p0.clone().add(v(Math.sin(a) * L * 0.5, -L * 0.35, 0.002)), p0.clone().add(v(Math.sin(a) * L, -L * 0.75, 0.003))], 0.0016, 0.0008, 10, 5); }); });
    const hl = cl(s.heal || 0); V.callus.geometry.dispose(); V.callus.geometry = new THREE.RingGeometry(0.0104 * (1 - hl) + 0.0002, 0.0108, 24); }
  if (q.stall) V.setRipe(q.stall.ripe === undefined ? 1 : q.stall.ripe);
  /* the chickpea glass: q.cg = {d1: growth upright 0..1, tip: 0..1 (the glass laid on its side), d2: growth after, cover: 0..1 (box down)} */
  V.cg.visible = !!q.cg;
  if (q.cg) { const s = q.cg, psi = Math.PI / 2 * ease(cl(s.tip || 0));
    V.cgG.rotation.z = psi; V.cgG.position.set(0, 0.037 * Math.sin(psi), 0);
    V.cgBox.visible = (s.cover || 0) > 0; V.cgBox.position.y = 0.3 * (1 - ease(cl(s.cover || 0)));
    /* the real down in the glass's frame, as an angle in the wall at the seed: down_local = (−sin psi, −cos psi, 0) after laying it down */
    const tipped = s.tip >= 1, d1 = cl(s.d1 || 0), d2 = cl(s.d2 || 0);
    V.cgSeeds.forEach(sd => { const tdir = PL85.v(-Math.sin(sd.phi), 0, Math.cos(sd.phi)), dn = PL85.v(-1, 0, 0), aDown2 = Math.atan2(-0, 1);
      /* the wall frame: e1 = −tangent (a = 0), e2 = up (a = pi/2); after laying the glass down, local down = −x, whose angle in the wall is atan2(dn·e2, dn·e1) */
      const e1 = tdir.clone().multiplyScalar(-1), aD2 = Math.atan2(dn.y, dn.dot(e1)), aU2 = aD2 + Math.PI; void aDown2;
      const a0r = sd.sd > 0 ? 0 : Math.PI, a0s = sd.sd > 0 ? Math.PI : 0;
      const rp = sprout85(sd.phi, sd.y, a0r, [{ L: 0.004 + 0.034 * d1, aT: -Math.PI / 2 }].concat(tipped ? [{ L: 0.03 * d2, aT: aD2 }] : []));
      const sp = sprout85(sd.phi, sd.y, a0s, [{ L: 0.003 + 0.022 * d1, aT: Math.PI / 2 }].concat(tipped ? [{ L: 0.02 * d2, aT: aU2 }] : []));
      setTaper(sd.root, rp, 0.0013, 0.0008, Math.max(8, rp.length), 5); setTaper(sd.shoot, sp, 0.0016, 0.0012, Math.max(8, sp.length), 5); sd.rootTip = rp[rp.length - 1]; }); }
};
const setLiq = (m, y0, h) => { m.visible = h > 0.0005; m.scale.y = Math.max(h, 1e-4); m.position.y = y0 + h / 2; };

/* cameras of these places */
const CV85B = {
  stu: (pos, look, fov = 40) => ({ pos: [Q85B.STU + pos[0], pos[1], pos[2]], look: [Q85B.STU + look[0], look[1], look[2]], fov, level: true, near: 0.02 }),
  /* orbit round the studio ring at angle a (0 = from the front, +z), height h, distance d */
  stuOrbit: (a, h = 0.55, d = 0.9, fov = 38, ly = 0.78) => ({ pos: [Q85B.STU + d * Math.sin(a), 0.76 + h, d * Math.cos(a)], look: [Q85B.STU, ly, 0], fov, level: true, near: 0.02 }),
  dbx: (pos, look, fov = 40) => ({ pos: [Q85B.DBX + pos[0], pos[1], pos[2]], look: [Q85B.DBX + look[0], look[1], look[2]], fov, level: true, near: 0.02 }),
  kit: (pos, look, fov = 40) => ({ pos: [Q85B.KIT + pos[0], pos[1], pos[2]], look: [Q85B.KIT + look[0], look[1], look[2]], fov, level: true, near: 0.02 }),
  lab: (pos, look, fov = 40) => ({ pos: [Q85B.LAB + pos[0], pos[1], pos[2]], look: [Q85B.LAB + look[0], look[1], look[2]], fov, level: true, near: 0.02 }),
  drk: (pos, look, fov = 46) => ({ pos: [Q85B.DRK + pos[0], pos[1], pos[2]], look: [Q85B.DRK + look[0], look[1], look[2]], fov, level: true, near: 0.02 }),
  vil: (pos, look, fov = 40) => ({ pos: [Q85B.VIL + pos[0], pos[1], pos[2]], look: [Q85B.VIL + look[0], look[1], look[2]], fov, level: true, near: 0.02 })
};
