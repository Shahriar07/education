/* Chapter 1 video 2: new things, through the same hooks as zones1.js. Metres.
   On the dining table (K1): a sheet of paper with a 7.0 cm line and a 5 mm thick wooden ruler (fig 1.1); a stack of 5 taka
   coins beside an upright ruler (fig 1.2); an equal-arm balance with a 100 g weight and glass marbles; a 1 kg weight; a strip of
   tablets. In the room: a door frame with pencil height marks and a two-sided tape (inches and cm). K4 (x 8600): a small
   museum: the kilogram standard under two glass covers and the metre bar. A kilometre post beside the highway (zones3). */
const COIN = { R: 0.0269 / 2, T: 0.0020 };                 // 5 taka steel coin: 12-sided, 26.9 mm across, 2.0 mm thick
const MARB = { R: 0.0078, M: 5.0 };                        // glass marble 15.6 mm: 4/3 pi 0.78^3 cm^3 x 2.5 g/cm^3 = 5.0 g
const RUL = { L: 0.30, W: 0.03, T: 0.005 };                // clear plastic ruler: 30 cm long, 3 cm wide, 5 mm thick
/* the 7.0 cm line on the paper runs along the ruler's marked near edge (at K1.Z + 0.0285), 2 mm in front of it, as in fig 1.1 */
const LINE_Z = 0.0305;
const DOOR = { X: 2.6, W: 0.9, H: 2.1 };                    // door in the back wall of the K1 room (x local), frame posts 0.07 m
const K4 = { X: 8600 };
const BAL = { X: 0.05, Z: -0.05, H: 0.36, ARM: 0.13, DROP: 0.16 };   // the balance on the table: pivot 0.36 m up, arms 0.13 m

