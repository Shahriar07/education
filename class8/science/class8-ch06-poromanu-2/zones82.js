/* Class 8 chapter 6 video 2 (ইলেকট্রন বিন্যাস ও আয়ন): new places and things, through the same hooks (buildV3 / frameV3) as
   the zone files before it. Metres. Every place is shown only when its key is given in o.v82.
   B1 (x 14000) the bathroom of a city flat: grey floor tiles, white wall tiles to 1.5 m and pale blue paint above (rule 04:
       floor and walls differ), a pedestal basin with a tap, a mirror, a glass shelf with a mug, a toothbrush and a toothpaste
       tube lying on it. The tube's label (no brand) says "উপাদান: সোডিয়াম ফ্লোরাইড (NaF)"; the label picture has the label's
       own width-to-height ratio (rule 04).
   B2 (x 14100) a studio with a cream backdrop: an atom model with three shells as in the book's figures: a violet nucleus with
       the element's symbol, green rings, faint seats for the most electrons a shell can hold (2, 8, 18 = 2n²), green electrons.
       The rings can be lifted apart (lev) to show them as levels (শক্তিস্তর), like steps.
   The study table of video 1 (Q8.DT, zones81) gets a whole phone (built 2026-12-11, then left out of every part: the battery taught nothing),
   a khata with the 18-element table (only the book's four rows filled), and a sheet of paper with three circles and "Na" for
   the lentil model of নিজে করো (a third picture for video 1's paper). */
const Q82 = {
  BA: { X: 14000, W: 2.6, D: 2.4, H: 2.6, SH: 1.07, BZ: -0.95 },
  AT: { X: 14100, Y: 1.35, Z: -0.6, R: [0.26, 0.44, 0.62], SEAT: [2, 8, 18] },
  PH: { x: -0.33, z: 0.03 },      /* phone on the study table, relative to Q8.DT (x) and its table (z from TZ) */
  KH: { x: 0.0, z: 0.02, W: 0.17, D: 0.24 }
};
/* the book's 18-element table (প্রতীক and ইলেকট্রন বিন্যাস filled only where the book fills them) */
const EL18 = [['হাইড্রোজেন', 1], ['হিলিয়াম', 2], ['লিথিয়াম', 3, 'Li', '২, ১'], ['বেরিলিয়াম', 4], ['বোরন', 5], ['কার্বন', 6],
  ['নাইট্রোজেন', 7, 'N', '২, ৫'], ['অক্সিজেন', 8], ['ফ্লোরিন', 9], ['নিয়ন', 10], ['সোডিয়াম', 11, 'Na', '২, ৮, ১'], ['ম্যাগনেসিয়াম', 12],
  ['অ্যালুমিনিয়াম', 13], ['সিলিকন', 14], ['ফসফরাস', 15], ['সালফার', 16], ['ক্লোরিন', 17, 'Cl', '২, ৮, ৭'], ['আর্গন', 18]];
/* electrons per shell by the rule of the book (2, 8, then the rest; only used for the elements this video shows) */
const SHELLS = { H: [1], He: [2], Li: [2, 1], C: [2, 4], N: [2, 5], F: [2, 7], Na: [2, 8, 1], Cl: [2, 8, 7] };
const SYMZ = { H: 1, He: 2, Li: 3, C: 6, N: 7, F: 9, Na: 11, Cl: 17 };

