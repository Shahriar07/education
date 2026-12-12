/* Class 8 chapter 7 videos 1 and 2 (মহাকর্ষ, অভিকর্ষ ও অভিকর্ষজ ত্বরণ; ভর, ওজন ও ওজনহীনতা): new places and things, through the
   same hooks (buildV3 / frameV3) as the zone files before it. Metres. Each is shown only when its key is given in o.v87.
   The village yard (x 840, chapter 10) gets a taped tennis ball thrown straight up, rain dripping from the tin roof into a bucket.
   G1 (x 17000) a five-storey city house (roof 15 m) across a lane, a water tank on its roof and a pipe down to a kitchen tap;
       a stone and a piece of paper let go together from the roof edge (Nuha's experiment, no people: rule 04).
   G2 (x 17100) a para grocery shop (মুদি দোকান): shelves, sacks, a counter with a দাঁড়িপাল্লা, and a spring balance on a hook
       bar holding a 1 kg rice packet.
   G3 (x 17200) a mall atrium with a hexagonal glass lift (চিত্র ৭.২, no people): a spring balance with a 1 kg weight hangs from
       the car's ceiling; its pointer shows the weight felt.
   G4 (x 17300) the inside of a spacecraft in orbit: panels, a window onto the Earth, a floating ball of water, a glass turned over
       whose water stays in it, a spring balance whose weight floats (reading 0).
   G5 (x 17400) the Moon's ground: grey dust and craters, black sky, the Earth in the sky lit from the same side as the ground;
       a stand with the spring balance and the rice packet (1.63 N).
   G6 (x 17500) a study room with a table: two mangoes, two pomelos (জাম্বুরা), two cricket balls, a stone and a paper (নিজে করো),
       a rubber band holding a small water bottle from a hook arm that moves up and down (নিজে করো of video 2).
   G7 (x 17600) a bare rocky hilltop above the clouds with a height sign (no trees, rule 04).
   Spring balances are read by computed numbers: the pointer moves along a 0.22 m scale in proportion to the force (Hooke). */
const Q87 = { YARD: 840, ROOF: 17000, SHOP: 17100, LIFT: 17200, CAB: 17300, MOON: 17400, TBL: 17500, HILL: 17600,
  G: 9.8, ROOF_H: 15.0, LIFT_A: 1.2, MOON_G: 9.8 / 6 };
/* the thrown ball of the hook: straight up at 10 m/s from 1.45 m, 2.5 m in front of your eyes */
const TOSS87 = { x: Q87.YARD + 1.0, z: 3.2, y0: 1.45, v0: 10,
  y: t => Math.max(0, 1.45 + 10 * t - 0.5 * 9.8 * t * t), T: (10 + Math.sqrt(100 + 2 * 9.8 * 1.45)) / 9.8 };
/* the fall from the roof: stone y = H − ½gt²; paper near its terminal speed (about 1 m/s) with a sway */
const DROP87 = { H: 15.0, x: Q87.ROOF + 0.0, z: -2.55,
  stone: t => Math.max(0.03, 15.0 + 0.02 - 0.5 * 9.8 * t * t), stoneT: Math.sqrt(2 * 15 / 9.8),
  paper: t => { const v = 1.05, tau = 0.11, y = 15.0 + 0.02 - v * (t - tau * (1 - Math.exp(-t / tau))); return { y: Math.max(0.005, y), x: 0.32 * Math.sin(t * 2.1) + 0.12 * t, rz: 0.55 * Math.cos(t * 2.1), rx: 0.25 * Math.sin(t * 1.3) }; } };
let V87 = null;
const _b87 = buildV3, _f87 = frameV3;

