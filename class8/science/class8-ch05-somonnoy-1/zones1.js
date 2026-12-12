/* Chapter 1 video 1: new places, through the same hooks as zones3.js and zones11*.js. Metres.
   K1 = a dining room with a table (x 8000): the sherbet glass and the tea cup of the opening puzzle, and the sugar,
   water and ice experiments. Table top at K1.TY. */
const K1 = { X: 8000, TY: 0.78, Z: -0.55 };
/* the measuring jug (inner radius 0.030 m): 200 ml stands H200 = 200e-6 / (pi 0.030^2) = 0.0707 m deep.
   The glass (inner radius about 0.031 to 0.035 m, glass bottom 0.008 m): 200 ml stands 0.066 m deep, so the water top is at 0.074 m (h1.js TW.H) */
const JUG = { H200: 200e-6 / (Math.PI * 0.030 * 0.030) };
/* ST1 = a 1 m stick standing upright in the village yard (part ২গ): its shadow at 8, 12 and 16 h. North = -z, east = +x */
/* K2 = a school verandah (x 8100): cement floor, painted wall with a notice board (দেয়ালপত্রিকা), the rope of পাঠ ৪-৫
   (20 ft = 6.10 m) lying along x on the floor from x = K2.R0, and a metre stick beside it */
const K2 = { X: 8100, R0: -3.05, RL: 6.096, RZ: 0.6 };
/* K3 = a classroom (x 8300), laid out like a real one (my reference picture, 2026-12-03): the board in the middle of the front
   wall, the teacher's table and chair on its left, the door in the right wall near the front, 2.6 m of open floor between the board wall and the
   first benches, an aisle in the middle, windows along the left wall, tube lights on the ceiling. 10 m wide (wall to wall
   along the board), 8 m deep, 3.2 m high. Front wall at z = -4 */
const K3 = { X: 8300, W: 10, D: 8, H: 3.2 };
const ST1 = { X: ROAD.VIL.X + 1.0, Z: 1.6, H: 1.0, LAT: 23.8 };