let V82 = null;
const _b82 = buildV3, _f82 = frameV3;
buildV3 = function (k) {
  _b82(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const V = V82 = {};
  const lathe = (pts, m, seg = 48) => { const g = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); g.castShadow = true; g.receiveShadow = true; return g; };
  const tm = (t, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ map: t, roughness: 0.8 }, o));
  const plane = (w, h, m, parent, x, y, z, rx = 0, ry = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); p.receiveShadow = true; parent.add(p); return p; };
  const sph = (r, m, parent, x = 0, y = 0, z = 0, seg = 24) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg * 0.66 | 0)), m); s.position.set(x, y, z); s.castShadow = true; s.receiveShadow = true; parent.add(s); return s; };
  let sd = 82; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const steel = mat('#d5dade', { metalness: 0.9, roughness: 0.18 });

  /* ---------- B1 bathroom ---------- */
  {
    const R = Q82.BA, G = V.ba = new THREE.Group(); G.position.x = R.X; scene.add(G);
    /* floor: grey stone tiles 30 cm */
    const flT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#8f949a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? 255 : 0},${rnd() < 0.5 ? 255 : 0},255,${rnd() * 0.05})`; g.fillRect(rnd() * w, rnd() * h, 3, 3); } g.strokeStyle = '#5f646a'; g.lineWidth = 6; g.strokeRect(3, 3, 250, 250); });
    flT.wrapS = flT.wrapT = THREE.RepeatWrapping; flT.repeat.set(R.W / 0.3, R.D / 0.3);
    plane(R.W, R.D, tm(flT, { roughness: 0.5 }), G, 0, 0, 0, -Math.PI / 2);
    /* walls: white glazed tiles 20 x 30 cm up to 1.5 m, pale blue paint above */
    const wtT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f7f8f8'; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, 'rgba(255,255,255,0.6)'); gr.addColorStop(1, 'rgba(200,210,215,0.25)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9d3d8'; g.lineWidth = 5; g.strokeRect(2, 2, 252, 252); });
    const tileWall = (w, setRep) => { const t = wtT.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 0.2, 1.5 / 0.3); return tm(t, { roughness: 0.25, metalness: 0.05 }); };
    const paint = mat('#cfe3ec', { roughness: 0.95 });
    box(R.W, 1.5, 0.08, tileWall(R.W), 0, 0.75, -R.D / 2 - 0.04, G); box(R.W, R.H - 1.5, 0.08, paint, 0, 1.5 + (R.H - 1.5) / 2, -R.D / 2 - 0.04, G);
    [-1, 1].forEach(s => { box(0.08, 1.5, R.D, tileWall(R.D), s * (R.W / 2 + 0.04), 0.75, 0, G); box(0.08, R.H - 1.5, R.D, paint, s * (R.W / 2 + 0.04), 1.5 + (R.H - 1.5) / 2, 0, G); });
    box(R.W, 0.012, 0.012, mat('#9fb7c2'), 0, 1.5, -R.D / 2 + 0.002, G);     /* the edge of the tiles */
    /* pedestal basin: a white ceramic bowl 52 cm across, top at 0.82 m, on a round pedestal */
    const cer = mat('#fbfbf9', { roughness: 0.18, metalness: 0.02 });
    const BZ = R.BZ;
    const bowl = lathe([[0, 0.66], [0.12, 0.67], [0.22, 0.73], [0.26, 0.8], [0.265, 0.82], [0.245, 0.825], [0.215, 0.78], [0.12, 0.72], [0.02, 0.705], [0, 0.705]], new THREE.MeshStandardMaterial({ color: '#fbfbf9', roughness: 0.18, side: THREE.DoubleSide }), 48);
    bowl.scale.set(1, 1, 0.8); bowl.position.set(0, 0, BZ); G.add(bowl);
    { const ped = lathe([[0.075, 0], [0.06, 0.1], [0.05, 0.4], [0.06, 0.62], [0.09, 0.68], [0, 0.68]], cer, 32); ped.position.set(0, 0, BZ - 0.06); G.add(ped); }
    cyl(0.012, 0.012, 0.01, mat('#c9ced4', { metalness: 0.8, roughness: 0.3 }), 0, 0.708, BZ, G, 16);   /* the drain */
    /* the tap: a short pillar at the back of the basin and a curved spout */
    cyl(0.018, 0.022, 0.1, steel, 0, 0.87, BZ - 0.17, G, 24); const sp = cyl(0.009, 0.009, 0.1, steel, 0, 0.915, BZ - 0.125, G, 16); sp.rotation.x = Math.PI / 2;
    cyl(0.02, 0.02, 0.012, steel, 0, 0.925, BZ - 0.17, G, 20); box(0.06, 0.008, 0.012, steel, 0, 0.94, BZ - 0.17, G);
    /* the mirror: 55 x 70 cm in a thin steel frame; a soft pale picture (a bright wall, a highlight) */
    const mirT = canvasTex(256, 320, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#e9f1f4'); gr.addColorStop(0.5, '#c3d2d9'); gr.addColorStop(1, '#a9bcc5'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.moveTo(30, 0); g.lineTo(90, 0); g.lineTo(10, 120); g.lineTo(0, 100); g.fill(); g.beginPath(); g.moveTo(120, 0); g.lineTo(140, 0); g.lineTo(40, 160); g.lineTo(30, 150); g.fill(); });
    plane(0.55, 0.7, new THREE.MeshStandardMaterial({ map: mirT, roughness: 0.05, metalness: 0.3 }), G, 0, 1.47, -R.D / 2 + 0.012);
    [[0.57, 0.012, 0, 0.35], [0.57, 0.012, 0, -0.35], [0.012, 0.71, -0.28, 0], [0.012, 0.71, 0.28, 0]].forEach(([a, b, dx, dy]) => box(a, b, 0.012, steel, dx, 1.47 + dy, -R.D / 2 + 0.014, G));
    /* glass shelf 60 x 12 cm under the mirror, on two steel brackets */
    const shelfZ = -R.D / 2 + 0.07;
    box(0.6, 0.01, 0.12, new THREE.MeshPhysicalMaterial({ color: '#dff3ee', transparent: true, opacity: 0.55, roughness: 0.05 }), 0, R.SH, shelfZ, G);
    [-0.24, 0.24].forEach(x => { box(0.012, 0.035, 0.11, steel, x, R.SH - 0.022, shelfZ - 0.005, G); });
    /* a blue plastic mug with a toothbrush */
    const mug = new THREE.Group(); mug.position.set(0.18, R.SH + 0.005, shelfZ); G.add(mug);
    mug.add(lathe([[0, 0], [0.032, 0], [0.036, 0.09], [0.033, 0.09], [0.029, 0.004], [0, 0.004]], new THREE.MeshStandardMaterial({ color: '#3d8fd1', roughness: 0.4, side: THREE.DoubleSide })));
    const br = new THREE.Group(); br.position.set(0.006, 0.01, 0); br.rotation.z = -0.22; br.rotation.x = 0.12; mug.add(br);
    cyl(0.0055, 0.0045, 0.17, mat('#2fb39a', { roughness: 0.35 }), 0, 0.085, 0, br, 12); box(0.012, 0.026, 0.008, mat('#ffffff', { roughness: 0.4 }), 0, 0.175, 0, br);
    box(0.013, 0.026, 0.008, mat('#d8eef7', { roughness: 0.9 }), 0, 0.175, 0.008, br);   /* bristles */
    /* the toothpaste tube: 15 cm, flattened; a white body with a blue band, a white cap; it lies with its label up */
    const T = V.tube = new THREE.Group(); T.position.set(-0.08, R.SH + 0.005 + 0.012, shelfZ + 0.005); T.rotation.y = 0.12; G.add(T);
    const bodyT = canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f6fc5'; g.fillRect(0, 0, w, 26); g.fillRect(0, h - 26, w, 26); g.fillStyle = '#e63946'; g.fillRect(0, 26, w, 8); g.fillRect(0, h - 34, w, 8); });
    const bodyG = new THREE.CylinderGeometry(0.02, 0.02, 0.12, 40); bodyG.rotateZ(Math.PI / 2);
    const body = new THREE.Mesh(bodyG, tm(bodyT, { roughness: 0.35 })); body.scale.set(1, 0.6, 1); body.castShadow = true; T.add(body);
    const tapG = new THREE.CylinderGeometry(0.02, 0.006, 0.022, 40); tapG.rotateZ(Math.PI / 2);   /* towards the sealed end (+x) */
    const tap = new THREE.Mesh(tapG, mat('#f6f6f6', { roughness: 0.4 })); tap.position.x = 0.071; tap.scale.set(1, 0.38, 1.15); T.add(tap);
    box(0.012, 0.003, 0.046, mat('#eeeeee', { roughness: 0.5 }), 0.086, 0, 0, T);   /* the flat crimped seal */
    const shG = new THREE.CylinderGeometry(0.0095, 0.02, 0.012, 40); shG.rotateZ(-Math.PI / 2);
    const sh = new THREE.Mesh(shG, mat('#f6f6f6', { roughness: 0.4 })); sh.position.x = -0.066; sh.scale.set(1, 0.75, 1); T.add(sh);
    const capG = new THREE.CylinderGeometry(0.011, 0.011, 0.018, 24); capG.rotateZ(Math.PI / 2);
    const cap = new THREE.Mesh(capG, mat('#ffffff', { roughness: 0.3 })); cap.position.x = -0.081; cap.castShadow = true; T.add(cap);
    /* the label, 11 x 2.6 cm on the top face, read from the front: its picture is 1100 x 260 (the same 4.2 : 1) */
    const labT = canvasTex(1100, 260, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.textAlign = 'center';
      g.fillStyle = '#1f6fc5'; g.font = '700 104px "Hind Siliguri"'; g.fillText('টুথপেস্ট', w / 2, 112);
      g.fillStyle = '#1a1a2e'; g.font = '700 58px "Hind Siliguri"'; g.fillText('উপাদান: সোডিয়াম ফ্লোরাইড (NaF)', w / 2, 208); });
    V.label = plane(0.11, 0.026, tm(labT, { roughness: 0.4 }), T, 0, 0.0122, 0, -Math.PI / 2);
    V.baLight = new THREE.PointLight('#fff6e6', 0.6, 5); V.baLight.position.set(0.3, 2.3, 0.4); G.add(V.baLight);
    V.shelfZ = shelfZ;
  }

  /* ---------- B2 studio: the three-shell atom ---------- */
  {
    const R = Q82.AT, G = V.at = new THREE.Group(); G.position.x = R.X; scene.add(G);
    const cyc = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 5, 48, 1, true, Math.PI * 0.5, Math.PI), new THREE.MeshStandardMaterial({ color: '#22325f', roughness: 1, side: THREE.BackSide })); cyc.position.set(0, 2.5, 1.2); G.add(cyc);
    plane(9, 8, mat('#1a2750', { roughness: 1 }), G, 0, 0, 0, -Math.PI / 2);
    V.atLight = new THREE.PointLight('#fff3e0', 0.7, 8); V.atLight.position.set(1.2, 2.6, 1.6); G.add(V.atLight);
    const A = V.atom = new THREE.Group(); A.position.set(0, R.Y, R.Z); G.add(A);
    V.nuc = sph(0.085, new THREE.MeshStandardMaterial({ color: '#B9A8FF', roughness: 0.35, emissive: '#6a55d8', emissiveIntensity: 0.18 }), A, 0, 0, 0, 40);
    /* the element's symbol on the nucleus: a sprite drawn over it (canvas text, cached per symbol) */
    V.symT = {}; V.sym = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, transparent: true })); V.sym.scale.set(0.13, 0.13, 1); V.sym.renderOrder = 10; A.add(V.sym);
    V.symTex = s => V.symT[s] || (V.symT[s] = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#1a1a2e'; g.font = '700 150px "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, w / 2, h / 2 + 8); }));
    V.rings = R.R.map(r => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0055, 8, 160), new THREE.MeshStandardMaterial({ color: '#7CE38B', emissive: '#7CE38B', emissiveIntensity: 0.3, transparent: true, opacity: 0.9 })); t.rotation.x = Math.PI / 2; A.add(t); return t; });
    const seatM = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.45, roughness: 0.4, emissive: '#ffffff', emissiveIntensity: 0.45 });   /* a place for an electron: a clear white dot (2026-12-12) */
    V.seats = R.SEAT.map(n => { const a = []; for (let j = 0; j < n; j++) { const s = sph(0.02, seatM.clone(), A, 0, 0, 0, 14); s.castShadow = false; a.push(s); } return a; });
    const em = new THREE.MeshStandardMaterial({ color: '#8CF29A', roughness: 0.25, emissive: '#3fbf58', emissiveIntensity: 0.7 });   /* brighter and bigger, so an electron stands out on its ring */
    V.el = []; for (let i = 0; i < 28; i++) V.el.push(sph(0.034, em, A, 0, 0, 0, 20));
  }

  /* ---------- on the study table of video 1 (Q8.DT): a whole phone showing its battery page, a khata, a sheet with "Na" ---------- */
  {
    const D = Q8.DT, G = V81.dt;
    const P = V.phone = new THREE.Group(); P.position.set(Q82.PH.x, D.TY, D.TZ + Q82.PH.z); G.add(P);
    /* a whole phone, face up (closed: nothing is opened, 2026-12-11): 7.4 x 15.8 cm, 8 mm, black glass front in a grey frame.
       Its screen shows the phone's battery page (as a phone's settings do): a battery icon at 80 % and "ধরন: লিথিয়াম আয়ন (Li-ion)".
       Screen picture 900 x 1900, the screen's own ratio (6.8 x 14.4 cm). */
    box(0.074, 0.008, 0.158, mat('#4a4f57', { metalness: 0.5, roughness: 0.35 }), 0, 0.004, 0, P);
    box(0.072, 0.0006, 0.156, mat('#0b0c0f', { roughness: 0.15, metalness: 0.2 }), 0, 0.0083, 0, P, false);
    const sT = canvasTex(900, 1900, (g, w, h) => {
      g.fillStyle = '#0f1b3d'; g.fillRect(0, 0, w, h); g.textAlign = 'center';
      g.fillStyle = '#ffffff'; g.font = '700 110px "Hind Siliguri"'; g.fillText('ব্যাটারি', w / 2, 260);
      /* the battery icon, upright, 80 % full */
      const bx = w / 2 - 150, by = 430, bw = 300, bh = 560;
      g.fillStyle = '#ffffff'; g.fillRect(w / 2 - 60, by - 50, 120, 50);
      g.lineWidth = 22; g.strokeStyle = '#ffffff'; g.strokeRect(bx, by, bw, bh);
      g.fillStyle = '#7CE38B'; const fh = (bh - 60) * 0.8; g.fillRect(bx + 30, by + bh - 30 - fh, bw - 60, fh);
      g.fillStyle = '#ffffff'; g.font = '700 120px Arial'; g.fillText('80%', w / 2, 1180);
      g.fillStyle = '#FFC83D'; g.font = '700 100px "Hind Siliguri"'; g.fillText('ধরন:', w / 2, 1420);
      g.fillText('লিথিয়াম আয়ন', w / 2, 1560); g.font = '700 100px Arial'; g.fillText('(Li-ion)', w / 2, 1700);
    });
    plane(0.068, 0.144, new THREE.MeshBasicMaterial({ map: sT }), P, 0, 0.0087, 0, -Math.PI / 2);
    cyl(0.003, 0.003, 0.0006, mat('#000'), 0, 0.0087, -0.0745, P, 16);   /* the front camera */
    P.visible = false;

    /* the khata, open at one page (17 x 24 cm, portrait, top away from the viewer); the table drawn in pencil */
    const K = V.khata = new THREE.Group(); K.position.set(Q82.KH.x, D.TY, D.TZ + Q82.KH.z); G.add(K);
    box(Q82.KH.W + 0.006, 0.004, Q82.KH.D + 0.006, mat('#2f6f9f', { roughness: 0.6 }), 0, 0.002, 0, K);   /* the cover under the page */
    V.khT = canvasTex(850, 1200, (g, w, h) => { g.fillStyle = '#fdfcf6'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(120,150,200,0.35)'; g.lineWidth = 2; for (let y = 60; y < h; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      g.strokeStyle = 'rgba(220,80,80,0.5)'; g.beginPath(); g.moveTo(70, 0); g.lineTo(70, h); g.stroke();
      const x0 = 90, cols = [x0, 330, 520, 640, 830], top = 70, hh = 90, rh = (h - top - hh - 20) / 18;
      g.strokeStyle = '#4a4a52'; g.lineWidth = 3; g.strokeRect(x0, top, cols[4] - x0, hh + rh * 18);
      cols.slice(1, 4).forEach(x => { g.beginPath(); g.moveTo(x, top); g.lineTo(x, top + hh + rh * 18); g.stroke(); });
      for (let i = 0; i <= 18; i++) { const y = top + hh + i * rh; g.beginPath(); g.moveTo(x0, y); g.lineTo(cols[4], y); g.stroke(); }
      g.fillStyle = '#2d2d35'; g.textAlign = 'center'; g.font = '700 34px "Hind Siliguri"';
      g.fillText('মৌল', (cols[0] + cols[1]) / 2, top + 58); g.fillText('পারমাণবিক', (cols[1] + cols[2]) / 2, top + 40); g.fillText('সংখ্যা', (cols[1] + cols[2]) / 2, top + 76);
      g.fillText('প্রতীক', (cols[2] + cols[3]) / 2, top + 58); g.fillText('ইলেকট্রন', (cols[3] + cols[4]) / 2, top + 40); g.fillText('বিন্যাস', (cols[3] + cols[4]) / 2, top + 76);
      g.font = '600 30px "Hind Siliguri"';
      EL18.forEach(([n, z, s, c], i) => { const y = top + hh + i * rh + rh * 0.68; g.textAlign = 'left'; g.fillText(n, cols[0] + 12, y); g.textAlign = 'center'; g.fillText(BN(z), (cols[1] + cols[2]) / 2, y);
        if (s) { g.font = '600 32px "Times New Roman", serif'; g.fillText(s, (cols[2] + cols[3]) / 2, y); g.font = '600 30px "Hind Siliguri"'; g.fillText(c, (cols[3] + cols[4]) / 2, y); } }); });
    plane(Q82.KH.W, Q82.KH.D, tm(V.khT, { roughness: 0.9 }), K, 0, 0.0042, 0, -Math.PI / 2);
    K.visible = false;
    V.khRow = i => { const top = 70, hh = 90, rh = (1200 - top - hh - 20) / 18, y = top + hh + i * rh + rh / 2; return -Q82.KH.D / 2 + Q82.KH.D * y / 1200; };   /* z of row i on the page */
    V.khCol = c => { const cols = [90, 330, 520, 640, 830], x = (cols[c] + cols[c + 1]) / 2; return -Q82.KH.W / 2 + Q82.KH.W * x / 850; };

    /* the lentil model of নিজে করো: the paper of video 1 gets a third picture, three circles 2.8, 5.0 and 7.2 cm round "Na" */
    V81.paperT.Na = canvasTex(1188, 840, (g, w, h) => { g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4a4a52'; g.lineWidth = 4;
      [0.028, 0.05, 0.072].forEach(r => { g.beginPath(); g.arc(w / 2, h / 2, r * 4000, 0, 7); g.stroke(); });
      g.beginPath(); g.arc(w / 2, h / 2, 60, 0, 7); g.stroke(); g.fillStyle = '#2d2d35'; g.font = '600 74px "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Na', w / 2, h / 2 + 4); });
  }

  [V.ba, V.at].forEach(g => g.visible = false);
};