let V1B = null;
const _b1b = buildV3, _f1b = frameV3;
buildV3 = function (k) {
  _b1b(k);
  const { scene, box, cyl, mat, canvasTex } = k, G = V1.G, TY = K1.TY;
  const steel = mat('#c9ced3', { metalness: 0.85, roughness: 0.3 }), brass = mat('#c9a24a', { metalness: 0.8, roughness: 0.3 });
  /* ---- door frame with height marks and a two-sided tape ---- */
  const door = new THREE.Group(); G.add(door);
  const fr = mat('#efe7d6'); box(0.07, DOOR.H, 0.06, fr, DOOR.X - DOOR.W / 2 - 0.035, DOOR.H / 2, -2.42, door); box(0.07, DOOR.H, 0.06, fr, DOOR.X + DOOR.W / 2 + 0.035, DOOR.H / 2, -2.42, door);
  box(DOOR.W + 0.14, 0.07, 0.06, fr, DOOR.X, DOOR.H + 0.035, -2.42, door); box(DOOR.W, DOOR.H, 0.04, mat('#8a5a30'), DOOR.X, DOOR.H / 2, -2.43, door);
  cyl(0.02, 0.02, 0.05, brass, DOOR.X - DOOR.W / 2 + 0.08, 1.0, -2.39, door, 10).rotation.x = Math.PI / 2;
  [1.18, 1.32, 1.46, 1.626].forEach((h, i) => box(0.05, 0.0035, 0.002, mat(i === 3 ? '#c0392b' : '#3b3b3b'), DOOR.X + DOOR.W / 2 + 0.035, h, -2.388, door, false));
  /* the tape: 1 inch = 2.54 cm; inch marks on its left edge, cm marks on its right edge, from the floor up to 1.9 m */
  /* the canvas has the tape's own proportions (0.05 m x 1.9 m = 200 x 7600 px, 4000 px per metre; the numbers are 1 cm tall, as on a real tape), so its numbers are not stretched */
  const TW = 0.05, TH = 1.9, PXM = 4000;
  const tapeT = canvasTex(TW * PXM, TH * PXM, (g, w, h) => { g.fillStyle = '#f5d33b'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a2e';
    g.font = '700 40px "Hind Siliguri"'; g.textBaseline = 'middle';
    for (let i = 0; i <= 74; i++) { const y = h - i * 0.0254 * PXM, L = i % 12 === 0 ? 30 : i % 6 === 0 ? 24 : 16; g.fillRect(0, y - 2, L, 4); if (i % 2 === 0 && i > 0) g.fillText(BN(i), 34, y); }
    g.fillStyle = '#c0392b'; g.textAlign = 'right';
    for (let c = 0; c <= 190; c++) { const y = h - c * 0.01 * PXM, L = c % 10 === 0 ? 28 : c % 5 === 0 ? 20 : 12; g.fillRect(w - L, y - 1.5, L, 3); if (c % 10 === 0 && c > 0) g.fillText(BN(c), w - 32, y); } });
  const tape = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshStandardMaterial({ map: tapeT, roughness: 0.6 })); tape.position.set(DOOR.X + DOOR.W / 2 + 0.115, TH / 2, -2.437); door.add(tape);
  /* ---- the ruler on paper with a 7.0 cm line ---- */
  const rulG = new THREE.Group(); G.add(rulG);
  const paper = new THREE.Mesh(new THREE.BoxGeometry(0.297, 0.0008, 0.21), mat('#fbfbf6', { roughness: 0.9 })); paper.position.set(0, TY + 0.0004, K1.Z); paper.receiveShadow = true; rulG.add(paper);
  const line = box(0.07, 0.0003, 0.0022, mat('#1a1a2e'), -0.05 + 0.035, TY + 0.0009, K1.Z + LINE_Z, rulG, false);
  /* a clear plastic ruler, 5 mm thick, so the line shows through it; the marks are printed on its top face along the near edge.
     The marks' canvas keeps the ruler's proportions (0.30 x 0.03 m = 2000 x 200 px) */
  const rt = canvasTex(2000, 200, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#1a1a2e'; g.font = '700 40px "Hind Siliguri"'; g.textAlign = 'center'; const pm = w / RUL.L;
    for (let mm = 0; mm <= 280; mm++) { const x = 0.01 * pm + mm * 0.001 * pm, L = mm % 10 === 0 ? 70 : mm % 5 === 0 ? 50 : 32; g.fillRect(x - 2, h - L, 4, L); if (mm % 10 === 0) g.fillText(BN(mm / 10), x, h - 84); } });
  const rul = new THREE.Group();
  const rb = new THREE.Mesh(new THREE.BoxGeometry(RUL.L, RUL.T, RUL.W), new THREE.MeshStandardMaterial({ color: '#d6ecf5', transparent: true, opacity: 0.3, roughness: 0.08, metalness: 0.05, depthWrite: false })); rb.renderOrder = 2; rul.add(rb);
  const rm = new THREE.Mesh(new THREE.PlaneGeometry(RUL.L, RUL.W), new THREE.MeshBasicMaterial({ map: rt, transparent: true, depthWrite: false })); rm.rotation.x = -Math.PI / 2; rm.position.y = RUL.T / 2 + 0.0002; rm.renderOrder = 3; rul.add(rm);
  const redge = new THREE.Mesh(new THREE.BoxGeometry(RUL.L, RUL.T, 0.0008), new THREE.MeshStandardMaterial({ color: '#9cc9dd', transparent: true, opacity: 0.6 })); redge.position.z = RUL.W / 2; rul.add(redge);
  rul.position.set(-0.05 - 0.01 + RUL.L / 2, TY + 0.0008 + RUL.T / 2, K1.Z + 0.03 - 0.0015 - RUL.W / 2); rulG.add(rul);   // its 0 mark (1 cm from its end) on the line's start, the marked edge on the line
  /* ---- 5 taka coins and an upright ruler ---- */
  const coinT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c8ccd0'; g.fillRect(0, 0, w, h); g.fillStyle = '#9aa0a6'; for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24; g.beginPath(); g.arc(128 + 108 * Math.cos(a), 128 + 108 * Math.sin(a), 4, 0, 7); g.fill(); }
    g.fillStyle = '#7d848b'; g.font = '700 96px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('৫', 128, 120); g.font = '700 40px "Hind Siliguri"'; g.fillText('টাকা', 128, 178); });
  const coinGeo = new THREE.CylinderGeometry(COIN.R, COIN.R, COIN.T, 12);
  const coinM = [mat('#b9bec3', { metalness: 0.8, roughness: 0.35 }), new THREE.MeshStandardMaterial({ map: coinT, metalness: 0.6, roughness: 0.35 }), mat('#b9bec3', { metalness: 0.8, roughness: 0.35 })];
  const coins = []; for (let i = 0; i < 12; i++) { const c = new THREE.Mesh(coinGeo, coinM); c.castShadow = true; c.rotation.y = i * 0.21; G.add(c); coins.push(c); }
  /* the same ruler stood on its end: turned a quarter about z (length up, 0 mark at the bottom) and a quarter about y (marks to the camera) */
  const upr = rul.clone(); G.add(upr);
  /* ---- an equal-arm balance with a 100 g weight and marbles ---- */
  const bal = new THREE.Group(); G.add(bal);
  box(0.2, 0.015, 0.12, mat('#5c4033'), BAL.X, TY + 0.0075, K1.Z + BAL.Z, bal); cyl(0.006, 0.008, BAL.H, steel, BAL.X, TY + BAL.H / 2, K1.Z + BAL.Z, bal, 12);
  const beam = new THREE.Group(); beam.position.set(BAL.X, TY + BAL.H, K1.Z + BAL.Z); bal.add(beam);
  box(2 * BAL.ARM + 0.01, 0.006, 0.006, steel, 0, 0, 0, beam); box(0.004, 0.05, 0.003, mat('#c0392b'), 0, 0.03, 0.005, beam);
  const pan = () => { const p = new THREE.Group(); bal.add(p); const d = new THREE.Mesh(new THREE.SphereGeometry(0.045, 24, 8, 0, Math.PI * 2, Math.PI * 0.6, Math.PI * 0.4), mat('#b08a3c', { metalness: 0.7, roughness: 0.35, side: THREE.DoubleSide })); d.position.y = 0.036; p.add(d);
    const strs = [0, 1, 2].map(i => { const s = cyl(0.0007, 0.0007, 1, mat('#555'), 0, 0, 0, p, 4); s.userData.a = i * 2 * Math.PI / 3; return s; }); p.userData.strs = strs; return p; };
  const panL = pan(), panR = pan();
  const w100 = new THREE.Group(); panL.add(w100); cyl(0.0105, 0.0115, 0.028, brass, 0, 0.0145, 0, w100, 20); cyl(0.005, 0.006, 0.008, brass, 0, 0.032, 0, w100, 12); const wk = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 12, 8), brass); wk.position.y = 0.039; w100.add(wk);
  const marbleCols = ['#3d8ad8', '#e05a4f', '#3fae6a', '#f0b93a', '#8e5bd1'];
  const marbles = []; for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(MARB.R, 16, 12), new THREE.MeshStandardMaterial({ color: marbleCols[i % 5], transparent: true, opacity: 0.88, roughness: 0.08, metalness: 0.1 })); m.castShadow = true; panR.add(m); marbles.push(m); }
  /* marble places in the pan: a packed heap, rings of 1, 6, 12 on the bottom and a second layer */
  const mpos = []; [[0, 0, 1], [0.016, 0, 6], [0.031, 0, 12], [0.009, 0.014, 3]].forEach(([r, y, n]) => { for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + r * 40; mpos.push([r * Math.cos(a), 0.0005 + MARB.R + y + 0.5 * r * r / 0.045, r * Math.sin(a)]); } });
  /* ---- a 1 kg weight (a brass cylinder with a knob, as in a shop) ---- */
  const kg1 = new THREE.Group(); G.add(kg1); cyl(0.024, 0.026, 0.066, brass, 0, 0.033, 0, kg1, 28); cyl(0.011, 0.013, 0.012, brass, 0, 0.072, 0, kg1, 16); const kk = new THREE.Mesh(new THREE.SphereGeometry(0.016, 16, 10), brass); kk.position.y = 0.088; kg1.add(kk);
  kg1.children.forEach(c => c.castShadow = true);
  /* ---- a strip of tablets in its box ---- */
  const medT = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2e86de'; g.fillRect(0, 0, w, 60); g.fillStyle = '#1a1a2e'; g.font = '700 74px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('৫০০ মিগ্রা', w / 2, 170); });
  const med = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.055), [mat('#fff'), mat('#fff'), mat('#fff'), mat('#fff'), new THREE.MeshStandardMaterial({ map: medT }), mat('#fff')]); med.castShadow = true; G.add(med);
  /* ---- K4: the museum: dark wall, grey floor, two lit pedestals ---- */
  const MG = new THREE.Group(); MG.position.set(K4.X, 0, 0); scene.add(MG); MG.visible = false;
  box(8, 0.1, 6, mat('#8d9096', { roughness: 0.8 }), 0, -0.05, 0, MG, false); box(8, 3.2, 0.1, mat('#33404f'), 0, 1.6, -2.5, MG);
  const ped = x => { box(0.5, 1.0, 0.5, mat('#b9b2a4', { roughness: 0.9 }), x, 0.5, -1.0, MG); };
  ped(-1.0); ped(1.0);
  /* the kilogram standard: a plain metal cylinder, height = diameter = 39 mm, under two glass covers */
  const pt = mat('#d7d9db', { metalness: 0.95, roughness: 0.18 });
  cyl(0.0195, 0.0195, 0.039, pt, -1.0, 1.0 + 0.0195 + 0.004, -1.0, MG, 40); cyl(0.06, 0.06, 0.008, mat('#bfc3c7', { metalness: 0.7 }), -1.0, 1.004, -1.0, MG, 40);
  const glass = new THREE.MeshStandardMaterial({ color: '#eef8fb', transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  [[0.055, 0.09], [0.075, 0.13]].forEach(([r, h]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, true), glass); c.position.set(-1.0, 1.008 + h / 2, -1.0); MG.add(c);
    const top = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2), glass); top.position.set(-1.0, 1.008 + h, -1.0); MG.add(top); });
  /* the metre bar: 1.02 m, with a fine line near each end, 1 m apart, on two rollers */
  const bar = mat('#d0d3d6', { metalness: 0.9, roughness: 0.22 });
  box(1.02, 0.02, 0.02, bar, 1.0, 1.06, -1.0, MG); [-0.5, 0.5].forEach(dx => box(0.002, 0.0205, 0.012, mat('#1a1a2e'), 1.0 + dx, 1.061, -1.0, MG, false));
  [-0.3, 0.3].forEach(dx => { const r = cyl(0.012, 0.012, 0.05, steel, 1.0 + dx, 1.038, -1.0, MG, 16); r.rotation.x = Math.PI / 2; });
  [-1.0, 1.0].forEach(x => { const sp = new THREE.SpotLight('#fff7e6', 2.2, 7, 0.45, 0.5, 1); sp.position.set(x, 2.9, 0.6); sp.target.position.set(x, 1.0, -1.0); MG.add(sp); MG.add(sp.target); });
  const ml = new THREE.PointLight('#ffffff', 0.6, 9, 1); ml.position.set(0, 2.2, 1.5); MG.add(ml);
  /* ---- a kilometre post beside the highway ---- */
  const kmT = canvasTex(256, 384, (g, w, h) => { g.fillStyle = '#fbfbf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2c230'; g.fillRect(0, 0, w, 120); g.fillStyle = '#1a1a2e'; g.textAlign = 'center';
    g.font = '700 64px "Hind Siliguri"'; g.fillText('সিলেট', w / 2, 90); g.font = '700 84px "Hind Siliguri"'; g.fillText('১৮০', w / 2, 250); g.font = '700 54px "Hind Siliguri"'; g.fillText('কিমি', w / 2, 330); });
  const KMX = Z3.HWY + 300, km = new THREE.Group(); km.position.set(KMX, 0, -5.0); scene.add(km); km.visible = false;
  box(0.32, 0.8, 0.14, [mat('#fbfbf6'), mat('#fbfbf6'), mat('#f2c230'), mat('#fbfbf6'), new THREE.MeshStandardMaterial({ map: kmT }), mat('#fbfbf6')], 0, 0.4, 0, km);
  const kmTop = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 24, 1, false, Math.PI / 2, Math.PI), mat('#f2c230')); kmTop.rotation.set(Math.PI / 2, 0, 0); kmTop.position.y = 0.8; km.add(kmTop);
  /* a pencil: yellow six-sided body 17.5 cm, sharpened wooden cone and graphite tip */
  const pen = new THREE.Group(); G.add(pen);
  const pb = cyl(0.0037, 0.0037, 0.155, mat('#f2c230', { roughness: 0.5 }), 0, 0, 0, pen, 6); pb.rotation.z = Math.PI / 2; pb.position.x = -0.0775 + 0.0775;
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.0037, 0.0012, 0.017, 6), mat('#e8c79a')); cone.rotation.z = -Math.PI / 2; cone.position.x = 0.0775 + 0.0085; pen.add(cone);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0002, 0.003, 8), mat('#333')); tip.rotation.z = -Math.PI / 2; tip.position.x = 0.0775 + 0.017 + 0.0015; pen.add(tip);
  const er = cyl(0.0038, 0.0038, 0.008, mat('#e57d8f'), -0.0775 - 0.004, 0, 0, pen, 12); er.rotation.z = Math.PI / 2; pen.children.forEach(c => c.castShadow = true);
  V1B = { pen, door, rulG, coins, upr, bal, beam, panL, panR, marbles, mpos, kg1, med, MG, km, KMX };
};

