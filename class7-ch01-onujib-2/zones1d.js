/* Chapter 1 video 3, scene 6 (temperature) and 7: new places and things, through the same hooks. Metres.
   K8 (x 9000): a living room with a TV on a low cabinet, showing the weather news "ঢাকা ৩২ °সে", and a radio beside it.
   TH: a clinical (doctor's) mercury thermometer, 12.5 cm long, scale 94 to 108 °F above and 35 to 42 °C below (fig 1.6,
       written as a real one: approved 2026-12-04). 94 °F sits 2.5 cm from the bulb end and 108 °F at 10.5 cm,
       so 1 °F = 0.08 / 14 m = 5.71 mm; the °C marks are placed by °F = °C × 9/5 + 32 (the formula is not shown).
   K9 (x 9100): the side of a chest in a half-sleeve shirt with the upper arm pressed down over a thermometer in the armpit
       (my decision, 2026-12-04: an armpit may be drawn; no head, face or whole body: the torso ends at the shoulders and
       the camera never shows above them). */
const K8 = { X: 9000, W: 4.0, D: 3.4, H: 2.8, CW: 1.5, CH: 0.5, CD: 0.42, TVW: 1.0, TVH: 0.58 };
K8.TVY = K8.CH + 0.06 + K8.TVH / 2; K8.TVZ = -K8.D / 2 + 0.25;
const TH = { L: 0.125, R: 0.0034, X94: 0.025, X108: 0.105, BULB: 0.011 };
const thX = F => TH.X94 + (F - 94) * (TH.X108 - TH.X94) / 14;
const K9 = { X: 9100, Y: 1.15 };
/* the thermometer in the armpit: bulb end at the hollow between arm and chest, stem out to the front and a little down */
K9.BULB = [K9.X + 0.17, K9.Y + 0.205, 0.0]; K9.DIR = (() => { const v = [-0.1, -0.35, 1], n = Math.hypot(...v); return v.map(a => a / n); })();