let V1 = null;
const _b1 = buildV3, _f1 = frameV3;
buildV3 = function (k) {
  _b1(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const G = new THREE.Group(); G.position.set(K1.X, 0, 0); scene.add(G);
  /* the room: tiled floor, painted walls of a clearly different colour (rule 04) */
  const ft = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#ece6da'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9cfbd'; g.fillRect(128, 0, 128, 128); g.fillRect(0, 128, 128, 128);
    g.strokeStyle = '#b9ad95'; g.lineWidth = 3; for (let q = 0; q <= 256; q += 128) { g.beginPath(); g.moveTo(q, 0); g.lineTo(q, 256); g.stroke(); g.beginPath(); g.moveTo(0, q); g.lineTo(256, q); g.stroke(); } });
  ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(5, 4);
  box(7, 0.1, 6, new THREE.MeshStandardMaterial({ map: ft, roughness: 0.6 }), 0, -0.05, 0.5, G, false);
  const wall = mat('#cfe3cf'), wall2 = mat('#c3dbc4');
  box(7, 3, 0.12, wall, 0, 1.5, -2.5, G); box(0.12, 3, 6, wall2, -3.5, 1.5, 0.5, G); box(0.12, 3, 6, wall2, 3.5, 1.5, 0.5, G);
  box(7, 0.1, 0.03, mat('#7a5a3a'), 0, 0.05, -2.43, G, false);
  /* a framed calendar and a window on the back wall, so the wall reads as a wall */
  const cal = canvasTex(256, 320, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, 90); g.fillStyle = '#333';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.fillRect(18 + c * 33, 115 + r * 40, 22, 22); });
  const cm = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.52), new THREE.MeshStandardMaterial({ map: cal, roughness: 0.8 })); cm.position.set(1.3, 1.75, -2.43); G.add(cm);
  const fr = mat('#6b4324'); box(1.3, 0.07, 0.1, fr, -1.4, 1.1, -2.44, G); box(1.3, 0.07, 0.1, fr, -1.4, 2.2, -2.44, G); box(0.07, 1.17, 0.1, fr, -2.05, 1.65, -2.44, G); box(0.07, 1.17, 0.1, fr, -0.75, 1.65, -2.44, G);
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 1.06), new THREE.MeshBasicMaterial({ color: '#bfe2f5' })); sky.position.set(-1.4, 1.65, -2.43); G.add(sky);
  for (let x = -1.98; x <= -0.8; x += 0.12) cyl(0.007, 0.007, 1.06, mat('#3b3f44', { metalness: 0.5 }), x, 1.65, -2.38, G, 6);
  /* the dining table */
  const wd = mat('#8a5a30'), top = new THREE.MeshStandardMaterial({ roughness: 0.55, map: canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#a0693a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { const y = Math.random() * h; g.strokeStyle = `rgba(${90 + Math.random() * 30},${50 + Math.random() * 20},20,${0.15 + Math.random() * 0.2})`; g.lineWidth = 1 + Math.random() * 3; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + 4 * Math.sin(x / 60 + i)); g.stroke(); } }) });
  box(1.5, 0.04, 0.85, top, 0, K1.TY - 0.02, K1.Z, G);
  [[-0.7, -0.38], [0.7, -0.38], [-0.7, 0.38], [0.7, 0.38]].forEach(([dx, dz]) => box(0.05, K1.TY - 0.04, 0.05, wd, dx, (K1.TY - 0.04) / 2, K1.Z + dz, G));
  box(1.4, 0.08, 0.03, wd, 0, K1.TY - 0.08, K1.Z + 0.4, G); box(1.4, 0.08, 0.03, wd, 0, K1.TY - 0.08, K1.Z - 0.4, G);
  const L = new THREE.PointLight('#fff1d6', 0.7, 9, 1); L.position.set(0.4, 2.6, 1.0); G.add(L);

  /* ---- glassware: the glass is a thin open shell; liquid and sugar are drawn inside it ---- */
  const glassM = new THREE.MeshStandardMaterial({ color: '#eef8fb', transparent: true, opacity: 0.26, roughness: 0.04, metalness: 0.1, side: THREE.DoubleSide, depthWrite: false });
  const rimM = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, roughness: 0.05 });
  const GL = { R0: 0.031, R1: 0.037, H: 0.125, B: 0.008 };                       // a 250 ml tumbler
  function mkGlass(liq) {
    const g = new THREE.Group(); G.add(g);
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(GL.R1, GL.R0, GL.H, 40, 1, true), glassM); shell.position.y = GL.H / 2; shell.renderOrder = 3; g.add(shell);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(GL.R0, GL.R0, GL.B, 40), new THREE.MeshStandardMaterial({ color: '#cfe3ea', transparent: true, opacity: 0.3, roughness: 0.05, depthWrite: false })); base.position.y = GL.B / 2; base.renderOrder = 2; g.add(base);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(GL.R1, 0.0016, 6, 48), rimM); rim.rotation.x = Math.PI / 2; rim.position.y = GL.H; g.add(rim);
    const lm = new THREE.MeshStandardMaterial({ color: liq, transparent: true, opacity: 0.42, roughness: 0.1, depthWrite: false });
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40), lm); liquid.renderOrder = 1; g.add(liquid);
    const surf = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshStandardMaterial({ color: liq, transparent: true, opacity: 0.5, roughness: 0.05, depthWrite: false })); surf.rotation.x = -Math.PI / 2; surf.renderOrder = 1; g.add(surf);
    const sugar = mkSugar(); sugar.position.y = GL.B; g.add(sugar);
    return { g, liquid, surf, lm, sugar };
  }
  /* sugar: a low heap of white crystals (a flattened half-sphere with a grain texture) */
  const grain = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f3f0e8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 205 + Math.floor(Math.random() * 50); g.fillStyle = `rgb(${v},${v},${v - 6})`; g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 3, 2 + Math.random() * 3); } });
  const sugarM = new THREE.MeshStandardMaterial({ map: grain, roughness: 0.55, color: '#ffffff' });
  function mkSugar() { const s = new THREE.Mesh(new THREE.SphereGeometry(0.02, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), sugarM); s.scale.set(1, 0.55, 1); s.castShadow = true; const g = new THREE.Group(); g.add(s); return g; }
  /* liquid level h (m above the glass bottom), radius follows the taper */
  function fill(gl, h) {
    const r = GL.R0 + (GL.R1 - GL.R0) * (h / GL.H) - 0.0018, rb = GL.R0 - 0.0018;
    gl.liquid.visible = gl.surf.visible = h > 0.002;
    gl.liquid.geometry.dispose(); gl.liquid.geometry = new THREE.CylinderGeometry(r, rb, Math.max(h - GL.B, 0.001), 40); gl.liquid.position.y = GL.B + (h - GL.B) / 2;
    gl.surf.scale.setScalar(r); gl.surf.position.y = h;
  }
  const glasses = [mkGlass('#f2e27a'), mkGlass('#d8eef6'), mkGlass('#d8eef6')];
  /* lemon slice on the sherbet glass's rim */
  const lemonT = canvasTex(128, 128, (g) => { g.fillStyle = '#e8e07a'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#f6f0a8'; g.beginPath(); g.arc(64, 64, 52, 0, 7); g.fill();
    g.strokeStyle = '#e8e07a'; g.lineWidth = 5; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + 52 * Math.cos(a), 64 + 52 * Math.sin(a)); g.stroke(); } });
  const lemon = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.004, 32), [mat('#c9c24a'), new THREE.MeshStandardMaterial({ map: lemonT, roughness: 0.5 }), new THREE.MeshStandardMaterial({ map: lemonT, roughness: 0.5 })]);
  lemon.rotation.set(Math.PI / 2, 0, 0); const lw = new THREE.Group(); lw.rotation.y = -0.5; glasses[0].g.add(lw); lw.add(lemon); lemon.scale.setScalar(0.85); lemon.position.set(GL.R1 + 0.004, GL.H - 0.006, 0);

  /* tea cup on a saucer: white china, tea surface 1 cm below the rim */
  const china = mat('#fbfaf6', { roughness: 0.25, side: THREE.DoubleSide });
  const cupPts = [[0, 0], [0.024, 0], [0.03, 0.006], [0.036, 0.03], [0.042, 0.062], [0.044, 0.066], [0.041, 0.066], [0.039, 0.062], [0.033, 0.03], [0.022, 0.006], [0, 0.006]].map(p => new THREE.Vector2(p[0], p[1]));
  const cup = new THREE.Group(); G.add(cup);
  const cm2 = new THREE.Mesh(new THREE.LatheGeometry(cupPts, 48), china); cm2.castShadow = true; cup.add(cm2);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.0045, 10, 24, Math.PI * 1.25), china); handle.position.set(0.046, 0.036, 0); handle.rotation.z = -Math.PI * 0.62; cup.add(handle);
  const tea = new THREE.Mesh(new THREE.CircleGeometry(0.04, 40), mat('#8a4a1c', { roughness: 0.15 })); tea.rotation.x = -Math.PI / 2; tea.position.y = 0.056; cup.add(tea);
  const sauPts = [[0, 0], [0.05, 0], [0.07, 0.008], [0.072, 0.011], [0.068, 0.011], [0.05, 0.004], [0, 0.004]].map(p => new THREE.Vector2(p[0], p[1]));
  const sau = new THREE.Mesh(new THREE.LatheGeometry(sauPts, 48), china); sau.position.y = -0.004; cup.add(sau); cup.userData.sugar = mkSugar(); cup.add(cup.userData.sugar);
  cup.userData.sugar.position.y = 0.056; cup.userData.sugar.scale.set(0.7, 0.35, 0.7);

  /* a steel teaspoon: the pivot is the tip of its bowl; handle along +x */
  const steel = mat('#c9ced3', { metalness: 0.85, roughness: 0.25 });
  const spoon = new THREE.Group(); G.add(spoon);
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#c9ced3', { metalness: 0.85, roughness: 0.25, side: THREE.DoubleSide })); bowl.scale.set(0.019, 0.007, 0.012); bowl.position.x = 0.019; spoon.add(bowl);
  const hnd = box(0.11, 0.003, 0.009, steel, 0.093, 0.001, 0, spoon);
  const heap = mkSugar(); heap.scale.set(0.75, 0.6, 0.55); heap.position.set(0.019, 0.0, 0); spoon.add(heap);
  /* falling grains: small white cubes, placed each frame along the stream */
  const grains = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.0022, 0.0022, 0.0022), sugarM); G.add(m); grains.push(m); }

  /* a steel sugar bowl beside the cup */
  const sbPts = [[0, 0], [0.03, 0], [0.045, 0.02], [0.05, 0.045], [0.047, 0.045], [0.042, 0.022], [0.028, 0.004], [0, 0.004]].map(p => new THREE.Vector2(p[0], p[1]));
  const sbowl = new THREE.Mesh(new THREE.LatheGeometry(sbPts, 40), steel); G.add(sbowl); sbowl.castShadow = true;
  const sbSugar = new THREE.Mesh(new THREE.CircleGeometry(0.044, 32), sugarM); sbSugar.rotation.x = -Math.PI / 2; sbSugar.position.y = 0.036; sbowl.add(sbSugar);

  /* a measuring jug with ml marks (the marks are a transparent texture on a slightly larger cylinder) */
  const jugMarks = canvasTex(512, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#c0392b'; g.font = '700 30px "Hind Siliguri"';
    /* the marks sit at the true water height of 50, 100, 150, 200 ml in this jug (inner radius 0.030 m): h = V / (pi r^2) */
    const yOf = f => h * (1 - (0.004 + JUG.H200 * f - 0.002) / 0.09);
    [[0.25, '৫০'], [0.5, '১০০'], [0.75, '১৫০'], [1.0, '২০০']].forEach(([f, s]) => { const y = yOf(f); g.fillRect(150, y - 3, 70, 6); g.fillText(s, 228, y + 10); });
    for (let f = 0.125; f < 1; f += 0.25) { const y = yOf(f); g.fillRect(150, y - 2, 40, 4); } });
  const jug = new THREE.Group(); G.add(jug);
  const jR = 0.032, jH = 0.10;
  const js = new THREE.Mesh(new THREE.CylinderGeometry(jR, jR, jH, 40, 1, true), glassM); js.position.y = jH / 2; js.renderOrder = 3; jug.add(js);
  const jm = new THREE.Mesh(new THREE.CylinderGeometry(jR + 0.0008, jR + 0.0008, 0.09, 40, 1, true, -Math.PI * 0.35, Math.PI * 0.7), new THREE.MeshStandardMaterial({ map: jugMarks, transparent: true, depthWrite: false, roughness: 0.4 })); jm.position.y = 0.002 + 0.045; jm.renderOrder = 4; jug.add(jm);
  const jw = new THREE.Mesh(new THREE.CylinderGeometry(jR - 0.002, jR - 0.002, 1, 40), new THREE.MeshStandardMaterial({ color: '#cfe9f4', transparent: true, opacity: 0.45, depthWrite: false })); jw.renderOrder = 1; jug.add(jw);
  const jhd = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.005, 8, 20, Math.PI), new THREE.MeshStandardMaterial({ color: '#e8f4f8', transparent: true, opacity: 0.5 })); jhd.position.set(-jR - 0.002, jH * 0.55, 0); jhd.rotation.z = Math.PI / 2; jug.add(jhd);

  /* ice cubes, plates and a checked gamchha */
  const iceM = new THREE.MeshStandardMaterial({ color: '#cdebfb', transparent: true, opacity: 0.9, roughness: 0.05, metalness: 0.1, emissive: '#5a8fb0', emissiveIntensity: 0.12 });
  const plPts = [[0, 0], [0.07, 0], [0.095, 0.012], [0.1, 0.016], [0.096, 0.016], [0.085, 0.008], [0, 0.006]].map(p => new THREE.Vector2(p[0], p[1]));
  const plates = [0, 1].map(() => { const p = new THREE.Mesh(new THREE.LatheGeometry(plPts, 48), china); p.receiveShadow = true; G.add(p); return p; });
  const ices = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), iceM); m.castShadow = true; G.add(m); return m; });
  const puddles = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshStandardMaterial({ color: '#cfe9f4', transparent: true, opacity: 0.55, roughness: 0.02 })); m.rotation.x = -Math.PI / 2; G.add(m); return m; });
  const gamT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f4efe2'; g.fillRect(0, 0, w, h); g.globalAlpha = 0.85;
    for (let i = 0; i < 256; i += 32) { g.fillStyle = '#c0392b'; g.fillRect(i, 0, 12, h); g.fillRect(0, i, w, 12); g.fillStyle = '#2e7d4f'; g.fillRect(i + 18, 0, 5, h); g.fillRect(0, i + 18, w, 5); } });
  const gam = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 18), new THREE.MeshStandardMaterial({ map: gamT, roughness: 1 })); gam.castShadow = true; G.add(gam);

  /* the stick: a straight bamboo, 1 m above the ground */
  const stick = new THREE.Group(); scene.add(stick); stick.visible = false;
  const sm = cyl(0.018, 0.022, ST1.H, mat('#b08948', { roughness: 0.8 }), ST1.X, ST1.H / 2, ST1.Z, stick, 12); sm.castShadow = true;
  /* the yard's earth does not take shadows; a sheet of the same earth over the whole yard does, so the stick, the kolshi, the
     house and the clothesline all cast shadows the same way, away from the one sun (my note 2026-12-03) */
  const gp = new THREE.Mesh(new THREE.PlaneGeometry(70, 50), mat('#b99a6a', { roughness: 1 })); gp.rotation.x = -Math.PI / 2; gp.position.set(ROAD.VIL.X, 0.002, 0); gp.receiveShadow = true; scene.add(gp);
  /* a blue plastic water jug beside the village kolshi (part ৩খ) */
  const jugV = new THREE.Group(); jugV.position.set(ROAD.VIL.X + 4.85, 0, -5.3); scene.add(jugV); jugV.visible = false;
  const pj = [[0, 0], [0.1, 0], [0.11, 0.02], [0.115, 0.25], [0.1, 0.3], [0.06, 0.33], [0.07, 0.35], [0, 0.35]].map(q => new THREE.Vector2(q[0], q[1]));
  const pm = mat('#2f7fc1', { roughness: 0.45 }); const pb = new THREE.Mesh(new THREE.LatheGeometry(pj, 40), pm); pb.castShadow = true; jugV.add(pb);
  const ph = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.016, 10, 24, Math.PI), pm); ph.position.set(0.11, 0.17, 0); ph.rotation.z = -Math.PI / 2; jugV.add(ph);
  /* ---- the school verandah ---- */
  const VG = new THREE.Group(); VG.position.set(K2.X, 0, 0); scene.add(VG); VG.visible = false;
  const cem = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#b7b1a6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1800; i++) { const v = 150 + Math.random() * 60; g.fillStyle = `rgba(${v},${v - 4},${v - 10},.35)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } g.strokeStyle = 'rgba(90,85,75,.5)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h); });
  cem.wrapS = cem.wrapT = THREE.RepeatWrapping; cem.repeat.set(26, 9);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(26, 9), new THREE.MeshStandardMaterial({ map: cem, roughness: 0.9 })); fl.rotation.x = -Math.PI / 2; fl.position.z = 2.5; fl.receiveShadow = true; VG.add(fl);
  box(26, 1.0, 0.15, mat('#4f8a5b'), 0, 0.5, -2.05, VG); box(26, 2.2, 0.15, mat('#efe6cf'), 0, 2.1, -2.05, VG);
  [-8, -12, 8, 12].forEach(x => box(0.35, 3.2, 0.35, mat('#d9cdb0'), x, 1.6, 1.8, VG));
  [-4.0, 4.0].forEach(x => box(0.35, 3.2, 0.35, mat('#d9cdb0'), x, 1.6, 1.8, VG));
  box(26, 0.25, 0.4, mat('#d9cdb0'), 0, 3.1, 1.8, VG);
  /* the wall magazine: a wooden frame with a sheet written by the class */
  const wm = canvasTex(1024, 768, (g, w, h) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, h); g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, 120);
    g.fillStyle = '#fff'; g.font = '700 70px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('আমাদের পরীক্ষা', w / 2, 88);
    g.textAlign = 'left'; g.fillStyle = '#1a1a2e'; g.font = '700 46px "Hind Siliguri"';
    ['প্রশ্ন: শরবতে চিনি জমে থাকে কেন?', 'অনুমান: গরম পানিতে চিনি তাড়াতাড়ি গলে', 'ফল: গরম পানিতে কম সময় লাগল,', '        ঠান্ডা পানিতে অনেক বেশি', 'সিদ্ধান্ত: অনুমান গ্রহণ'].forEach((l, i) => g.fillText(l, 50, 210 + i * 108));
    g.strokeStyle = '#2a9d5c'; g.lineWidth = 12; g.beginPath(); g.moveTo(840, 640); g.lineTo(880, 690); g.lineTo(960, 590); g.stroke(); });
  box(1.5, 1.15, 0.05, mat('#7a4a26'), 0.3, 1.75, -1.95, VG);
  const wmm = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.05), new THREE.MeshStandardMaterial({ map: wm, roughness: 0.9 })); wmm.position.set(0.3, 1.75, -1.92); VG.add(wmm);
  /* the rope: a tube of twisted jute colour along +x */
  const ropeT = canvasTex(256, 32, (g, w, h) => { g.fillStyle = '#c9a76a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8f6f3c'; g.lineWidth = 4; for (let x = -32; x < w + 32; x += 14) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 18, h); g.stroke(); } });
  ropeT.wrapS = THREE.RepeatWrapping; ropeT.repeat.set(60, 1);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, K2.RL, 12), new THREE.MeshStandardMaterial({ map: ropeT, roughness: 1 })); rope.rotation.z = Math.PI / 2; rope.position.set(K2.R0 + K2.RL / 2, 0.009, K2.RZ); rope.castShadow = true; VG.add(rope);
  /* a metre stick: yellow wood, black marks every 10 cm, numbers every 10 cm */
  const ms = canvasTex(1024, 64, (g, w, h) => { g.fillStyle = '#f2c94c'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a2e'; for (let i = 0; i <= 100; i++) { const x = i / 100 * (w - 2) + 1, L = i % 10 ? (i % 5 ? 14 : 24) : 38; g.fillRect(x - 1, 0, 2, L); }
    g.font = '700 22px "Hind Siliguri"'; for (let i = 1; i < 10; i++) g.fillText(BN(i * 10), i / 10 * w - 12, 60); });
  const mst = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.008, 0.035), [mat('#e0b43c'), mat('#e0b43c'), new THREE.MeshStandardMaterial({ map: ms, roughness: 0.7 }), mat('#e0b43c'), mat('#e0b43c'), mat('#e0b43c')]); mst.castShadow = true; VG.add(mst);
  /* a school bell (a hanging iron plate struck with a small hammer) on the left pillar, and a wall clock */
  const bell = new THREE.Group(); bell.position.set(-3.7, 2.2, 1.5); VG.add(bell);
  box(0.02, 0.35, 0.02, mat('#3b3f44'), 0, 0.15, 0, bell); const plate = box(0.38, 0.22, 0.02, mat('#8a6a2a', { metalness: 0.6, roughness: 0.35 }), 0, -0.12, 0, bell);
  const hammer = box(0.03, 0.28, 0.03, mat('#5b4a3a'), 0.3, -0.25, 0.05, bell); hammer.rotation.z = 0.6;
  const clockT = canvasTex(256, 256, (g) => { g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#1a1a2e';
    for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30; g.lineWidth = i % 5 ? 2 : 7; g.beginPath(); g.moveTo(128 + 112 * Math.sin(a), 128 - 112 * Math.cos(a)); g.lineTo(128 + (i % 5 ? 102 : 92) * Math.sin(a), 128 - (i % 5 ? 102 : 92) * Math.cos(a)); g.stroke(); }
    g.fillStyle = '#1a1a2e'; g.font = '700 30px "Hind Siliguri"'; g.textAlign = 'center'; for (let h = 1; h <= 12; h++) { const a = h * Math.PI / 6; g.fillText(BN(h), 128 + 74 * Math.sin(a), 139 - 74 * Math.cos(a)); }
    /* 10:00: the hour hand at 10, the minute hand at 12 */
    g.lineCap = 'round'; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 55 * Math.sin(10 * Math.PI / 6), 128 - 55 * Math.cos(10 * Math.PI / 6)); g.stroke();
    g.lineWidth = 7; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 40); g.stroke(); });
  const clk = new THREE.Mesh(new THREE.CircleGeometry(0.22, 40), new THREE.MeshStandardMaterial({ map: clockT, roughness: 0.6 })); clk.position.set(-2.4, 2.45, -1.96); VG.add(clk);
  const clkR = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.02, 10, 40), mat('#6b3f1f')); clkR.position.copy(clk.position); VG.add(clkR);
  /* cough syrup: a brown bottle with a white label, and its measuring cap with a 5 ml line */
  const syr = new THREE.Group(); G.add(syr); syr.visible = false;
  const bp = [[0, 0], [0.032, 0], [0.034, 0.005], [0.034, 0.09], [0.026, 0.105], [0.012, 0.115], [0.012, 0.13], [0, 0.13]].map(q => new THREE.Vector2(q[0], q[1]));
  const bottle = new THREE.Mesh(new THREE.LatheGeometry(bp, 32), mat('#6b3412', { roughness: 0.2, metalness: 0.1 })); bottle.castShadow = true; syr.add(bottle);
  const lbl = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, 26); g.fillStyle = '#1a1a2e'; g.font = '700 40px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('কাশির সিরাপ', w / 2, 84); });
  const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.0345, 0.0345, 0.05, 32, 1, true, -Math.PI * 0.45, Math.PI * 0.9), new THREE.MeshStandardMaterial({ map: lbl })); lb.position.y = 0.05; syr.add(lb);
  const capM = new THREE.MeshStandardMaterial({ color: '#f4f4f4', transparent: true, opacity: 0.75, roughness: 0.3, side: THREE.DoubleSide });
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.016, 0.03, 28, 1, true), capM); cap.position.set(0.07, 0.015, 0.03); syr.add(cap);
  const syrT = new THREE.Mesh(new THREE.CylinderGeometry(0.0175, 0.016, 0.017, 28), mat('#a0361a', { transparent: true, opacity: 0.85 })); syrT.position.set(0.07, 0.0095, 0.03); syr.add(syrT);
  const capLine = new THREE.Mesh(new THREE.TorusGeometry(0.0177, 0.0008, 6, 32), mat('#1a1a2e')); capLine.rotation.x = Math.PI / 2; capLine.position.set(0.07, 0.018, 0.03); syr.add(capLine);
  /* a cloth on the table with a tailor's tape across it */
  const tailor = new THREE.Group(); G.add(tailor); tailor.visible = false;
  const clothT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#2f5d8a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < w; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); } });
  const cloth = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.004, 0.6), new THREE.MeshStandardMaterial({ map: clothT, roughness: 1 })); cloth.position.set(0, K1.TY + 0.002, K1.Z); cloth.receiveShadow = true; tailor.add(cloth);
  const tapeT = canvasTex(2048, 64, (g, w, h) => { g.fillStyle = '#f5d33b'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a2e'; for (let i = 0; i <= 60; i++) { const x = i / 60 * w; g.fillRect(x - 1.5, 0, 3, i % 5 ? 16 : 28); }
    g.font = '700 26px "Hind Siliguri"'; for (let i = 5; i < 60; i += 5) g.fillText(BN(i), i / 60 * w - 14, 58); g.fillStyle = '#c0392b'; g.fillRect(38 / 60 * w - 3, 0, 6, h); });
  const tape = new THREE.Mesh(new THREE.BoxGeometry(1.524, 0.0015, 0.016), [mat('#e9c22e'), mat('#e9c22e'), new THREE.MeshStandardMaterial({ map: tapeT }), mat('#e9c22e'), mat('#e9c22e'), mat('#e9c22e')]);
  tape.position.set(0.1, K1.TY + 0.0055, K1.Z + 0.05); tailor.add(tape);
  /* ---- the classroom ---- */
  const CG = new THREE.Group(); CG.position.set(K3.X, 0, 0); scene.add(CG); CG.visible = false;
  { const hw = K3.W / 2, hd = K3.D / 2, H = K3.H, wall = mat('#cfe6b8'), skirt = mat('#7fa35e');
    const tl = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d9dcd6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8bcb4'; g.lineWidth = 4; g.strokeRect(0, 0, w, h); });
    tl.wrapS = tl.wrapT = THREE.RepeatWrapping; tl.repeat.set(K3.W / 0.6, K3.D / 0.6);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(K3.W, K3.D), new THREE.MeshStandardMaterial({ map: tl, roughness: 0.7 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; CG.add(fl);
    const ct = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f2f3ef'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9ccc4'; g.lineWidth = 5; g.strokeRect(0, 0, w, h); });
    ct.wrapS = ct.wrapT = THREE.RepeatWrapping; ct.repeat.set(K3.W / 1.2, K3.D / 1.2);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(K3.W, K3.D), new THREE.MeshStandardMaterial({ map: ct, roughness: 0.9, emissive: '#ffffff', emissiveIntensity: 0.45 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; CG.add(ce);
    [[-2.2, -1.5], [2.2, -1.5], [-2.2, 1.5], [2.2, 1.5]].forEach(([x, z]) => { box(1.3, 0.05, 0.22, mat('#d0d3cc'), x, H - 0.03, z, CG, false); box(1.2, 0.03, 0.12, new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fffbe8', emissiveIntensity: 0.9 }), x, H - 0.06, z, CG, false); });
    /* walls: front (with the door opening at x 3.3..4.3), right, back, left with three windows */
    box(K3.W, H, 0.12, wall, 0, H / 2, -hd - 0.06, CG);
    /* right wall with the door opening near the front, z -3.4..-2.4 (my note 2026-12-03: the door is in the side wall) */
    box(0.12, H, 0.6, wall, hw + 0.06, H / 2, -hd + 0.3, CG); box(0.12, H, K3.D - 1.6, wall, hw + 0.06, H / 2, -2.4 + (K3.D - 1.6) / 2, CG); box(0.12, H - 2.15, 1.0, wall, hw + 0.06, (H + 2.15) / 2, -2.9, CG); box(K3.W, H, 0.12, wall, 0, H / 2, hd + 0.06, CG);
    /* left wall: solid below 0.9 m and above 2.4 m, windows between, piers between the windows */
    box(0.12, 0.9, K3.D, wall, -hw - 0.06, 0.45, 0, CG); box(0.12, H - 2.4, K3.D, wall, -hw - 0.06, (H + 2.4) / 2, 0, CG);
    [-3.6, -1.2, 1.2, 3.6].forEach(z => box(0.12, 1.5, 0.8, wall, -hw - 0.06, 1.65, z, CG));
    const sky = new THREE.MeshBasicMaterial({ color: '#cfe9f8' });
    [-2.4, 0, 2.4].forEach(z => { const q = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.5), sky); q.rotation.y = Math.PI / 2; q.position.set(-hw - 0.1, 1.65, z); CG.add(q);
      const fr = mat('#f4f4f0'); box(0.08, 0.06, 1.6, fr, -hw + 0.02, 0.92, z, CG); box(0.08, 0.06, 1.6, fr, -hw + 0.02, 2.38, z, CG); box(0.08, 1.5, 0.05, fr, -hw + 0.02, 1.65, z, CG);
      for (let k = -2; k <= 2; k++) cyl(0.008, 0.008, 1.45, mat('#3b3f44', { metalness: 0.5 }), -hw + 0.04, 1.65, z + k * 0.3, CG, 6); });
    /* skirting all round */
    box(K3.W, 0.14, 0.02, skirt, 0, 0.07, -hd + 0.01, CG, false); box(0.02, 0.14, K3.D, skirt, hw - 0.01, 0.07, 0, CG, false); box(0.02, 0.14, K3.D, skirt, -hw + 0.01, 0.07, 0, CG, false);
    /* the board with its chalk ledge, the notice board, the clock, the door */
    const bb = canvasTex(1024, 420, (g, w, h) => { g.fillStyle = '#2c4a3c'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.88)'; g.font = '700 54px "Hind Siliguri"'; g.fillText('অধ্যায় ১: বৈজ্ঞানিক প্রক্রিয়া ও পরিমাপ', 50, 110); g.font = '600 52px "Hind Siliguri"'; g.fillText('আজকের পাঠ: পরিমাপ', 50, 230); });
    box(3.3, 1.35, 0.06, mat('#8a5a30'), 0, 1.65, -hd + 0.03, CG); const b = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 1.18), new THREE.MeshStandardMaterial({ map: bb, roughness: 0.9 })); b.position.set(0, 1.65, -hd + 0.065); CG.add(b);
    box(3.1, 0.04, 0.09, mat('#8a5a30'), 0, 0.97, -hd + 0.07, CG);
    const nb = canvasTex(256, 192, (g, w, h) => { g.fillStyle = '#c99a5b'; g.fillRect(0, 0, w, h); [['#fff', 20, 20, 70, 90], ['#f7e27a', 110, 30, 50, 50], ['#fff', 175, 25, 60, 80], ['#bfe3f3', 40, 120, 80, 55], ['#fff', 150, 115, 80, 60]].forEach(([c, x, y, ww, hh]) => { g.fillStyle = c; g.fillRect(x, y, ww, hh); }); });
    box(1.15, 0.9, 0.04, mat('#7a4a26'), -2.6, 1.75, -hd + 0.03, CG); const nbm = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.8), new THREE.MeshStandardMaterial({ map: nb })); nbm.position.set(-2.6, 1.75, -hd + 0.055); CG.add(nbm);
    const ck = canvasTex(256, 256, (g) => { g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#1a1a2e'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = 8; g.beginPath(); g.moveTo(128 + 112 * Math.sin(a), 128 - 112 * Math.cos(a)); g.lineTo(128 + 92 * Math.sin(a), 128 - 92 * Math.cos(a)); g.stroke(); }
      g.lineCap = 'round'; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 55 * Math.sin(10 * Math.PI / 6), 128 - 55 * Math.cos(10 * Math.PI / 6)); g.stroke(); g.lineWidth = 7; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 40); g.stroke(); });
    const cm3 = new THREE.Mesh(new THREE.CircleGeometry(0.2, 40), new THREE.MeshStandardMaterial({ map: ck })); cm3.position.set(2.35, 2.35, -hd + 0.03); CG.add(cm3);
    const cr3 = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.02, 10, 40), mat('#2f6fa3')); cr3.position.copy(cm3.position); CG.add(cr3);
    box(0.06, 2.2, 1.1, mat('#f2efe6'), hw + 0.02, 1.1, -2.9, CG); box(0.05, 2.08, 0.92, mat('#8a5a30'), hw - 0.02, 1.04, -2.9, CG);
    cyl(0.025, 0.025, 0.05, mat('#d9b27a', { metalness: 0.6 }), hw - 0.06, 1.0, -2.55, CG, 10).rotation.z = Math.PI / 2;
    /* the teacher's table and chair, left of the board */
    const td = mat('#8a4f2a'); box(1.4, 0.05, 0.7, td, -2.4, 0.76, -hd + 1.2, CG); box(1.4, 0.7, 0.04, td, -2.4, 0.4, -hd + 0.88, CG);
    [-0.66, 0.66].forEach(dx => box(0.05, 0.74, 0.66, td, -2.4 + dx, 0.37, -hd + 1.2, CG));
    box(0.45, 0.05, 0.45, mat('#5c6670'), -2.4, 0.46, -hd + 0.55, CG); box(0.45, 0.5, 0.05, mat('#5c6670'), -2.4, 0.73, -hd + 0.33, CG);
    [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].forEach(([dx, dz]) => box(0.03, 0.46, 0.03, mat('#3b3f44'), -2.4 + dx, 0.23, -hd + 0.55 + dz, CG));
    /* benches: a high bench (to write on) and a low bench (to sit on), 3 per row on each side of the middle aisle, 4 rows from z = -1.4 */
    const wd = mat('#a0693a'), wl = mat('#7a4a26');
    for (let r = 0; r < 4; r++) for (const side of [-1, 1]) for (let c = 0; c < 2; c++) {
      const x = side * (1.25 + c * 1.75), z = -1.4 + r * 1.25;
      box(1.5, 0.04, 0.38, wd, x, 0.74, z, CG); box(1.5, 0.04, 0.3, wd, x, 0.44, z + 0.45, CG);
      [-0.68, 0.68].forEach(dx => { box(0.05, 0.72, 0.36, wl, x + dx, 0.36, z, CG); box(0.05, 0.42, 0.28, wl, x + dx, 0.21, z + 0.45, CG); }); }
    const L3 = new THREE.PointLight('#fff6e0', 0.8, 14, 1); L3.position.set(0, 2.9, 0.5); CG.add(L3);
  }
  V1 = { CG, syr, tailor, VG, mst, jugV, stick, G, glasses, fill, GL, cup, spoon, heap, grains, sbowl, jug, jw, jR, jH, plates, ices, puddles, gam };
};