/* o.v82 = { ba: true, at: {sym, shells:[..], n (electrons shown, in fill order; fractional = the next one growing), rings (how many,
             fractional = the next one drawing), seats: [o1, o2, o3], ph (turn), lev 0..1, hi (ring index to brighten), ry, rx},
             phone: true, khata: true }   (phone and khata need o.v81.dt; the Na sheet is o.v81.dt.paper = 'Na') */
frameV3 = function (o) {
  _f82(o);
  const V = V82, q = o.v82 || {};
  V.ba.visible = !!q.ba; V.at.visible = !!q.at;
  V.phone.visible = !!q.phone; V.khata.visible = !!q.khata;
  if (q.at) { const A = q.at, R = Q82.AT, sh = A.shells || [], nShow = A.n === undefined ? sh.reduce((a, b) => a + b, 0) : A.n;
    V.atom.rotation.y = A.ry || 0; V.atom.rotation.x = A.rx || 0;
    V.sym.visible = !!A.sym; if (A.sym) { V.sym.material.map = V.symTex(A.sym); V.sym.material.needsUpdate = true; }
    const rings = A.rings === undefined ? sh.length : A.rings, lev = A.lev || 0, ph = A.ph || 0;
    const ry = i => lev * 0.19 * i;
    V.rings.forEach((t, i) => { const g = cl(rings - i); t.visible = g > 0.01; t.scale.setScalar(Math.max(0.01, ease(g))); t.position.y = ry(i);
      t.material.emissiveIntensity = A.hi === i ? 0.9 : 0.3; t.material.opacity = 0.9 * g; });
    const seats = A.seats || [0, 0, 0];
    /* seats and electrons turn together (2026-12-12): one angle per shell, phS(i); electron j of n sits in seat floor(j * seats / n),
       so the electrons are evenly spread and each sits exactly in its seat; a seat with an electron in it is hidden */
    const phS = i => ph / Math.sqrt(i + 1), seatOf = (i, j, n) => Math.floor(j * R.SEAT[i] / n);
    const taken = R.SEAT.map(() => new Set()); { let e0 = 0; sh.forEach((n, si) => { for (let j = 0; j < n; j++, e0++) if (cl(nShow - e0) > 0.5) taken[si].add(seatOf(si, j, n)); }); }
    V.seats.forEach((arr, i) => arr.forEach((s, j) => { const so = cl(seats[i] || 0) * cl(rings - i); s.visible = so > 0.02 && !taken[i].has(j); const a = -Math.PI / 2 + j * 2 * Math.PI / arr.length + phS(i);
      s.position.set(R.R[i] * Math.cos(a), ry(i), R.R[i] * Math.sin(a)); s.material.opacity = 0.9 * so; }));
    /* electrons in fill order: shell by shell, each at its place on its own ring (evenly spaced, the first at the far side as in the book's top view) */
    let e = 0; sh.forEach((n, si) => { for (let j = 0; j < n; j++, e++) { const b = V.el[e]; if (!b) return; const g = cl(nShow - e); b.visible = g > 0.01;
      const a = -Math.PI / 2 + seatOf(si, j, n) * 2 * Math.PI / R.SEAT[si] + phS(si); b.position.set(R.R[si] * Math.cos(a), ry(si), R.R[si] * Math.sin(a)); b.scale.setScalar(Math.max(0.01, back(g))); } });
    for (; e < V.el.length; e++) V.el[e].visible = false; }
};