let V3D = null; const KST = { V: 50e-6, H: 0.04 };
const _b1d = buildV3, _f1d = frameV3;
buildV3 = function (k) {
  _b1d(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const BN = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  /* ---------- K8 living room ---------- */
  const R = new THREE.Group(); R.position.x = K8.X; scene.add(R);
  const tile = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d8c7a8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a8946f'; g.lineWidth = 5; g.strokeRect(2, 2, 252, 252); for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(120,95,60,${Math.random() * 0.12})`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); } });
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(K8.W / 0.6, K8.D / 0.6);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(K8.W, K8.D), new THREE.MeshStandardMaterial({ map: tile, roughness: 0.6 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; R.add(fl);
  const wallM = mat('#9fc7b5', { roughness: 0.95 });
  box(K8.W, K8.H, 0.1, wallM, 0, K8.H / 2, -K8.D / 2 - 0.05, R);
  box(0.1, K8.H, K8.D, wallM, -K8.W / 2 - 0.05, K8.H / 2, 0, R); box(0.1, K8.H, K8.D, wallM, K8.W / 2 + 0.05, K8.H / 2, 0, R);
  /* a window on the left of the back wall */
  box(0.9, 1.0, 0.04, mat('#cfe8f7', { emissive: '#9cc8e8', emissiveIntensity: 0.5 }), -1.35, 1.55, -K8.D / 2 + 0.01, R);
  [[0.98, 0.06, 0, 2.06], [0.98, 0.06, 0, 1.04], [0.06, 1.06, -0.46, 1.55], [0.06, 1.06, 0.46, 1.55], [0.04, 1.0, 0, 1.55]].forEach(([w, h, dx, y]) => box(w, h, 0.06, mat('#f4f1ea'), -1.35 + dx, y, -K8.D / 2 + 0.03, R));
  /* low wooden cabinet */
  const wood = mat('#7a4b2a', { roughness: 0.6 });
  box(K8.CW, K8.CH, K8.CD, wood, 0, K8.CH / 2, K8.TVZ, R, true);
  [-0.37, 0.37].forEach(x => box(0.7, 0.36, 0.01, mat('#6a3f22'), x, K8.CH / 2, K8.TVZ + K8.CD / 2 + 0.005, R));
  [-0.05, 0.05].forEach(x => box(0.012, 0.08, 0.02, mat('#c9b27a', { metalness: 0.6, roughness: 0.3 }), x, K8.CH / 2, K8.TVZ + K8.CD / 2 + 0.02, R));
  /* the TV: a thin black frame, the screen picture with the true 1.0 : 0.58 shape, a stand */
  const tvT = canvasTex(1000, 580, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#123a73'); gr.addColorStop(1, '#0b2147'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#e3342f'; g.fillRect(0, 0, w, 92); g.fillStyle = '#fff'; g.font = '700 62px "Hind Siliguri"'; g.textAlign = 'left'; g.fillText('আবহাওয়ার খবর', 40, 68);
    /* the sun */
    g.fillStyle = '#FFC83D'; g.beginPath(); g.arc(250, 300, 80, 0, 7); g.fill(); g.strokeStyle = '#FFC83D'; g.lineWidth = 14; g.lineCap = 'round';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(250 + 105 * Math.cos(a), 300 + 105 * Math.sin(a)); g.lineTo(250 + 140 * Math.cos(a), 300 + 140 * Math.sin(a)); g.stroke(); }
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 84px "Hind Siliguri"'; g.fillText('ঢাকা', 680, 230); g.font = '700 150px "Hind Siliguri"'; g.fillText('৩২ °সে', 680, 400);
    g.fillStyle = '#FFC83D'; g.fillRect(0, h - 86, w, 86); g.fillStyle = '#1a1a2e'; g.font = '700 52px "Hind Siliguri"'; g.fillText('আজ রোদ থাকবে, গরম বাড়বে', w / 2, h - 26);
  });
  const tv = new THREE.Group(); tv.position.set(0, K8.TVY, K8.TVZ); R.add(tv);
  box(K8.TVW + 0.03, K8.TVH + 0.03, 0.04, mat('#111214', { roughness: 0.4 }), 0, 0, -0.01, tv, true);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(K8.TVW, K8.TVH), new THREE.MeshBasicMaterial({ map: tvT })); scr.position.z = 0.011; tv.add(scr);
  box(0.3, 0.015, 0.2, mat('#1b1c1f'), 0, -K8.TVH / 2 - 0.05, 0, tv); box(0.05, 0.05, 0.03, mat('#1b1c1f'), 0, -K8.TVH / 2 - 0.025, -0.01, tv);
  /* a radio on the cabinet, right of the TV: a small case with a speaker grille, a tuning dial and an aerial */
  const radio = new THREE.Group(); radio.position.set(0.6, K8.CH, K8.TVZ + 0.05); R.add(radio);
  box(0.24, 0.14, 0.08, mat('#8a2f24', { roughness: 0.5 }), 0, 0.07, 0, radio, true);
  const grill = canvasTex(120, 120, (g, w, h) => { g.fillStyle = '#2b2b2b'; g.fillRect(0, 0, w, h); g.fillStyle = '#6b6b6b'; for (let y = 8; y < h; y += 14) for (let x = 8; x < w; x += 14) { g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fill(); } });
  const gm = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshStandardMaterial({ map: grill })); gm.position.set(-0.05, 0.07, 0.041); radio.add(gm);
  const dial = cyl(0.022, 0.022, 0.01, mat('#d8d2c2'), 0.07, 0.07, 0.042, radio, 24); dial.rotation.x = Math.PI / 2;
  const aer = cyl(0.002, 0.002, 0.3, mat('#c8c8c8', { metalness: 0.8, roughness: 0.2 }), 0.09, 0.28, -0.02, radio, 8); aer.rotation.z = -0.35;
  /* ---------- the clinical thermometer (local +x along the stem, bulb end at x = 0) ---------- */
  const glass = new THREE.MeshStandardMaterial({ color: '#f2fbff', transparent: true, opacity: 0.3, roughness: 0.05, metalness: 0.1, depthWrite: false });
  const silver = new THREE.MeshStandardMaterial({ color: '#c7ccd2', metalness: 0.95, roughness: 0.18 });
  /* the scale strip: 9 cm x 0.64 cm, canvas 2250 x 160 keeps that 14 : 1 shape (letters not stretched). Rows: °F ticks and numbers on top,
     a clear band at 82..102 px where the mercury runs (as on a real one, the column never covers a number), the °C line, ticks and numbers below */
  const SX0 = 0.018, SX1 = 0.108, SW = SX1 - SX0, SH = 0.0064;
  const scT = canvasTex(2250, 160, (g, w, h) => {
    g.fillStyle = '#fbfaf4'; g.fillRect(0, 0, w, h); const px = x => (x - SX0) / SW * w;
    g.fillStyle = '#1a1a2e'; g.textAlign = 'center';
    for (let F = 94; F <= 108; F += 0.2) { const x = px(thX(F)), mj = Math.abs(F - Math.round(F)) < 0.01, ev = mj && Math.round(F) % 2 === 0;
      g.fillRect(x - 1.5, 0, 3, ev ? 34 : mj ? 26 : 14); if (ev) { g.font = '700 40px "Hind Siliguri"'; g.fillText(BN(Math.round(F)), x, 74); } }
    /* the °C side, under a thin line */
    g.fillRect(0, 106, w, 2);
    for (let C = 35; C <= 42; C += 0.5) { const x = px(thX(C * 9 / 5 + 32)), mj = C % 1 === 0; g.fillRect(x - 1.5, 106, 3, mj ? 26 : 14); if (mj) { g.font = '700 30px "Hind Siliguri"'; g.fillText(BN(C), x + 22, 150); } }
    g.fillStyle = '#c0392b'; g.fillRect(px(thX(98.6)) - 2.5, 0, 5, 34);   /* the small red mark printed on real thermometers, no word about it */
    g.font = '700 34px "Hind Siliguri"'; g.fillStyle = '#1a1a2e'; g.textAlign = 'left'; g.fillText('°ফা', 8, 74); g.fillText('°সে', 8, 150);
  });
  const th = new THREE.Group(); scene.add(th);
  const thIn = new THREE.Group(); th.add(thIn);   /* thIn turns about the stem (roll) */
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(TH.R, TH.L - 2 * TH.R - TH.BULB, 8, 24), glass); body.rotation.z = Math.PI / 2; body.position.x = TH.BULB + (TH.L - TH.BULB) / 2; body.renderOrder = 5; thIn.add(body);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshStandardMaterial({ map: scT, roughness: 0.5 })); strip.position.set(SX0 + SW / 2, 0, -0.0008); thIn.add(strip);
  const bulb = new THREE.Mesh(new THREE.CapsuleGeometry(0.0021, 0.008, 6, 16), silver); bulb.rotation.z = Math.PI / 2; bulb.position.x = 0.0062; thIn.add(bulb);
  const neck = cyl(0.0011, 0.0021, 0.003, silver, 0.0118, 0, 0, thIn, 12); neck.rotation.z = Math.PI / 2;
  const hg = new THREE.Mesh(new THREE.CylinderGeometry(0.0004, 0.0004, 1, 10), silver); hg.rotation.z = Math.PI / 2; hg.position.set(0, SH * (0.5 - 92 / 160), 0.0004); thIn.add(hg);
  const cap = cyl(TH.R * 0.95, TH.R * 0.95, 0.008, mat('#2a6fb0', { roughness: 0.4 }), TH.L - 0.004, 0, 0, thIn, 20); cap.rotation.z = Math.PI / 2;
  /* ---------- K9: the side of a chest in a half-sleeve shirt, the upper arm pressed down ---------- */
  const B = new THREE.Group(); B.position.set(K9.X, 0, 0); scene.add(B);
  /* a plain light-blue school shirt with faint vertical threads (no grid: the body must read as cloth, not tiles) */
  const shirtT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c9dcef'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 4) { g.fillStyle = `rgba(90,120,160,${0.04 + Math.random() * 0.05})`; g.fillRect(x, 0, 2, h); } });
  shirtT.wrapS = shirtT.wrapT = THREE.RepeatWrapping; shirtT.repeat.set(3, 2);
  const shirt = new THREE.MeshStandardMaterial({ map: shirtT, roughness: 0.92 });
  const skin = new THREE.MeshStandardMaterial({ color: '#a8735a', roughness: 0.6 });
  /* the chest: a lathe profile (waist 13 cm, chest 16 cm, shoulders 14 cm in radius), wider side to side than front to back.
     The camera keeps the top of the picture below the shoulders, so nothing above them is ever seen */
  const prof = [[0.001, -0.32], [0.125, -0.3], [0.13, -0.2], [0.145, -0.05], [0.16, 0.08], [0.158, 0.17], [0.145, 0.24], [0.11, 0.29], [0.05, 0.315], [0.001, 0.32]].map(([r, y]) => new THREE.Vector2(r, y));
  const chest = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), shirt); chest.scale.set(1.12, 1, 0.72); chest.position.set(0, K9.Y, 0); chest.castShadow = chest.receiveShadow = true; B.add(chest);
  const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), shirt); shoulder.position.set(0.19, K9.Y + 0.24, 0); B.add(shoulder);
  /* the upper arm hangs down, pressed to the chest, tapering from 4.8 to 3.9 cm radius; its top is in the sleeve */
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.039, 0.3, 28), skin); arm.position.set(0.213, K9.Y + 0.08, 0.005); B.add(arm);
  const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.039, 20, 14), skin); elbow.position.set(0.213, K9.Y - 0.07, 0.005); B.add(elbow);
  const sleeve = cyl(0.057, 0.059, 0.14, shirt, 0.213, K9.Y + 0.19, 0.005, B, 28);
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.057, 0.005, 8, 28), new THREE.MeshStandardMaterial({ color: '#b3c9e2', roughness: 0.9 })); hem.rotation.x = Math.PI / 2; hem.position.set(0.213, K9.Y + 0.12, 0.005); B.add(hem);
  /* the forearm goes forward and across from the elbow, out of the bottom of the picture */
  const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.26, 20), skin); fore.position.set(0.16, K9.Y - 0.1, 0.13); fore.rotation.set(Math.PI / 2 - 0.25, 0, 0.45); B.add(fore);
  /* a plain wall behind, turned to face the camera, wide enough to fill the picture */
  const wl = box(4.0, 2.6, 0.05, mat('#e9dcc3', { roughness: 0.95 }), -0.35, 1.3, -0.55, B); wl.rotation.y = 0.69;
  /* a small stone for the kitchen jug (scene 8): 50 cm^3, an uneven ball scaled to that volume (4/3 pi r^3 x 1.15 x 0.8 x 1 = 50e-6) */
  const kg = new THREE.IcosahedronGeometry(1, 4), kp_ = kg.attributes.position;
  for (let i = 0; i < kp_.count; i++) { const x = kp_.getX(i), y = kp_.getY(i), z = kp_.getZ(i), f = 1 + 0.12 * Math.sin(3.3 * x + 1) * Math.cos(2.1 * y) + 0.08 * Math.sin(5 * z); kp_.setXYZ(i, x * f, y * f, z * f); }
  kg.computeVertexNormals();
  const kr = Math.cbrt(50e-6 / (4 / 3 * Math.PI * 1.15 * 0.8));
  const kst = new THREE.Mesh(kg, mat('#857d70', { roughness: 0.9 })); kst.scale.set(1.15 * kr, 0.8 * kr, kr); kst.castShadow = true; scene.add(kst);
  KST.H = 2 * 0.8 * kr * 1.1;
  const kth = new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 1, 6), mat('#f2efe6')); scene.add(kth);
  V3D = { R, th, thIn, hg, B, kst, kth };
};