/* o.k1 = { glasses: [{x, z, h (liquid height, m), sugar (0..1 remaining, undefined = none)}],   index 0 = sherbet, 1 and 2 = water
            cup: {x, z, sugar}, bowl: {x, z}, spoon: {at:[x,y,z] (bowl tip, world), tilt (rad, + = tipped forward), yaw, heap (0..1)},
            pour: {a:[x,y,z], b:[x,y,z], p (0..1 along the fall)}, jug: {x, z, h, tilt},
            ice: [{x, z, s (edge m), wrap (0..1), puddle (m radius)}] }
   Positions x, z are relative to the table centre (K1.X, K1.Z); y is above the table top. */
frameV3 = function (o) {
  _f1(o);
  const V = V1, q = o.k1, on = !!q; V.G.visible = on; V.stick.visible = !!o.stick; V.jugV.visible = !!o.jugV;
  /* o.ver = {mstick: x of the metre stick's 0 end (m from the rope start) or undefined} */
  V.CG.visible = !!o.cls; V.VG.visible = !!o.ver; if (o.ver) { const m = o.ver.mstick; V.mst.visible = m !== undefined; if (m !== undefined) V.mst.position.set(K2.R0 + m + 0.5, 0.004, K2.RZ + 0.07); }
  if (!on) return;
  V.syr.visible = !!q.syrup; if (q.syrup) V.syr.position.set(q.syrup.x, K1.TY, K1.Z + q.syrup.z); V.tailor.visible = !!q.tape;
  const T = (x, z) => [x, K1.TY, K1.Z + z];
  V.glasses.forEach((gl, i) => { const s = (q.glasses || [])[i]; gl.g.visible = !!s; if (!s) return;
    gl.g.position.set(...T(s.x, s.z)); V.fill(gl, s.h === undefined ? 0.1 : s.h);
    const r = s.sugar; gl.sugar.visible = r !== undefined && r > 0.004; if (gl.sugar.visible) gl.sugar.scale.setScalar(Math.cbrt(r)); });
  V.cup.visible = !!q.cup; if (q.cup) { V.cup.position.set(q.cup.x, K1.TY + 0.0045, K1.Z + q.cup.z); V.cup.rotation.y = q.cup.rot || 0; const r = q.cup.sugar;
    V.cup.userData.sugar.visible = r !== undefined && r > 0.01; if (V.cup.userData.sugar.visible) { const k = Math.cbrt(r); V.cup.userData.sugar.scale.set(0.7 * k, 0.35 * k, 0.7 * k); } }
  V.sbowl.visible = !!q.bowl; if (q.bowl) V.sbowl.position.set(...T(q.bowl.x, q.bowl.z));
  V.spoon.visible = !!q.spoon; if (q.spoon) { const s = q.spoon; V.spoon.position.set(s.at[0], K1.TY + s.at[1], K1.Z + s.at[2]);
    V.spoon.rotation.set(s.tilt || 0, s.yaw || 0, s.lift === undefined ? 0.22 : s.lift, 'YXZ'); V.heap.visible = (s.heap || 0) > 0.02; V.heap.scale.set(0.75 * Math.cbrt(s.heap || 0), 0.6 * Math.cbrt(s.heap || 0), 0.55 * Math.cbrt(s.heap || 0)); }
  const pr0 = q.pour;
  V.grains.forEach((m, i) => { m.visible = !!pr0 && pr0.p > 0 && pr0.p < 1; if (!m.visible) return;
    const f = ((i / V.grains.length) + pr0.p * 3) % 1, a = pr0.a, b = pr0.b, j = Math.sin(i * 12.9) * 0.004;
    m.position.set(a[0] + (b[0] - a[0]) * f + j, K1.TY + a[1] + (b[1] - a[1]) * f * f, K1.Z + a[2] + (b[2] - a[2]) * f + Math.cos(i * 7.3) * 0.004); m.rotation.set(i, i * 2, i * 3); });
  V.jug.visible = !!q.jug; if (q.jug) { V.jug.position.set(q.jug.x, K1.TY + (q.jug.y || 0), K1.Z + q.jug.z); V.jug.rotation.z = q.jug.tilt || 0; const h = q.jug.h || 0;
    V.jw.visible = h > 0.003; V.jw.scale.set(1, Math.max(h, 0.001), 1); V.jw.position.y = h / 2 + 0.003; }
  [0, 1].forEach(i => { const c = (q.ice || [])[i]; V.plates[i].visible = V.ices[i].visible = V.puddles[i].visible = !!c; if (!c) return;
    V.plates[i].position.set(...T(c.x, c.z)); const s = Math.max(c.s, 0.0005); V.ices[i].visible = c.s > 0.002 && (c.wrap || 0) < 0.98;
    V.ices[i].scale.set(s, s * 0.9, s); V.ices[i].position.set(c.x, K1.TY + 0.006 + s * 0.45, K1.Z + c.z); V.ices[i].rotation.y = 0.5;
    const pd = c.puddle || 0; V.puddles[i].visible = pd > 0.002; V.puddles[i].scale.setScalar(pd); V.puddles[i].position.set(c.x, K1.TY + 0.0075, K1.Z + c.z); });
  const w = (q.ice || []).find(c => c.wrap !== undefined && (c.wrap > 0 || c.unwrapped));
  V.gam.visible = !!w; if (w) {
    /* wrapped: a bundle on the plate over the ice. Unwrapped: lifted off in an arc and laid folded on the table, wholly to the
       right of the plate (plate radius 0.10 m, folded cloth 0.06 m half-width: centre 0.22 m from the plate's centre) */
    const k = ease(cl(w.wrap)), u = 1 - k;
    V.gam.scale.set(0.06, 0.03 * k + 0.012 * u, 0.055 - 0.01 * u);
    V.gam.position.set(w.x + 0.22 * u, K1.TY + (0.008 + 0.026 * k) * k + 0.012 * u + 0.09 * Math.sin(Math.PI * u), K1.Z + w.z); }
};