/* o.v2 = { door, ruler, coins: n, bal: {n (marbles), tilt (rad, + = right pan down)}, kg1: [x, z], med: [x, z], museum, km } */
frameV3 = function (o) {
  _f1b(o);
  const V = V1B, q = o.v2 || {}, TY = K1.TY;
  V.MG.visible = !!q.museum; V.km.visible = !!q.km;
  V.door.visible = !!q.door; V.rulG.visible = !!q.ruler;
  const n = q.coins === undefined ? -1 : q.coins;
  V.coins.forEach((c, i) => { c.visible = i < n; c.position.set(0.02, TY + COIN.T / 2 + i * COIN.T, K1.Z + 0.02); });
  V.upr.visible = n >= 0; V.upr.position.set(0.02 - COIN.R - 0.003 - RUL.W / 2, TY + RUL.L / 2 - 0.01, K1.Z + 0.02);   /* turned up, its 3 cm width lies along x */ V.upr.rotation.set(0, Math.PI / 2, Math.PI / 2);
  V.bal.visible = !!q.bal;
  if (q.bal) { const th = q.bal.tilt || 0; V.beam.rotation.z = -th;
    [[V.panL, -1], [V.panR, 1]].forEach(([p, s]) => { const hx = BAL.X + s * BAL.ARM * Math.cos(th), hy = TY + BAL.H - s * BAL.ARM * Math.sin(th), bot = hy - BAL.DROP;
      p.position.set(hx, bot, K1.Z + BAL.Z);
      p.userData.strs.forEach(st => { const a = st.userData.a, ex = 0.04 * Math.cos(a), ez = 0.04 * Math.sin(a), top = new THREE.Vector3(0, BAL.DROP, 0), end = new THREE.Vector3(ex, 0.03, ez), d = top.clone().sub(end);
        st.position.copy(end.clone().add(top).multiplyScalar(0.5)); st.scale.set(1, d.length(), 1); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }); });
    V.marbles.forEach((m, i) => { m.visible = i < q.bal.n; if (m.visible) m.position.set(...V.mpos[i]); }); }
  V.kg1.visible = !!q.kg1; if (q.kg1) V.kg1.position.set(q.kg1[0], TY, K1.Z + q.kg1[1]);
  V.pen.visible = !!q.pen; if (q.pen) V.pen.position.set(q.pen[0], TY + 0.0045 + (q.pen[2] || 0), K1.Z + q.pen[1]);
  V.med.visible = !!q.med; if (q.med) V.med.position.set(q.med[0], TY + 0.0125, K1.Z + q.med[1]);
};
const C2 = {
  door: () => ({ pos: [K1.X + DOOR.X + 0.38, 1.62, -1.45], look: [K1.X + DOOR.X + 0.47, 1.58, -2.44], fov: 34, level: true }),
  doorWide: () => ({ pos: [K1.X + DOOR.X + 0.1, 1.3, 1.6], look: [K1.X + DOOR.X + 0.1, 1.15, -2.44], fov: 44, level: true }),
  coins: () => ({ pos: [K1.X + 0.008, K1.TY + 0.05, K1.Z + 0.17], look: [K1.X + 0.008, K1.TY + 0.016, K1.Z + 0.02], fov: 30, level: true }),
  table: (dx = 0, h = 0.2, d = 0.62, fov = 34) => ({ pos: [K1.X + dx, K1.TY + h, K1.Z + d], look: [K1.X + dx, K1.TY + 0.06, K1.Z - 0.02], fov, level: true }),
  museum: x => ({ pos: [K4.X + x, 1.25, 0.2], look: [K4.X + x, 1.05, -1.0], fov: 30, level: true }),
  km: () => ({ pos: [Z3.HWY + 298.2, 1.05, -2.9], look: [Z3.HWY + 300.3, 0.55, -5.0], fov: 44 })
};