/* o.v3.tv: the living room; o.v3.th = { at: [x, y, z] world (bulb end), dir: [x, y, z], roll, T (°F) }; o.v3.body: the armpit */
frameV3 = function (o) {
  _f1d(o);
  const V = V3D, q = o.v3 || {};
  V.R.visible = !!q.tv; V.B.visible = !!q.body;
  const t = q.th; V.th.visible = !!t;
  if (t) {
    V.th.position.set(...t.at);
    const d = new THREE.Vector3(...(t.dir || [1, 0, 0])).normalize();
    V.th.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), d);
    V.thIn.rotation.x = t.roll || 0;
    const x1 = Math.max(thX(t.T || 95), 0.014), x0 = 0.0125;
    V.hg.scale.y = x1 - x0; V.hg.position.x = (x0 + x1) / 2;
  }
  /* o.v3.kst = {x, y (bottom above the K1 table top), z, top (thread's top above the table)}: the stone on its thread at the K1 table */
  const k = q.kst; V.kst.visible = V.kth.visible = !!k;
  if (k) { const by = K1.TY + k.y; V.kst.position.set(K1.X + k.x, by + KST.H / 2, K1.Z + k.z); V.kst.rotation.y = 0.7;
    const y0 = by + KST.H * 0.9, y1 = K1.TY + k.top; V.kth.scale.y = y1 - y0; V.kth.position.set(K1.X + k.x, (y0 + y1) / 2, K1.Z + k.z); }
};