/* cameras for this video */
const C1 = {
  /* the table from the chair side, a little above it: glass and cup side by side */
  table: (dx = 0) => ({ pos: [K1.X + dx, K1.TY + 0.2, K1.Z + 0.62], look: [K1.X + dx, K1.TY + 0.06, K1.Z - 0.02], fov: 34, level: true }),
  /* close on one glass at eye level with its bottom */
  glass: (x, z = 0) => ({ pos: [K1.X + x, K1.TY + 0.10, K1.Z + z + 0.42], look: [K1.X + x, K1.TY + 0.045, K1.Z + z], fov: 30, level: true })
};
C1.wall = () => ({ pos: [K2.X + 0.75, 1.72, 0.6], look: [K2.X + 0.75, 1.68, -1.9], fov: 40 });
/* the table seen with the glasses low in the picture, so a panel fits above them */
C1.tableLow = (dx = 0) => ({ pos: [K1.X + dx, K1.TY + 0.2, K1.Z + 0.62], look: [K1.X + dx, K1.TY + 0.115, K1.Z - 0.02], fov: 34, level: true });
C1.rope = () => ({ pos: [K2.X, 1.75, 3.7], look: [K2.X, 0.0, 0.5], fov: 62 });
C1.ropeNear = x => ({ pos: [K2.X + K2.R0 + x, 0.85, 1.75], look: [K2.X + K2.R0 + x, 0.0, 0.55], fov: 42 });
/* screen point of a table position (x, y above the top, z) */
const kp = (P, x, y, z) => P(K1.X + x, K1.TY + y, K1.Z + z);