buildV3 = function (k) {
  _b87(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const V = V87 = {}, v = (x, y, z) => new THREE.Vector3(x, y, z);
  V.sun = scene.children.find(o => o.isDirectionalLight); V.hemi = scene.children.find(o => o.isHemisphereLight); V.scene = scene;
  const sph = (r, m, p, x, y, z, seg = 24) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), m); s.position.set(x, y, z); s.castShadow = s.receiveShadow = true; p.add(s); return s; };
  const grp = (x, y = 0, z = 0, p = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.7 }, o));
  const texM = (t, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ map: t, roughness: 0.8 }, o));
  const plane = (w, h, m, p, x, y, z, rx = 0, ry = 0) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(x, y, z); q.rotation.set(rx, ry, 0); q.receiveShadow = true; p.add(q); return q; };
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const BNd = s => String(s).replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  /* writing on a flat label, its picture in the label's own proportions (rule 04) */
  const labelTex = (wm, hm, draw, px = 512) => { const W = px, H = Math.round(px * hm / wm); return canvasTex(W, H, (g, w, h) => draw(g, w, h)); };

  /* ---------- a spring balance (স্প্রিং নিক্তি): ring on top, a flat body with a scale, a red pointer, a hook below ----------
     unit 'kg' (0..2 kg, a mark each 0.1) or 'N' (0..20 N, a mark each 1 N); scale length 0.22 m; returns {g, set(r)}: r in the unit */
  function springBal(unit, body = '#e9b12e') {
    const g = new THREE.Group(), max = unit === 'kg' ? 2 : 20, L = 0.22, top = -0.045;
    const metal = std('#c9ccd1', { metalness: 0.7, roughness: 0.3 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.003, 10, 28), metal); ring.position.y = 0.018; g.add(ring);
    box(0.012, 0.02, 0.006, metal, 0, -0.008, 0, g);
    const sc = labelTex(0.05, 0.27, (c, w, h) => { c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a2e'; c.textAlign = 'right';
      const y0 = h * (0.03 / 0.27), yl = h * (L / 0.27);
      for (let i = 0; i <= (unit === 'kg' ? 20 : 20); i++) { const y = y0 + yl * i / 20, big = i % 5 === 0; c.fillRect(w * 0.62, y - 2, w * (big ? 0.34 : 0.2), 4);
        if (big) { c.font = `bold ${Math.round(w * 0.3)}px Arial`; c.fillText(unit === 'kg' ? (i / 10).toString() : String(i), w * 0.58, y + w * 0.1); } }
      c.font = `bold ${Math.round(w * 0.3)}px Arial`; c.textAlign = 'center'; c.fillText(unit === 'kg' ? 'kg' : 'N', w * 0.5, h * 0.985); }, 256);
    const bd = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.29, 0.022), [std(body), std(body), std(body), std(body), texM(sc, { roughness: 0.5 }), std(body)]);
    bd.position.y = -0.17; bd.castShadow = true; g.add(bd);
    /* the slot and the pointer: the pointer rides with the inner rod */
    const ptr = new THREE.Group(); g.add(ptr);
    box(0.045, 0.006, 0.006, std('#d62828', { emissive: '#5a0000', emissiveIntensity: 0.4 }), 0, 0, 0.0125, ptr, false);
    const rod = cyl(0.0035, 0.0035, 0.06, metal, 0, -0.03, 0, ptr, 10);
    const hk = new THREE.Group(); hk.position.y = -0.062; ptr.add(hk);
    const hook = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0028, 8, 20, Math.PI * 1.4), metal); hook.rotation.z = Math.PI * 0.8; hook.position.y = -0.013; hk.add(hook);
    void rod;
    const set = r => { const f = Math.max(0, Math.min(1, r / max)); ptr.position.y = top - 0.0 - L * f - 0.0 - 0.0; ptr.position.y = -0.17 + 0.145 - (0.03 + L * f); };
    set(0); return { g, set, hookY: () => ptr.position.y - 0.062 - 0.025, max };
  }
  V.springBal = springBal;
  /* a 1 kg iron weight (বাটখারা) with a ring on top */
  function weight1(lbl = '১ কেজি') {
    const g = new THREE.Group(), iron = std('#2f3337', { metalness: 0.55, roughness: 0.45 });
    const side = labelTex(0.2, 0.06, (c, w, h) => { c.fillStyle = '#2f3337'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8e2d0'; c.font = `bold ${Math.round(h * 0.62)}px "Hind Siliguri"`; c.textAlign = 'center'; c.fillText(lbl, w * 0.25, h * 0.74); c.fillText(lbl, w * 0.75, h * 0.74); });
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.036, 0.06, 32), [texM(side, { metalness: 0.5, roughness: 0.45 }), iron, iron]); b.position.y = -0.045; b.castShadow = true; g.add(b);
    cyl(0.012, 0.016, 0.01, iron, 0, -0.01, 0, g, 16);
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.009, 0.0026, 8, 18), iron); r.position.y = 0.0; g.add(r);
    return g;
  }
  /* a 1 kg rice packet: a clear-printed plastic pillow with a loop at its top */
  function ricePack() {
    const g = new THREE.Group();
    const face = labelTex(0.13, 0.19, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fff6dc'); gr.addColorStop(1, '#f3e3b4'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = '#1f6b2e'; c.fillRect(0, 0, w, h * 0.2); c.fillStyle = '#fff'; c.font = `bold ${Math.round(w * 0.16)}px "Hind Siliguri"`; c.textAlign = 'center'; c.fillText('মিনিকেট চাল', w / 2, h * 0.14);
      for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(250,248,238,${0.7 + 0.3 * Math.random()})`; c.beginPath(); c.ellipse(w * (0.15 + 0.7 * Math.random()), h * (0.3 + 0.38 * Math.random()), w * 0.022, w * 0.009, Math.random() * 3, 0, 7); c.fill(); }
      c.fillStyle = '#c62f2f'; c.beginPath(); c.arc(w * 0.5, h * 0.82, w * 0.16, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `bold ${Math.round(w * 0.13)}px "Hind Siliguri"`; c.fillText('১ কেজি', w * 0.5, h * 0.85); }, 384);
    const geo = new THREE.BoxGeometry(0.13, 0.19, 0.055, 6, 8, 3), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const fx = 1 - Math.pow(Math.abs(x) / 0.065, 4), fy = 1 - Math.pow(Math.abs(y) / 0.095, 4); p.setZ(i, z * (0.35 + 0.65 * Math.max(0, fx) * Math.max(0, fy))); }
    geo.computeVertexNormals();
    const fm = texM(face, { roughness: 0.35 }), sm = std('#f3e3b4', { roughness: 0.4 });
    const m = new THREE.Mesh(geo, [sm, sm, sm, sm, fm, fm]); m.position.y = -0.125; m.castShadow = true; g.add(m);
    box(0.13, 0.012, 0.008, std('#f3e3b4'), 0, -0.025, 0, g);   /* the sealed top */
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.002, 6, 16), std('#e9e2cf')); loop.position.y = -0.008; g.add(loop);
    return g;
  }
  V.ricePack = ricePack;

  /* ================= the village yard: the taped tennis ball, rain from the tin roof, a bucket ================= */
  {
    const bt = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#cfe03a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4f4ee'; for (let i = 0; i < 6; i++) g.fillRect(0, i * 22 + 4, w, 9); g.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 300; i++) g.fillRect(Math.random() * w, Math.random() * h, 2, 2); });
    V.tball = new THREE.Mesh(new THREE.SphereGeometry(0.034, 28, 18), texM(bt, { roughness: 0.6 })); V.tball.castShadow = true; scene.add(V.tball);
    /* a tin bucket under the eave at the front of the house */
    V.bucket = grp(Q87.YARD - 1.0, 0, -5.25);
    const bm = std('#9aa3aa', { metalness: 0.6, roughness: 0.35, side: THREE.DoubleSide });
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.28, 32, 1, true), bm); b.position.y = 0.14; b.castShadow = true; V.bucket.add(b);
    cyl(0.12, 0.12, 0.01, bm, 0, 0.005, 0, V.bucket, 24);
    V.bucketW = cyl(0.15, 0.15, 0.01, std('#8fc6df', { transparent: true, opacity: 0.8, roughness: 0.1 }), 0, 0.2, 0, V.bucket, 24);
    /* rain drops: short streaks at the eave line, z −5.45, y 2.93 (from the roof's own numbers in world3d.js) */
    V.rain = []; const rm = new THREE.MeshBasicMaterial({ color: '#d7ecff', transparent: true, opacity: 0.75 });
    for (let i = 0; i < 46; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.12, 6), rm); d.userData = { x: Q87.YARD - 7.6 + 11.2 * rnd(), ph: rnd() }; scene.add(d); V.rain.push(d); }
  }

  /* ================= G1: a five-storey city house, its roof and a lane ================= */
  {
    const G = V.roof = grp(Q87.ROOF);
    const ft = canvasTex(512, 1024, (g, w, h) => { g.fillStyle = '#e3d9c6'; g.fillRect(0, 0, w, h);
      for (let f = 0; f < 5; f++) { const y0 = h - (f + 1) * h / 5; g.fillStyle = '#cbbfa8'; g.fillRect(0, y0 + h / 5 - 10, w, 10);
        for (let j = 0; j < 3; j++) { const x = 40 + j * 160; g.fillStyle = '#5d7b8c'; g.fillRect(x, y0 + 50, 110, 100); g.strokeStyle = '#3a3a3a'; g.lineWidth = 6; g.strokeRect(x, y0 + 50, 110, 100);
          for (let b = 1; b < 6; b++) { g.fillStyle = '#2b2b2b'; g.fillRect(x + b * 18, y0 + 50, 4, 100); }
          g.fillStyle = '#b7ab93'; g.fillRect(x - 12, y0 + 38, 134, 12); } } });
    const wall = texM(ft), side = std('#d8cdb6');
    const bd = new THREE.Mesh(new THREE.BoxGeometry(8, 15, 7), [side, side, std('#bdb3a0'), side, wall, side]); bd.position.set(0, 7.5, -6.05); bd.castShadow = bd.receiveShadow = true; G.add(bd);
    /* the parapet round the roof, 1.0 m */
    box(8, 1.0, 0.15, side, 0, 15.5, -2.62, G); box(8, 1.0, 0.15, side, 0, 15.5, -9.48, G); box(0.15, 1.0, 7, side, -3.93, 15.5, -6.05, G); box(0.15, 1.0, 7, side, 3.93, 15.5, -6.05, G);
    /* a ledge on the parapet where the stone and paper are let go */
    box(8.1, 0.06, 0.32, std('#cfc4ad'), 0, 16.03, -2.62, G);
    /* the lane in front: concrete, a drain line, the house opposite behind the camera is not needed */
    const lt = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#9b978f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${60 + 80 * Math.random()},${60 + 80 * Math.random()},${60 + 80 * Math.random()},.25)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    lt.wrapS = lt.wrapT = THREE.RepeatWrapping; lt.repeat.set(10, 6);
    const ln = plane(60, 40, texM(lt, { roughness: 1 }), G, 0, 0.0, 10, -Math.PI / 2); ln.receiveShadow = true;
    box(60, 0.12, 0.5, std('#6c6a64'), 0, 0.06, -2.3, G);
    /* neighbours on both sides, so the house stands in a city lane */
    [[-9.5, 18, '#d6c6b0'], [9.5, 12, '#c9d2d6'], [-18, 21, '#e0d3bd'], [18, 15, '#d9cfc0']].forEach(([x, h, c]) => { const n = new THREE.Mesh(new THREE.BoxGeometry(8.6, h, 7), std(c)); n.position.set(x, h / 2, -6.3); n.castShadow = n.receiveShadow = true; G.add(n);
      for (let f = 1; f < h / 3; f++) for (let j = 0; j < 3; j++) box(1.1, 1.0, 0.05, std('#5d7b8c', { roughness: 0.3 }), x - 2.6 + j * 2.6, f * 3 - 1.2, -2.78, G, false); });
    /* the water tank on the roof (1000 litre, blue plastic) and its pipe down the front to the second-floor kitchen */
    const tk = cyl(0.55, 0.55, 1.3, std('#2f6fb3', { roughness: 0.5 }), 2.4, 15.0 + 0.65, -7.0, G, 32); tk.castShadow = true;
    cyl(0.25, 0.25, 0.1, std('#2a5d96'), 2.4, 16.35, -7.0, G, 24);
    const pipeM = std('#ededed', { roughness: 0.4 });
    const pp = [[2.4, 15.1, -6.4], [2.4, 15.1, -2.48], [2.4, 4.2, -2.48], [2.4, 4.2, -2.6]];
    V.pipePts = pp.map(p => [Q87.ROOF + p[0], p[1], p[2]]);
    for (let i = 0; i < pp.length - 1; i++) { const a = v(...pp[i]), b = v(...pp[i + 1]), d = b.clone().sub(a), L = d.length(); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, L, 12), pipeM); c.position.copy(a.clone().add(b).multiplyScalar(0.5)); c.quaternion.setFromUnitVectors(v(0, 1, 0), d.normalize()); c.castShadow = true; G.add(c); }
    /* the stone (50 g, about 3.3 cm) and the paper (A6) */
    const sg = new THREE.IcosahedronGeometry(0.018, 1); { const p = sg.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * (1 + 0.25 * Math.sin(i * 1.7)), p.getY(i) * 0.75, p.getZ(i) * (1 + 0.2 * Math.cos(i))); sg.computeVertexNormals(); }
    V.stone = new THREE.Mesh(sg, std('#6d6a66', { roughness: 0.95, flatShading: true })); V.stone.castShadow = true; scene.add(V.stone);
    V.paper = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.105), std('#fbfbf6', { side: THREE.DoubleSide, roughness: 0.9 })); V.paper.castShadow = true; scene.add(V.paper);
  }

  /* ================= G2: a para grocery shop ================= */
  {
    const G = V.shop = grp(Q87.SHOP);
    const wallM = std('#e9dcc0'), wood = std('#8a5a32', { roughness: 0.6 }), dk = std('#5a3a20');
    const ft = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#b9b1a3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#9d958a'; g.lineWidth = 4; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } });
    ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(4, 3);
    plane(8, 6, texM(ft, { roughness: 0.9 }), G, 0, 0, 0, -Math.PI / 2);
    box(6, 3.0, 0.12, wallM, 0, 1.5, -2.2, G); box(0.12, 3.0, 4.4, std('#e3d3b4'), -3.0, 1.5, 0, G); box(0.12, 3.0, 4.4, std('#e3d3b4'), 3.0, 1.5, 0, G);
    box(6.2, 0.1, 4.6, std('#d8cbb0'), 0, 3.05, 0, G);
    /* shelves on the back wall: rice packets, dal jars, oil bottles, biscuit jars, soap boxes; left to right, top to bottom */
    for (let r = 0; r < 4; r++) box(5.0, 0.04, 0.42, wood, 0, 0.55 + r * 0.55, -1.95, G);
    box(0.06, 2.3, 0.42, wood, -2.5, 1.15, -1.95, G); box(0.06, 2.3, 0.42, wood, 2.5, 1.15, -1.95, G);
    const packs = []; for (let i = 0; i < 12; i++) { const p = ricePack(); p.scale.setScalar(1.0); p.position.set(-2.3 + i * 0.2, 2.24 + 0.19, -1.9); G.add(p); packs.push(p); }
    const jarM = std('#e8f2f4', { transparent: true, opacity: 0.45, roughness: 0.05 });
    [['#d6a84a', 'মসুর'], ['#e8c66a', 'মুগ'], ['#c87f3e', 'ছোলা']].forEach(([c, n], j) => { for (let i = 0; i < 3; i++) { const x = -2.2 + (j * 3 + i) * 0.5; cyl(0.1, 0.1, 0.24, jarM, x, 1.69 + 0.12, -1.9, G, 20); cyl(0.095, 0.095, 0.17, std(c, { roughness: 1 }), x, 1.69 + 0.09, -1.9, G, 20); cyl(0.105, 0.105, 0.04, std('#c62f2f'), x, 1.69 + 0.26, -1.9, G, 20); } });
    for (let i = 0; i < 14; i++) { const x = -2.3 + i * 0.33; cyl(0.045, 0.05, 0.26, std('#f2c230', { transparent: true, opacity: 0.85, roughness: 0.15 }), x, 1.14 + 0.13, -1.9, G, 16); cyl(0.02, 0.025, 0.05, std('#c62f2f'), x, 1.14 + 0.285, -1.9, G, 12); }
    for (let i = 0; i < 9; i++) { const c = ['#c0392b', '#2e86ab', '#27ae60'][i % 3]; box(0.38, 0.28, 0.26, std(c, { roughness: 0.6 }), -2.1 + i * 0.52, 0.59 + 0.14, -1.9, G); }
    /* sacks on the floor at the left, a 50 kg sack in front */
    V.sack = new THREE.Group(); G.add(V.sack); V.sack.position.set(-2.3, 0, -0.6);
    const sackT = labelTex(0.5, 0.8, (c, w, h) => { c.fillStyle = '#efe7d2'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(150,130,90,.35)'; c.lineWidth = 2; for (let i = 0; i < w; i += 6) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); } c.fillStyle = '#1f6b2e'; c.font = `bold ${Math.round(w * 0.16)}px "Hind Siliguri"`; c.textAlign = 'center'; c.fillText('চাল', w / 2, h * 0.38); c.fillStyle = '#c62f2f'; c.fillText('৫০ কেজি', w / 2, h * 0.6); }, 256);
    { const geo = new THREE.CylinderGeometry(0.25, 0.27, 0.8, 24, 6), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), f = 1 + 0.18 * Math.cos(y / 0.4 * Math.PI / 2) - 0.1; p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * f * 0.7); } geo.computeVertexNormals();
      const s = new THREE.Mesh(geo, texM(sackT, { roughness: 1 })); s.position.y = 0.4; s.castShadow = true; V.sack.add(s);
      for (let i = 0; i < 2; i++) { const s2 = s.clone(); s2.position.set(0.55 + i * 0.5, 0.4, -0.5); V.sack.add(s2); } }
    /* the counter, and on it a দাঁড়িপাল্লা */
    box(4.4, 0.95, 0.6, wood, 0.2, 0.475, 0.9, G); box(4.5, 0.05, 0.7, dk, 0.2, 0.975, 0.9, G);
    V.daripalla = grp(-1.0, 1.0, 0.85, G);
    { const br = std('#b08d3c', { metalness: 0.7, roughness: 0.35 }); cyl(0.012, 0.016, 0.42, br, 0, 0.21, 0, V.daripalla, 12); cyl(0.07, 0.08, 0.02, br, 0, 0.01, 0, V.daripalla, 24);
      const beam = V.dpBeam = grp(0, 0.42, 0, V.daripalla); box(0.5, 0.012, 0.012, br, 0, 0, 0, beam);
      V.dpPans = [-0.25, 0.25].map(x => { const pg = grp(x, 0, 0, beam); [0, 2.1, 4.2].forEach(a => { const s = cyl(0.0012, 0.0012, 0.25, std('#555'), 0.05 * Math.cos(a) / 2, -0.125, 0.05 * Math.sin(a) / 2, pg, 4); s.rotation.z = 0; });
        const pan = new THREE.Mesh(new THREE.SphereGeometry(0.09, 24, 8, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38), std('#b08d3c', { metalness: 0.7, roughness: 0.35, side: THREE.DoubleSide })); pan.position.y = -0.25 + 0.073; pg.add(pan); return pg; }); }
    /* a lump of dough on the left pan (it can be pressed flat: same mass), a 250 g weight on the right pan; a milk tin on the counter */
    V.dough = new THREE.Mesh(new THREE.SphereGeometry(0.045, 24, 16), std('#efe2c4', { roughness: 0.9 })); V.dough.position.y = -0.25 + 0.03 + 0.03; V.dpPans[0].add(V.dough);
    V.dpW = cyl(0.022, 0.025, 0.035, std('#2f3337', { metalness: 0.5 }), 0, -0.25 + 0.035, 0, V.dpPans[1], 20);
    { const tt = labelTex(0.3, 0.12, (c, w, h) => { c.fillStyle = '#1f6fb3'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = `bold ${Math.round(h * 0.32)}px "Hind Siliguri"`; c.textAlign = 'center'; c.fillText('গুঁড়া দুধ', w * 0.5, h * 0.45); c.fillStyle = '#ffd23f'; c.fillText('১ কেজি', w * 0.5, h * 0.85); });
      V.tin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.15, 32), [texM(tt, { metalness: 0.3, roughness: 0.4 }), std('#c9ccd1', { metalness: 0.8 }), std('#c9ccd1', { metalness: 0.8 })]); V.tin.position.set(0.35, 1.0 + 0.075, 0.85); V.tin.rotation.y = Math.PI; V.tin.castShadow = true; G.add(V.tin); }
    /* the spring balance on a hook bar over the counter, with the 1 kg rice packet */
    box(1.2, 0.03, 0.03, std('#6b6f74', { metalness: 0.6 }), 1.2, 2.2, 0.9, G);
    cyl(0.01, 0.01, 1.2, std('#6b6f74', { metalness: 0.6 }), 1.75, 1.6, 0.9, G, 8);
    V.shopBal = springBal('kg'); V.shopBal.g.position.set(1.2, 2.2 - 0.03, 0.9); G.add(V.shopBal.g);
    V.shopPack = ricePack(); G.add(V.shopPack);
    /* the shop's front: a tin awning and a sign */
    const sg = labelTex(3.2, 0.5, (c, w, h) => { c.fillStyle = '#1f6b2e'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = `bold ${Math.round(h * 0.6)}px "Hind Siliguri"`; c.textAlign = 'center'; c.fillText('মায়ের দোয়া স্টোর', w / 2, h * 0.72); });
    plane(3.2, 0.5, texM(sg), G, 0.2, 2.7, 1.9);
    box(6.2, 0.04, 0.9, std('#8d969c', { metalness: 0.5, roughness: 0.4 }), 0, 2.98, 2.2, G);
    V.shopL = new THREE.PointLight('#fff2d8', 0.9, 7, 1.5); V.shopL.position.set(0.5, 2.8, 0.6); G.add(V.shopL);
  }

  /* ================= G3: a mall atrium with a hexagonal glass lift ================= */
  {
    const G = V.mall = grp(Q87.LIFT), FH = 4.5;
    const tile = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e8e4dc'; g.fillRect(0, 0, w, h); g.fillStyle = '#d6d0c4'; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128); });
    tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(10, 6);
    const tm = texM(tile, { roughness: 0.35 });
    plane(30, 20, tm, G, 0, 0.001, -4, -Math.PI / 2);
    /* upper floors: slabs at the back with glass railings, and shop fronts */
    for (let f = 1; f <= 3; f++) { const y = f * FH; const sl = new THREE.Mesh(new THREE.BoxGeometry(30, 0.4, 8), [std('#f2efe8'), std('#f2efe8'), tm, std('#dcd7cc'), std('#f2efe8'), std('#f2efe8')]); sl.position.set(0, y - 0.2, -8.5); sl.castShadow = sl.receiveShadow = true; G.add(sl);
      box(30, 1.0, 0.03, std('#bfe3ef', { transparent: true, opacity: 0.35, roughness: 0.05 }), 0, y + 0.5, -4.5, G, false); box(30, 0.06, 0.08, std('#c9ccd1', { metalness: 0.7 }), 0, y + 1.03, -4.5, G, false); }
    for (let f = 0; f <= 3; f++) for (let j = 0; j < 5; j++) { const x = -12 + j * 6, c = ['#c0392b', '#2e86ab', '#27ae60', '#8e44ad', '#e67e22'][(j + f) % 5];
      box(4.6, 2.8, 0.1, std('#cfe6ee', { transparent: true, opacity: 0.55, roughness: 0.1 }), x, f * FH + 1.6, -11.0, G, false); box(4.6, 0.5, 0.12, std(c), x, f * FH + 3.25, -11.0, G, false); }
    box(30, 18, 0.2, std('#efe9de'), 0, 9, -12.6, G);
    [-14, 14].forEach(x => box(0.6, 18, 0.6, std('#e2ddd2'), x, 9, -4.6, G));
    /* the lift's guide column and its machine at the top */
    box(0.35, 4 * FH, 0.35, std('#9aa1a8', { metalness: 0.7, roughness: 0.3 }), 0, 2 * FH, -2.45, G);
    box(1.4, 0.6, 1.0, std('#7b8188', { metalness: 0.6 }), 0, 4 * FH + 0.3, -1.4, G);
    /* the car: a hexagonal glass room, radius 0.95 m, 2.3 m tall, on the column */
    const C = V.car = grp(0, 0, -1.2, G);
    const steel = std('#c9ccd1', { metalness: 0.8, roughness: 0.25 });
    const hexFloor = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.85, 0.35, 6), std('#5f6670', { metalness: 0.5, roughness: 0.4 })); hexFloor.rotation.y = Math.PI / 6; hexFloor.position.y = -0.175; hexFloor.castShadow = true; C.add(hexFloor);
    const hexTop = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.3, 6), std('#5f6670', { metalness: 0.5, roughness: 0.4 })); hexTop.rotation.y = Math.PI / 6; hexTop.position.y = 2.45; C.add(hexTop);
    const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.93, 0.93, 0.01, 6), std('#d9d4ca')); fl.rotation.y = Math.PI / 6; fl.position.y = 0.005; C.add(fl);
    const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.94, 0.94, 2.3, 6, 1, true), std('#bfe3ef', { transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.1, side: THREE.DoubleSide, depthWrite: false })); gl.rotation.y = Math.PI / 6; gl.position.y = 1.15; gl.renderOrder = 5; C.add(gl);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; cyl(0.025, 0.025, 2.3, steel, 0.94 * Math.cos(a), 1.15, 0.94 * Math.sin(a), C, 10); }
    box(1.6, 0.04, 0.04, steel, 0, 1.0, 0.82, C);
    /* the cables from the car's top to the machine */
    V.cable = cyl(0.012, 0.012, 1, std('#2b2b2b', { metalness: 0.6 }), 0, 0, -1.2, G, 6);
    /* inside: a hook under the ceiling, the spring balance (N) and a 1 kg weight */
    V.liftBal = springBal('N'); V.liftBal.g.position.set(0, 2.25, 0); C.add(V.liftBal.g);
    box(0.08, 0.04, 0.08, steel, 0, 2.29, 0, C);
    V.liftW = weight1(); C.add(V.liftW);
    V.carL = new THREE.PointLight('#ffffff', 0.7, 4, 1.5); V.carL.position.set(0, 2.1, 0.4); C.add(V.carL);
    V.mallL = new THREE.PointLight('#fff6e8', 0.0, 30, 1.2); V.mallL.position.set(0, 12, 6); G.add(V.mallL);
  }

  /* ================= G4: inside a spacecraft in orbit ================= */
  {
    const G = V.cab = grp(Q87.CAB, 1.6, 0);
    const pt = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#eef0f2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c3c8ce'; g.lineWidth = 6; for (let i = 0; i <= w; i += 128) { g.strokeRect(i + 6, 6, 116, h - 12); }
      g.fillStyle = '#9aa3ad'; for (let i = 0; i < 40; i++) g.fillRect(20 + (i % 4) * 128, 30 + Math.floor(i / 4) * 48, 18, 10); g.fillStyle = '#2e86ab'; g.fillRect(150, 200, 80, 40); g.fillStyle = '#c0392b'; g.fillRect(280, 330, 60, 30); });
    pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(3, 2);
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 6, 32, 1, true), texM(pt, { side: THREE.BackSide, roughness: 0.6 })); shell.rotation.z = Math.PI / 2; G.add(shell);
    [-3, 3].forEach(x => { const d = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), std('#dfe3e7', { side: THREE.DoubleSide })); d.rotation.y = Math.PI / 2; d.position.x = x; G.add(d); });
    /* handrails along the walls (yellow, as in the station) */
    [[0.9, 0.9], [-1.2, 0.6]].forEach(([y, z]) => box(4.5, 0.03, 0.03, std('#f2c230'), 0, y, -Math.sqrt(1.6 * 1.6 - y * y) * 0 - 1.45 + z * 0, G, false));
    /* a round window in the back wall (−z) with the Earth below: a lit blue curve with clouds, black space */
    const et = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#02030a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 80; i++) { g.fillStyle = '#fff'; g.fillRect(Math.random() * w, Math.random() * h * 0.5, 1.5, 1.5); }
      const gr = g.createRadialGradient(w * 0.5, h * 1.9, h * 1.1, w * 0.5, h * 1.9, h * 1.5); gr.addColorStop(0, '#1f5fa8'); gr.addColorStop(0.92, '#3d8fd6'); gr.addColorStop(0.97, '#9fd3ff'); gr.addColorStop(1, 'rgba(159,211,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(w * 0.5, h * 1.9, h * 1.5, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(Math.random() * w, h * 0.55 + Math.random() * h * 0.45, 30 + 40 * Math.random(), 8 + 8 * Math.random(), 0.2, 0, 7); g.fill(); } });
    const win = new THREE.Mesh(new THREE.CircleGeometry(0.42, 40), new THREE.MeshBasicMaterial({ map: et })); win.position.set(0.6, 0.25, -1.54); G.add(win);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.04, 10, 40), std('#9aa3ad', { metalness: 0.6 })); rim.position.copy(win.position); G.add(rim);
    /* a floating ball of water, and a glass turned over whose water stays in it */
    V.wball = new THREE.Mesh(new THREE.SphereGeometry(0.07, 32, 20), std('#7fc4ea', { transparent: true, opacity: 0.6, roughness: 0.05, metalness: 0.1 })); V.wball.position.set(-0.6, 0.15, -0.4); G.add(V.wball);
    V.glass = grp(-1.4, 0.45, -0.7, G);
    { const gg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.11, 24, 1, true), std('#e4f2f6', { transparent: true, opacity: 0.3, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })); V.glass.add(gg);
      const gb = new THREE.Mesh(new THREE.CircleGeometry(0.035, 24), std('#e4f2f6', { transparent: true, opacity: 0.35, side: THREE.DoubleSide })); gb.rotation.x = Math.PI / 2; gb.position.y = -0.055; V.glass.add(gb);
      const wt = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.033, 0.07, 24), std('#7fc4ea', { transparent: true, opacity: 0.6 })); wt.position.y = -0.015; V.glass.add(wt); V.glass.rotation.z = Math.PI; }
    /* a spring balance clipped to a rail, its 1 kg weight floating at the hook: the pointer at 0 */
    V.cabBal = springBal('N'); V.cabBal.g.position.set(0.9, 0.85, -0.6); G.add(V.cabBal.g); box(0.1, 0.03, 0.03, std('#f2c230'), 0.9, 0.88, -0.6, G, false);
    V.cabW = weight1(); G.add(V.cabW);
    V.cabL = new THREE.PointLight('#f4f8ff', 0.0, 6, 1.4); V.cabL.position.set(0, 1.1, 0.6); G.add(V.cabL);
  }

  /* ================= G5: on the Moon ================= */
  {
    const G = V.moon = grp(Q87.MOON);
    const gt = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#8e8b86'; g.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { const c = 110 + 60 * Math.random(); g.fillStyle = `rgba(${c},${c},${c - 4},.35)`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); }
      for (let i = 0; i < 26; i++) { const x = Math.random() * w, y = Math.random() * h, r = 10 + 60 * Math.random(); const gr = g.createRadialGradient(x, y, r * 0.2, x, y, r); gr.addColorStop(0, 'rgba(70,68,64,.55)'); gr.addColorStop(0.8, 'rgba(90,88,84,.2)'); gr.addColorStop(0.92, 'rgba(200,198,192,.5)'); gr.addColorStop(1, 'rgba(200,198,192,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
    gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(4, 4);
    const geo = new THREE.PlaneGeometry(80, 80, 80, 80), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y); p.setZ(i, r < 3 ? 0 : 0.25 * Math.sin(x * 0.35) * Math.cos(y * 0.28) + 0.4 * Math.sin(x * 0.11 + y * 0.07)); } geo.computeVertexNormals();
    const gm = new THREE.Mesh(geo, texM(gt, { roughness: 1 })); gm.rotation.x = -Math.PI / 2; gm.receiveShadow = true; G.add(gm);
    V.moonSky = new THREE.Mesh(new THREE.SphereGeometry(70, 32, 16), new THREE.MeshBasicMaterial({ color: '#000005', side: THREE.BackSide })); G.add(V.moonSky);
    { const st = new THREE.BufferGeometry(), a = []; for (let i = 0; i < 500; i++) { const th = rnd() * Math.PI * 2, ph = 0.1 + rnd() * 1.3; a.push(66 * Math.cos(ph) * Math.cos(th), 66 * Math.sin(ph), 66 * Math.cos(ph) * Math.sin(th)); } st.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); G.add(new THREE.Points(st, new THREE.PointsMaterial({ color: '#ffffff', size: 0.18 }))); }
    /* the Earth in the black sky: lit by the same sun as the ground, so its lit half faces the sun (rule 03) */
    const et = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#1f5fa8'; g.fillRect(0, 0, w, h); g.fillStyle = '#4f8f3a'; [[120, 90, 60, 40], [300, 120, 80, 50], [420, 80, 40, 60], [200, 170, 50, 25]].forEach(([x, y, a, b]) => { g.beginPath(); g.ellipse(x, y, a, b, 0.3, 0, 7); g.fill(); }); g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 30; i++) { g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 30, 7, 0.3, 0, 7); g.fill(); } g.fillStyle = '#f4f8fb'; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14); });
    V.earthM = new THREE.Mesh(new THREE.SphereGeometry(4.2, 48, 32), new THREE.MeshStandardMaterial({ map: et, roughness: 0.9 })); V.earthM.position.set(-14, 15, -55); G.add(V.earthM);
    /* the stand: an aluminium tripod with an arm; the balance (N) and the rice packet hang from it */
    const al = std('#c7ccd2', { metalness: 0.7, roughness: 0.3 });
    cyl(0.25, 0.28, 0.03, al, 0, 0.015, 0, G, 32); cyl(0.015, 0.015, 1.74, al, 0, 0.87, 0, G, 8); box(0.5, 0.025, 0.025, al, 0.22, 1.74, 0, G);
    V.moonBal = springBal('N'); V.moonBal.g.position.set(0.44, 1.72, 0); G.add(V.moonBal.g);
    V.moonPack = ricePack(); G.add(V.moonPack);
  }

  /* ================= G6: a study room with a table ================= */
  {
    const G = V.tbl = grp(Q87.TBL);
    const ft = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d9c9a8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c4b28d'; g.lineWidth = 4; for (let i = 0; i <= w; i += 128) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } });
    ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(5, 4);
    plane(8, 6, texM(ft, { roughness: 0.6 }), G, 0, 0, 0, -Math.PI / 2);
    box(8, 3, 0.12, std('#cfe0d6'), 0, 1.5, -2.0, G); box(0.12, 3, 4, std('#c3d6cb'), -3.0, 1.5, 0, G);
    const wood = std('#8a5a32', { roughness: 0.55 });
    box(1.6, 0.05, 0.8, wood, 0, 0.75, -0.8, G); [[-0.75, -0.42], [0.75, -0.42], [-0.75, -1.18], [0.75, -1.18]].forEach(([x, z]) => box(0.05, 0.75, 0.05, wood, x, 0.375, z, G));
    V.tblL = new THREE.PointLight('#fff4e0', 0.0, 6, 1.5); V.tblL.position.set(0.3, 2.4, 0.8); G.add(V.tblL);
    /* two mangoes (the mango of zones851b, rebuilt: shoulder fuller, a beak, a short stalk) */
    const mango = (L, ripe) => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const g = cv.getContext('2d'); const gr = g.createLinearGradient(0, 0, 256, 0);
      if (ripe) { gr.addColorStop(0, '#e9a93a'); gr.addColorStop(0.55, '#f2c443'); gr.addColorStop(1, '#d9c046'); } else { gr.addColorStop(0, '#4f8f2f'); gr.addColorStop(1, '#86b84a'); } g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
      if (ripe) { const rg = g.createRadialGradient(60, 40, 5, 60, 40, 70); rg.addColorStop(0, 'rgba(214,80,40,0.75)'); rg.addColorStop(1, 'rgba(214,80,40,0)'); g.fillStyle = rg; g.fillRect(0, 0, 256, 128); }
      const tx = new THREE.CanvasTexture(cv); tx.encoding = THREE.sRGBEncoding; const geo = new THREE.SphereGeometry(1, 32, 20), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const s = (y + 1) / 2, w = 0.62 + 0.13 * s - 0.1 * s * s; x *= w; z *= w * 0.88; if (y < -0.4) x += 0.18 * (-0.4 - y) * 1.2; p.setXYZ(i, x * L / 2, y * L / 2, z * L / 2); }
      geo.computeVertexNormals(); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tx, roughness: 0.45 })); m.castShadow = m.receiveShadow = true;
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.003, L * 0.25, 8), mat('#5b4a2a')); st.position.y = L / 2 + L * 0.1; m.add(st); return m; };
    V.mangoes = [-0.35, 0.35].map(x => { const m = mango(0.11, true); m.rotation.z = Math.PI / 2; m.position.set(x, 0.775 + 0.04, -0.75); G.add(m); return m; });
    /* two pomelos on a mat (village example) and two cricket balls (city example) */
    V.pomelo = []; { const pt = canvasTex(128, 64, (g, w, h) => { g.fillStyle = '#b9c94a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = 'rgba(80,110,30,.25)'; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); } });
      [-0.35, 0.35].forEach(x => { const s = sph(0.08, texM(pt, { roughness: 0.6 }), G, x, 0.775 + 0.075, -0.75, 32); s.scale.y = 0.92; V.pomelo.push(s); }); }
    V.cball = []; { const ct = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#9d1c1c'; g.fillRect(0, 0, w, h); g.fillStyle = '#f1e6d0'; g.fillRect(0, h / 2 - 5, w, 10); g.fillStyle = '#7a1414'; for (let i = 0; i < w; i += 8) { g.fillRect(i, h / 2 - 12, 3, 5); g.fillRect(i, h / 2 + 7, 3, 5); } });
      [-0.35, 0.35].forEach(x => { const s = sph(0.036, texM(ct, { roughness: 0.4 }), G, x, 0.775 + 0.036, -0.75, 32); V.cball.push(s); }); }
    V.mat87 = box(1.2, 0.006, 0.5, std('#c9a24a', { roughness: 1 }), 0, 0.778, -0.75, G, false);
    /* the stone and the paper of নিজে করো, let go 1.5 m above the floor beside the table */
    V.hStone = new THREE.Mesh(new THREE.IcosahedronGeometry(0.016, 1), std('#6d6a66', { roughness: 0.95, flatShading: true })); V.hStone.castShadow = true; G.add(V.hStone);
    V.hStone2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.045, 1), std('#77736c', { roughness: 0.95, flatShading: true })); V.hStone2.castShadow = true; G.add(V.hStone2);
    V.hPaper = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.105), std('#fbfbf6', { side: THREE.DoubleSide, roughness: 0.9 })); V.hPaper.castShadow = true; G.add(V.hPaper);
    { const cg = new THREE.IcosahedronGeometry(0.028, 2), p = cg.attributes.position; for (let i = 0; i < p.count; i++) { const f = 1 + 0.18 * Math.sin(i * 2.3) * Math.cos(i * 1.1); p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f); } cg.computeVertexNormals();
      V.hBall = new THREE.Mesh(cg, std('#f4f4ee', { roughness: 0.95, flatShading: true })); V.hBall.castShadow = true; G.add(V.hBall); }
    /* a hook arm on a stand (it moves up and down by itself: no hand), a rubber band and a 200 ml bottle of water */
    const al = std('#9aa1a8', { metalness: 0.6, roughness: 0.35 });
    V.standB = box(0.3, 0.02, 0.2, al, 1.2, 0.01, 0.4, G); V.standP = cyl(0.012, 0.012, 1.9, al, 1.2, 0.95, 0.4, G, 10);
    V.arm = grp(1.2, 1.6, 0.4, G); box(0.35, 0.03, 0.03, al, -0.17, 0, 0, V.arm); box(0.03, 0.04, 0.03, al, -0.33, -0.03, 0, V.arm);
    V.band = cyl(0.004, 0.004, 1, std('#c0392b', { roughness: 0.6 }), 0, 0, 0, G, 6);
    V.bottle = new THREE.Group(); G.add(V.bottle);
    { const prof = [[0, 0], [0.028, 0], [0.03, 0.01], [0.03, 0.13], [0.02, 0.16], [0.011, 0.17], [0.011, 0.19]].map(([a, b]) => new THREE.Vector2(a, b));
      const bo = new THREE.Mesh(new THREE.LatheGeometry(prof, 32), std('#dff1f8', { transparent: true, opacity: 0.45, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })); bo.rotation.x = Math.PI; bo.position.y = -0.01; bo.renderOrder = 3; V.bottle.add(bo);
      const wt = cyl(0.028, 0.028, 0.11, std('#7fc4ea', { transparent: true, opacity: 0.6 }), 0, -0.13, 0, V.bottle, 24); void wt;
      cyl(0.012, 0.012, 0.015, std('#2e86ab'), 0, -0.004, 0, V.bottle, 16); }
    /* a ruler standing beside the bottle, to read the band's length */
    const rt = labelTex(0.03, 0.3, (c, w, h) => { c.fillStyle = 'rgba(240,248,255,.95)'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a2e'; for (let i = 0; i <= 30; i++) { const y = h * i / 30; c.fillRect(0, y - 1, w * (i % 5 ? 0.3 : 0.55), 2); if (i % 5 === 0 && i) { c.font = `bold ${Math.round(w * 0.35)}px Arial`; c.fillText(String(i), w * 0.6, y + 5); } } }, 96);
    V.rulerB = plane(0.03, 0.3, texM(rt, { roughness: 0.4 }), G, 1.08, 1.38, 0.42);
  }

  /* ================= G7: a bare rocky hilltop above the clouds ================= */
  {
    const G = V.hill = grp(Q87.HILL);
    const rt = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#7d7466'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { const c = 90 + 70 * Math.random(); g.fillStyle = `rgba(${c},${c - 8},${c - 20},.35)`; g.fillRect(Math.random() * w, Math.random() * h, 4, 3); } });
    rt.wrapS = rt.wrapT = THREE.RepeatWrapping; rt.repeat.set(6, 3);
    const geo = new THREE.ConeGeometry(30, 14, 64, 20, true), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.08 * Math.sin(x * 0.7 + z * 0.4) + 0.05 * Math.cos(z * 1.3); p.setXYZ(i, x * n, y > 6.8 ? 6.8 + (y - 6.8) * 0.1 : y, z * n); } geo.computeVertexNormals();
    const hm = new THREE.Mesh(geo, texM(rt, { roughness: 1 })); hm.position.y = -6.9; hm.receiveShadow = true; G.add(hm);
    /* clouds below, and blue hills far away */
    for (let i = 0; i < 40; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(2 + 3 * rnd(), 16, 10), std('#ffffff', { transparent: true, opacity: 0.8, roughness: 1 })); const a = rnd() * Math.PI * 2, r = 28 + 30 * rnd(); c.position.set(r * Math.cos(a), -5 - 2 * rnd(), r * Math.sin(a)); c.scale.y = 0.35; G.add(c); }
    [[-60, -90, 30], [40, -110, 40], [100, -70, 26]].forEach(([x, z, r]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(r, r * 0.6, 32), std('#8aa3b8', { roughness: 1 })); c.position.set(x, -6, z); G.add(c); });
    /* a height sign on two poles: written left to right, in its own proportions */
    const sgt = labelTex(1.2, 0.5, (c, w, h) => { c.fillStyle = '#1f6b2e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `bold ${Math.round(h * 0.24)}px "Hind Siliguri"`; c.fillText('পাহাড়ের চূড়া', w / 2, h * 0.42); c.fillText('উচ্চতা ৯৮৬ মিটার', w / 2, h * 0.8); });
    plane(1.2, 0.5, texM(sgt), G, 0.8, 1.5, -0.6); [0.28, 1.32].forEach(x => cyl(0.03, 0.03, 1.5, std('#6b4324'), x, 0.75, -0.62, G, 8));
    V.hillBal = springBal('N'); V.hillBal.g.position.set(-0.6, 1.55, 0); G.add(V.hillBal.g);
    box(0.5, 0.025, 0.025, std('#c7ccd2', { metalness: 0.6 }), -0.6, 1.585, 0, G); cyl(0.015, 0.015, 1.6, std('#c7ccd2', { metalness: 0.6 }), -0.36, 0.8, 0, G, 8);
    V.hillW = weight1(); G.add(V.hillW);
  }
  /* far village houses on the yard's horizon (seen only in the village): brick or bamboo walls under tin roofs that rise to a ridge */
  {
    const G = V.farVil = new THREE.Group(); V.scene.add(G); G.visible = false;
    const tin = std('#8d979e', { metalness: 0.4, roughness: 0.5, side: THREE.DoubleSide }), walls = ['#b9875a', '#c9a77a', '#a8744a', '#d2b48c'];
    const roofGeo = (w, d, h) => { const sh = new THREE.Shape(); sh.moveTo(-d / 2 - 0.3, 0); sh.lineTo(0, h); sh.lineTo(d / 2 + 0.3, 0); sh.lineTo(-d / 2 - 0.3, 0); const g = new THREE.ExtrudeGeometry(sh, { depth: w + 0.6, bevelEnabled: false }); g.translate(0, 0, -(w + 0.6) / 2); return g; };
    let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) { const a = Math.PI - 1.0 + 2.0 * (i / 25) + 0.04 * r(), R = 60 + 70 * r(), x = 840 + R * Math.cos(a), z = -4 + R * Math.sin(a);
      const w = 6 + 4 * r(), d = 4 + 2 * r(), h = 2.6 + 0.6 * r(), H = new THREE.Group(); H.position.set(x, 0, z); H.rotation.y = r() * Math.PI; G.add(H);
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), std(walls[i % 4], { roughness: 0.95 })); b.position.y = h / 2; H.add(b);
      const ro = new THREE.Mesh(roofGeo(w, d, 1.4), tin); ro.rotation.y = Math.PI / 2; ro.position.y = h; H.add(ro); }
  }
  V.all = [V.roof, V.shop, V.mall, V.cab, V.moon, V.tbl, V.hill];
};

/* hang a load under a spring balance's hook */
function hang87(bal, load, dy = 0) { const g = bal.g, y = bal.hookY(); load.position.set(g.position.x, g.position.y + y - 0.006 + dy, g.position.z); }

frameV3 = function (o) {
  _f87(o);
  const V = V87, q = o.v87 || {};
  V.roof.visible = !!q.roof; V.shop.visible = !!q.shop; V.mall.visible = !!q.lift; V.cab.visible = !!q.cab; V.moon.visible = !!q.moon; V.tbl.visible = !!q.tbl; V.hill.visible = !!q.hill;
  /* yard: the ball (q.toss = seconds since the throw), rain (q.rain = seconds) */
  /* in the village yard the city's buildings (the street zone, wholly west of x 760) are hidden, so no town stands beside the village */
  if (!V.cityObjs) { V.cityObjs = []; const bb = new THREE.Box3(); V.scene.children.forEach(o => { if (o.isLight || o.isCamera || V.all.includes(o)) return; bb.setFromObject(o); if (isFinite(bb.max.x) && bb.max.x < 760 && bb.min.x > -400) V.cityObjs.push(o); }); }
  { const vil = q.toss !== undefined || q.rain !== undefined || !!q.village; V.farVil.visible = vil; V.cityObjs.forEach(o => { if (vil) { if (o.userData.v87 === undefined) o.userData.v87 = o.visible; o.visible = false; } else if (o.userData.v87 !== undefined) { o.visible = o.userData.v87; delete o.userData.v87; } }); }
  V.tball.visible = q.toss !== undefined;
  if (V.tball.visible) { const t = q.toss; V.tball.position.set(TOSS87.x, t < 0 ? TOSS87.y0 : TOSS87.y(Math.min(t, TOSS87.T)) + 0.034, TOSS87.z); V.tball.rotation.set(t * 6, t * 2, 0); }
  V.bucket.visible = q.rain !== undefined; V.rain.forEach(d => d.visible = q.rain !== undefined);
  if (q.rain !== undefined) { V.rain.forEach(d => { const u = ((q.rain * 1.0 + d.userData.ph * 0.77) % 0.77), y = 2.93 - 0.5 * 9.8 * u * u; d.position.set(d.userData.x, Math.max(0.05, y), -5.45); d.scale.y = 1 + 9.8 * u * 0.4; }); V.bucketW.position.y = 0.06 + 0.12 * Math.min(1, q.rain / 20); }
  /* roof: the stone and the paper (q.roof = {t: seconds since letting go (negative = still held at the ledge)}) */
  V.stone.visible = V.paper.visible = !!(q.roof && q.roof.t !== undefined);
  if (V.stone.visible) { const t = q.roof.t, X = DROP87.x, Z = DROP87.z;
    if (t < 0) { V.stone.position.set(X - 0.2, 16.08, Z - 0.02); V.paper.position.set(X + 0.2, 16.07, Z - 0.02); V.paper.rotation.set(-Math.PI / 2, 0, 0); }
    else { V.stone.position.set(X - 0.2, DROP87.stone(t), Z + 0.15); const pp = DROP87.paper(t); V.paper.position.set(X + 0.2 + pp.x, pp.y, Z + 0.2); V.paper.rotation.set(-Math.PI / 2 + pp.rx, 0, pp.rz); } }
  /* shop: the rice packet on the balance (q.shop.load in kg, 0..1, the packet coming down onto the hook) */
  if (q.shop) { const ld = q.shop.load === undefined ? 1 : q.shop.load; V.shopBal.set(ld); hang87(V.shopBal, V.shopPack); V.shopPack.visible = q.shop.pack !== false; V.shopPack.rotation.y = 0.1 * Math.sin((q.shop.sw || 0)); V.shopL.intensity = 0.9;
    if (V.dpBeam) V.dpBeam.rotation.z = q.shop.dp || 0; const fl = q.shop.flat || 0; V.dough.scale.set(1 + 0.8 * fl, 1 - 0.6 * fl, 1 + 0.8 * fl); V.dough.position.y = -0.25 + 0.03 + 0.03 * (1 - 0.6 * fl); }
  else V.shopL.intensity = 0;
  /* lift: q.lift = {y: car floor height (m), read: N on the balance} */
  if (q.lift) { const y = q.lift.y || 0, r = q.lift.read === undefined ? 9.8 : q.lift.read; V.car.position.y = y; V.liftBal.set(r); hang87(V.liftBal, V.liftW, q.lift.float || 0); V.liftW.rotation.y = q.lift.ry === undefined ? -2.85 : q.lift.ry;
    const top = 4 * 4.5, cy = y + 2.6; V.cable.visible = !q.lift.cut; V.cable.position.y = (cy + top) / 2; V.cable.scale.y = Math.max(0.01, top - cy); V.carL.intensity = 0.7; V.mallL.intensity = 0.8; }
  else { V.carL.intensity = 0; V.mallL.intensity = 0; }
  /* cabin: q.cab = {t} seconds, things drift slowly */
  if (q.cab) { const t = q.cab.t || 0; V.cabL.intensity = 1.2; V.cabBal.set(0); hang87(V.cabBal, V.cabW, -0.05 - 0.02 * Math.sin(t * 0.7)); V.cabW.rotation.set(0.3 * Math.sin(t * 0.4), t * 0.2, 0.2 * Math.sin(t * 0.5));
    V.wball.position.set(-0.6 + 0.08 * Math.sin(t * 0.5), 0.15 + 0.05 * Math.sin(t * 0.8), -0.4); const w = 1 + 0.06 * Math.sin(t * 3); V.wball.scale.set(w, 1 / w, 1); V.glass.position.y = 0.45 + 0.03 * Math.sin(t * 0.6); V.glass.rotation.y = t * 0.15;
    if (V.sun) V.sun.intensity = 0.15; if (V.hemi) V.hemi.intensity = 0.25; }
  else V.cabL.intensity = 0;
  /* moon: q.moon = {read: N} */
  if (q.moon) { V.moonBal.set(q.moon.read === undefined ? 9.8 / 6 : q.moon.read); hang87(V.moonBal, V.moonPack); if (V.hemi) V.hemi.intensity = 0.12; if (V.sun) V.sun.intensity = 1.5; }
  /* table: q.tbl = {show: 'mango'|'pomelo'|'cball'|'drop'|'band', gap: half distance between the two (m), drop: {t, crumple}, band: {a: arm offset (m), k: stretch factor}} */
  if (q.tbl) { const s = q.tbl.show || '', gp = q.tbl.gap === undefined ? 0.35 : q.tbl.gap; V.tblL.intensity = 0.8;
    V.mangoes.forEach((m, i) => { m.visible = s === 'mango'; m.position.x = (i ? 1 : -1) * gp; });
    V.pomelo.forEach((m, i) => { m.visible = s === 'pomelo'; m.position.x = (i ? 1 : -1) * gp; }); V.mat87.visible = s === 'pomelo';
    V.cball.forEach((m, i) => { m.visible = s === 'cball'; m.position.x = (i ? 1 : -1) * gp; });
    const dr = q.tbl.drop; V.hStone.visible = V.hPaper.visible = V.hBall.visible = V.hStone2.visible = false;
    if (s === 'drop' && dr) { const t = dr.t, H = 1.2, X = 0.2, Z = 0.25; V.hStone.visible = true;
      const ys = t < 0 ? H : Math.max(0.012, H - 0.5 * 9.8 * t * t); V.hStone.position.set(X - 0.15, ys, Z);
      if (dr.two) { V.hStone2.visible = true; V.hStone2.position.set(X + 0.15, t < 0 ? H : Math.max(0.04, H - 0.5 * 9.8 * t * t), Z); }
      else if (dr.crumple) { V.hBall.visible = true; const vt = 6.0, tau = vt / 9.8, yb = t < 0 ? H : Math.max(0.025, H - vt * (t - tau * (1 - Math.exp(-t / tau)))); V.hBall.position.set(X + 0.15, yb, Z); }
      else { V.hPaper.visible = true; const v = 1.0, tau = 0.1, yp = t < 0 ? H : Math.max(0.004, H - v * (t - tau * (1 - Math.exp(-Math.max(0, t) / tau)))); const sw = t < 0 ? 0 : t;
        V.hPaper.position.set(X + 0.18 + 0.12 * Math.sin(sw * 2.4), yp, Z); V.hPaper.rotation.set(-Math.PI / 2 + 0.25 * Math.sin(sw * 1.7), 0, 0.5 * Math.cos(sw * 2.4) * (t < 0 ? 0 : 1)); } }
    const bd = q.tbl.band; V.arm.visible = V.band.visible = V.bottle.visible = V.rulerB.visible = V.standB.visible = V.standP.visible = !!bd;
    if (bd) { V.arm.position.y = 1.6 + (bd.a || 0); const L = 0.12 * (bd.k || 1), top = [1.2 - 0.33, V.arm.position.y - 0.05, 0.4];
      V.band.position.set(top[0], top[1] - L / 2, top[2]); V.band.scale.y = L; V.bottle.position.set(top[0], top[1] - L, top[2]); V.rulerB.position.set(1.2 - 0.33 - 0.07, V.arm.position.y - 0.05 - 0.15 + (bd.a || 0) * 0, 0.42); } }
  else V.tblL.intensity = 0;
  /* hill: q.hill = {read} */
  if (q.hill) { V.hillBal.set(q.hill.read === undefined ? 9.8 : q.hill.read); hang87(V.hillBal, V.hillW); }
  /* black sky in space and on the Moon */
  if (V.skySave === undefined) V.skySave = V.scene.background;
  V.scene.background = (q.moon || q.cab) ? new THREE.Color('#000005') : V.skySave;
};

/* cameras of these places: level (upright things stay upright), near 2 cm */
const CV87 = {};
['YARD', 'ROOF', 'SHOP', 'LIFT', 'CAB', 'MOON', 'TBL', 'HILL'].forEach(k => { CV87[k.toLowerCase()] = (pos, look, fov = 40, lvl = true) => ({ pos: [Q87[k] + pos[0], pos[1], pos[2]], look: [Q87[k] + look[0], look[1], look[2]], fov, level: lvl, near: 0.02 }); });