/* cameras of this video */
const CV82 = {
  /* bathroom from the middle of the room, level (rule 06), then closer to the shelf and down onto the tube's label */
  baWide: () => ({ pos: [Q82.BA.X, 1.5, 1.05], look: [Q82.BA.X, 1.12, -1.2], fov: 50, level: true }),
  baShelf: (d = 0.55, y = 0.22, dx = 0) => ({ pos: [Q82.BA.X + dx, Q82.BA.SH + y, V82 ? V82.shelfZ + d : -1.13 + d], look: [Q82.BA.X + dx * 0.4, Q82.BA.SH + 0.03, V82 ? V82.shelfZ : -1.13], fov: 36, near: 0.02 }),
  baTube: (h = 0.16, fz = 0.09) => { const x = Q82.BA.X - 0.08, z = (V82 ? V82.shelfZ : -1.13) + 0.005, y = Q82.BA.SH + 0.03; return { pos: [x, y + h, z + fz], look: [x, y, z], fov: 34, near: 0.01 }; },
  /* the atom studio: a = angle round the atom, el = height angle (0 side, 1.5 nearly from above) */
  at: (a = 0, el = 0.5, d = 2.1, fov = 40, sx = 0) => { const rx = Math.cos(a) * sx, rz = -Math.sin(a) * sx; return { pos: [Q82.AT.X + rx + d * Math.cos(el) * Math.sin(a), Q82.AT.Y + d * Math.sin(el), Q82.AT.Z + rz + d * Math.cos(el) * Math.cos(a)], look: [Q82.AT.X + rx, Q82.AT.Y + 0.08, Q82.AT.Z + rz], fov }; },
  /* the phone on the study table, from the front and above */
  phone: (d = 0.32, h = 0.3, dx = -0.02) => { const x = Q8.DT.X + Q82.PH.x + dx, z = Q8.DT.TZ + Q82.PH.z; return { pos: [x, Q8.DT.TY + h, z + d], look: [x, Q8.DT.TY, z], fov: 36, near: 0.01 }; },
  /* the khata straight from above (it is read from above); dz moves along the page */
  khTop: (h = 0.3, dz = 0, fov = 40, dx = 0) => { const x = Q8.DT.X + Q82.KH.x + dx, z = Q8.DT.TZ + Q82.KH.z + dz; return { pos: [x, Q8.DT.TY + h, z + 0.001], look: [x, Q8.DT.TY, z], fov, up: [0, 0, -1], near: 0.01 }; }
};
