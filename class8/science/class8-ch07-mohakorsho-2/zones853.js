/* Class 8 chapter 5 video 3 (মেরুরজ্জু, প্রতিবর্ত ক্রিয়া ও রেচন): the new 3D things, on top of zones852.js.
   - the village room of chapter 6 (Q8.VR) in a load-shedding evening: a hurricane lamp (red tank, glass chimney, flame, guard wires,
     bail) and an open book on the table; the room dark but for the lamp;
   - on the same table, a folded কাঁথা with a needle half through it, its point up (the pin of ৩ক, village);
   - a cork notice board on the back wall of the city study room (Q8.DT) with a paper pinned by a straight pin whose point comes out;
   - DK (x 17200) a dark room with a torch on a table, its beam turned to the camera (৩গ);
   - a vertebra model on the lab bench (M2), the spinal cord through it, its cut top showing the grey butterfly (২খ);
   - on the study table (Q8.DT): a clear glass of limewater with a straw, and a hand mirror (নিজে করো, ৮ক, ৮খ);
   - in the village yard: a bamboo bench with a palm-leaf fan and a gamcha (৭ক);
   - MO (x 17100) a city flat's passage in the morning: a bathroom door, a wall clock, a side table with a glass of water (৭খ). */
const Q853 = { DK: { X: 17200, W: 3.6, D: 3.2, H: 2.7, TY: 0.72, TZ: -0.9 }, MO: { X: 17100, W: 3.6, D: 3.0, H: 2.8 },
  LAMP: [-0.32, 0.03], BOOK: [0.04, 0.1], KANTHA: [0.36, 0.08] };
/* the point of the needle (world), where the finger is pricked in ৩ক */
const NEEDLE853 = () => [Q8.VR.X + Q853.KANTHA[0] + 0.01, Q8.VR.TY + 0.012 + 0.016 + 0.021, Q8.VR.TZ + Q853.KANTHA[1] + 0.012 + 0.013];
/* the point of the straight pin on the notice board (world) */
const BPIN853 = () => [Q8.DT.X + 0.95, 1.36, -Q8.DT.D / 2 + 0.035 + 0.012];
/* the vertebra model on the bench */
const VERT853 = () => [17300, 0.75, 0];
let V853 = null;
const _b853 = buildV3, _f853 = frameV3;

buildV3 = function (k) {
  _b853(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const V = V853 = {};
  const lathe = (pts, m, seg = 48) => { const g = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), m); g.castShadow = g.receiveShadow = true; return g; };
  const bx = (w, h, d, m, p, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; p.add(b); return b; };
  const cy = (r1, r2, h, m, p, x, y, z, seg = 24) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; p.add(c); return c; };
  const tube = (pts, r, m, p) => { const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a => new THREE.Vector3(...a))), 40, r, 8), m); t.castShadow = true; p.add(t); return t; };
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

  /* ================= the hurricane lamp and the book, on the village room's table ================= */
  {
    const R = Q8.VR, G = V.lamp = new THREE.Group(); G.position.set(R.X + Q853.LAMP[0], R.TY, R.TZ + Q853.LAMP[1]); scene.add(G);
    const red = mat('#b3261e', { roughness: 0.45, metalness: 0.35 }), redD = mat('#7d1a14', { roughness: 0.5, metalness: 0.4 }), tin = mat('#9aa0a6', { roughness: 0.35, metalness: 0.8 });
    /* the tank: wide, low, rounded shoulder, a filler cap */
    G.add(lathe([[0, 0], [0.072, 0], [0.076, 0.006], [0.078, 0.03], [0.072, 0.055], [0.05, 0.068], [0.03, 0.072], [0, 0.072]], red));
    cy(0.009, 0.009, 0.012, tin, G, 0.052, 0.062, 0.0);
    /* the burner and wick knob */
    cy(0.03, 0.034, 0.02, tin, G, 0, 0.082, 0); cy(0.008, 0.008, 0.02, tin, G, 0.0, 0.082, 0.045).rotation.x = Math.PI / 2;
    /* the glass chimney: a bulb (globe), clear with a faint warm tint */
    V.glassM = new THREE.MeshPhysicalMaterial({ color: '#fff6e8', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.28, side: THREE.DoubleSide, emissive: new THREE.Color('#ffb347'), emissiveIntensity: 0 });
    const gp = []; for (let i = 0; i <= 20; i++) { const t = i / 20, y = 0.092 + 0.13 * t, r = 0.026 + 0.034 * Math.sin(Math.PI * Math.min(1, t * 1.08)) + (t > 0.9 ? 0.004 : 0); gp.push([r, y]); }
    G.add(lathe(gp, V.glassM, 40));
    V.globeTop = 0.222;
    /* the flame: a small bright teardrop on the wick */
    V.flameM = new THREE.MeshBasicMaterial({ color: '#ffd36b', transparent: true, opacity: 0.95 });
    const fl = V.flame = lathe([[0, 0], [0.008, 0.006], [0.009, 0.014], [0.006, 0.026], [0, 0.04]], V.flameM, 20); fl.castShadow = false; fl.position.y = 0.094; G.add(fl);
    /* the top: a tin cap with air holes, then the bail */
    G.add(lathe([[0.03, 0.222], [0.044, 0.226], [0.046, 0.24], [0.03, 0.262], [0.016, 0.268], [0, 0.268]], redD));
    /* the guard: two side tubes from the tank to the top */
    [-1, 1].forEach(d => { tube([[d * 0.066, 0.06, 0], [d * 0.07, 0.15, 0], [d * 0.05, 0.235, 0]], 0.0045, redD, G); });
    V.bail = tube([[-0.05, 0.235, 0], [-0.04, 0.3, 0], [0, 0.322, 0], [0.04, 0.3, 0], [0.05, 0.235, 0]], 0.0025, tin, G);
    /* the lamp's light */
    V.lampL = new THREE.PointLight('#ffb35a', 0, 4.5, 1.6); V.lampL.position.set(0, 0.13, 0); G.add(V.lampL);

    /* the open book: two pages with printed lines, on a dark green cover */
    const B = V.book = new THREE.Group(); B.position.set(R.X + Q853.BOOK[0], R.TY, R.TZ + Q853.BOOK[1]); scene.add(B);
    bx(0.36, 0.006, 0.25, mat('#2f5d46', { roughness: 0.7 }), B, 0, 0.003, 0);
    const pageT = canvasTex(512, 720, (g, w, h) => { g.fillStyle = '#f7f1e1'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a5248';
      for (let y = 70; y < h - 50; y += 30) { let x = 50; while (x < w - 60) { const l = 20 + rnd() * 70; g.fillRect(x, y, Math.min(l, w - 50 - x), 7); x += l + 14; } } });
    [-1, 1].forEach(d => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.008, 0.235), [mat('#efe7d2'), mat('#efe7d2'), new THREE.MeshStandardMaterial({ map: pageT, roughness: 0.9 }), mat('#efe7d2'), mat('#efe7d2'), mat('#efe7d2')]);
      p.position.set(d * 0.088, 0.01, 0); p.rotation.z = -d * 0.04; p.castShadow = p.receiveShadow = true; B.add(p); });
  }

  /* ================= the কাঁথা with the needle (village) ================= */
  {
    const R = Q8.VR, G = V.kantha = new THREE.Group(); G.position.set(R.X + Q853.KANTHA[0], R.TY, R.TZ + Q853.KANTHA[1]); scene.add(G);
    const kt = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#c94a5a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8c35a'; g.fillRect(0, 0, w, 40); g.fillRect(0, h - 40, w, 40);
      g.strokeStyle = '#fff4d8'; g.lineWidth = 4; g.setLineDash([14, 10]); for (let y = 60; y < h - 50; y += 22) { g.beginPath(); g.moveTo(20, y); g.lineTo(w - 20, y); g.stroke(); }
      g.setLineDash([]); g.strokeStyle = '#2e6b8f'; g.lineWidth = 7; g.beginPath(); g.arc(256, 256, 110, 0, 7); g.stroke(); g.beginPath(); g.arc(256, 256, 60, 0, 7); g.stroke(); });
    bx(0.26, 0.012, 0.22, new THREE.MeshStandardMaterial({ map: kt, roughness: 1 }), G, 0, 0.006, 0);
    /* the needle: steel, its eye end in the cloth with a thread, its point up and towards the camera */
    const steel = mat('#d9dde2', { metalness: 0.9, roughness: 0.2 });
    const nd = cy(0.0012, 0.0018, 0.05, steel, G, 0.01, 0.012 + 0.016, 0.012); nd.rotation.x = 0.55; V.needle = nd;
    tube([[0.0, 0.013, 0.0], [-0.03, 0.018, 0.01], [-0.07, 0.014, 0.03], [-0.1, 0.013, 0.06]], 0.0011, mat('#f2e6c8'), G);
  }

  /* ================= the notice board on the study room's back wall (city) ================= */
  {
    const R = Q8.DT, G = V.board = new THREE.Group(); G.position.set(R.X + 0.95, 1.36, -R.D / 2 + 0.02); scene.add(G);
    const cork = canvasTex(512, 384, (g, w, h) => { g.fillStyle = '#b88a57'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${90 + rnd() * 70},${55 + rnd() * 40},20,${0.1 + rnd() * 0.25})`; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 2 + rnd() * 3); } });
    bx(0.9, 0.62, 0.025, new THREE.MeshStandardMaterial({ map: cork, roughness: 1 }), G, 0, 0, 0);
    const fr = mat('#5b3a22', { roughness: 0.6 }); [[0, 0.32, 0.94, 0.03], [0, -0.32, 0.94, 0.03], [-0.46, 0, 0.03, 0.66], [0.46, 0, 0.03, 0.66]].forEach(([x, y, w, h]) => bx(w, h, 0.04, fr, G, x, y, 0.005));
    const paper = (x, y, w, h, c, lines) => { const t = canvasTex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); g.fillStyle = '#444'; for (let i = 0; i < lines; i++) g.fillRect(18, 22 + i * 22, W - 36 - (i % 3) * 30, 7); });
      bx(w, h, 0.002, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), G, x, y, 0.014); };
    paper(-0.24, 0.1, 0.26, 0.34, '#fbfbf5', 9); paper(0.1, 0.12, 0.2, 0.26, '#fff3a6', 6); paper(0.3, -0.12, 0.2, 0.24, '#d9f0ff', 6);
    /* push pins in the other papers, and the straight pin of the first paper, in through it and out again, its point to the room */
    [[0.1, 0.24, '#d6332b'], [0.3, 0.0, '#2b6bd6'], [-0.24, 0.26, '#2bb34a']].forEach(([x, y, c]) => { cy(0.007, 0.007, 0.01, mat(c, { roughness: 0.4 }), G, x, y, 0.024).rotation.x = Math.PI / 2; });
    const steel = mat('#d9dde2', { metalness: 0.9, roughness: 0.2 });
    const pin = new THREE.Group(); pin.position.set(0, 0, 0.016); G.add(pin);
    const sh = cy(0.0012, 0.0012, 0.03, steel, pin, 0, 0, 0); sh.rotation.x = Math.PI / 2 - 0.5; sh.position.z = 0.006;
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.0022, 12, 8), steel); hd.position.set(0, 0.013, -0.006); pin.add(hd);
  }

  /* ================= DK: a dark room, a torch on the table turned to the camera ================= */
  {
    const R = Q853.DK, G = V.dark = new THREE.Group(); G.position.x = R.X; scene.add(G);
    const wall = mat('#5d6470', { roughness: 0.95 }), floor = mat('#6b5442', { roughness: 0.9 });
    bx(R.W, 0.05, R.D, floor, G, 0, -0.025, 0); bx(R.W, R.H, 0.05, wall, G, 0, R.H / 2, -R.D / 2); bx(0.05, R.H, R.D, wall, G, -R.W / 2, R.H / 2, 0); bx(0.05, R.H, R.D, wall, G, R.W / 2, R.H / 2, 0); bx(R.W, 0.05, R.D, wall, G, 0, R.H, 0);
    /* table, a closed curtain, a bed's end at the left */
    bx(0.9, 0.04, 0.55, mat('#6e4a2e'), G, 0, R.TY - 0.02, R.TZ); [[-0.4, -0.24], [0.4, -0.24], [-0.4, 0.24], [0.4, 0.24]].forEach(([x, z]) => bx(0.04, R.TY - 0.04, 0.04, mat('#5a3b24'), G, x, (R.TY - 0.04) / 2, R.TZ + z));
    bx(1.2, 1.3, 0.04, mat('#3d4f7a', { roughness: 1 }), G, 1.1, 1.45, -R.D / 2 + 0.05);
    bx(0.9, 0.45, 1.6, mat('#7a5b8f', { roughness: 1 }), G, -1.25, 0.225, 0.2);
    /* the torch: a black body, a silver head with a lens, lying on the table, its lens turned to the camera */
    const T = V.torch = new THREE.Group(); T.position.set(0.05, R.TY + 0.022, R.TZ + 0.05); T.rotation.y = -0.25; G.add(T);
    const body = cy(0.018, 0.018, 0.13, mat('#1d1f24', { roughness: 0.5 }), T, 0, 0, -0.03); body.rotation.x = Math.PI / 2;
    const head = cy(0.03, 0.02, 0.05, mat('#c7ccd2', { metalness: 0.85, roughness: 0.25 }), T, 0, 0.005, 0.055); head.rotation.x = Math.PI / 2;
    V.lensM = new THREE.MeshBasicMaterial({ color: '#555' }); const lens = new THREE.Mesh(new THREE.CircleGeometry(0.027, 28), V.lensM); lens.position.set(0, 0.005, 0.081); T.add(lens);
    V.torchL = new THREE.SpotLight('#fff6d8', 0, 7, 0.32, 0.4, 1.2); V.torchL.position.set(0, 0.005, 0.09); T.add(V.torchL); V.torchL.target.position.set(0, 0.3, 3); T.add(V.torchL.target);
    V.darkL = new THREE.PointLight('#8aa0c8', 0.35, 6, 1.5); V.darkL.position.set(0, 2.2, 0.8); G.add(V.darkL);
    G.visible = false;
  }

  /* ================= the vertebra model on the lab bench ================= */
  {
    const p = VERT853(), G = V.vert = new THREE.Group(); G.position.set(...p); scene.add(G);
    /* a small studio: a cream backdrop and a wooden table, so the model stands alone */
    { const S = new THREE.Group(); S.position.set(0, -p[1], 0); G.add(S); bx(4, 0.05, 3, mat('#d8cdb5', { roughness: 0.9 }), S, 0, -0.025, 0); bx(4, 2.6, 0.05, mat('#efe6d2', { roughness: 0.95 }), S, 0, 1.3, 1.0);
      bx(1.0, 0.04, 0.6, mat('#8a5a34', { roughness: 0.6 }), S, 0, p[1] - 0.02, 0); [[-0.45, -0.25], [0.45, -0.25], [-0.45, 0.25], [0.45, 0.25]].forEach(([x, z]) => bx(0.04, p[1] - 0.04, 0.04, mat('#6e4728'), S, x, (p[1] - 0.04) / 2, z)); }
    const bone = mat('#eadfc6', { roughness: 0.7 }), boneD = mat('#d8c9a6', { roughness: 0.75 });
    /* a stand and a rod: the model turns on it */
    cy(0.06, 0.07, 0.015, mat('#2c2f36', { roughness: 0.5 }), G, 0, 0.0075, 0); cy(0.004, 0.004, 0.12, tinM(), G, 0, 0.075, 0);
    function tinM() { return mat('#9aa0a6', { metalness: 0.8, roughness: 0.3 }); }
    const M = V.vertM = new THREE.Group(); M.position.y = 0.2; G.add(M);
    /* body (front), the arch round the canal (back), the spinous process, two transverse processes; model about 2.5 times life size */
    const bd = cy(0.055, 0.058, 0.055, bone, M, 0, 0, 0.078, 40);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.015, 14, 48), boneD); ring.rotation.set(Math.PI / 2, 0, 0); ring.position.set(0, 0, -0.01); M.add(ring);
    const sp = bx(0.022, 0.03, 0.085, bone, M, 0, -0.012, -0.095); sp.rotation.x = 0.35;
    [-1, 1].forEach(d => { const tp = bx(0.075, 0.022, 0.024, bone, M, d * 0.075, 0, -0.02); tp.rotation.y = d * 0.35; });
    /* the spinal cord through the canal: a yellow-cream rod; its cut top shows grey inside, white outside, the central canal */
    const cut = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f7f3ea'; g.beginPath(); g.ellipse(128, 128, 120, 100, 0, 0, 7); g.fill();
      g.fillStyle = '#a7999f'; [-1, 1].forEach(d => { g.beginPath(); g.moveTo(128, 108); g.bezierCurveTo(128 + d * 25, 80, 128 + d * 40, 40, 128 + d * 70, 45); g.bezierCurveTo(128 + d * 84, 50, 128 + d * 55, 95, 128 + d * 42, 128);
        g.bezierCurveTo(128 + d * 60, 155, 128 + d * 98, 190, 128 + d * 78, 205); g.bezierCurveTo(128 + d * 52, 214, 128 + d * 26, 168, 128, 148); g.fill(); });
      g.fillRect(116, 100, 24, 52); g.fillStyle = '#6fa8c8'; g.beginPath(); g.arc(128, 128, 9, 0, 7); g.fill(); });
    V.cordM853 = new THREE.MeshStandardMaterial({ color: '#f1e3b8', roughness: 0.6, emissive: new THREE.Color('#000') });
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.029, 0.029, 0.11, 32, 1, false), [V.cordM853, new THREE.MeshStandardMaterial({ map: cut, roughness: 0.6 }), V.cordM853]); cord.position.set(0, 0.012, -0.01); cord.castShadow = true; M.add(cord);
    G.visible = false;
  }

  /* ================= limewater glass, straw, hand mirror on the study table ================= */
  {
    const R = Q8.VR, G = V.lime = new THREE.Group(); G.position.set(R.X + 0.2, R.TY, R.TZ + 0.05); scene.add(G);
    const glassM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });
    { const gm = lathe([[0.034, 0], [0.036, 0.003], [0.042, 0.13], [0.0395, 0.13], [0.034, 0.006], [0, 0.006]], glassM); gm.renderOrder = 6; G.add(gm); }
    V.limeM = new THREE.MeshStandardMaterial({ color: '#d8eef5', emissive: '#000000', roughness: 0.2, transparent: true, opacity: 0.18, depthWrite: false });
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.0385, 0.035, 0.09, 32), V.limeM); w.position.y = 0.006 + 0.045; w.renderOrder = 2; G.add(w); V.limeW = w;
    /* the straw: white with a red stripe, from near the bottom up and out to the right, beyond the frame */
    const stT = canvasTex(64, 256, (g, W, H) => { g.fillStyle = '#fafafa'; g.fillRect(0, 0, W, H); g.fillStyle = '#d23b3b'; for (let y = -64; y < H; y += 40) { g.save(); g.translate(0, y); g.transform(1, 0.6, 0, 1, 0, 0); g.fillRect(0, 0, W, 12); g.restore(); } });
    const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.42, 16, 1, true), new THREE.MeshStandardMaterial({ map: stT, roughness: 0.5, side: THREE.DoubleSide }));
    /* the straw's pose from the glass itself (lesson of 2026-12-12: a straw set by eye came out through the wall): its foot stands on the
       inside bottom near the far wall (x0, y0), it leans on the near rim's inner edge (xr, yr), so the angle is atan((xr − x0)/(yr − y0)) */
    const SR = 0.0035, x0 = -0.034 + 0.006 + SR, y0 = 0.006 + SR, xr = 0.0395 - SR, yr = 0.13, a = Math.atan2(xr - x0, yr - y0), L = 0.42;
    V.strawA = a; straw.rotation.z = -a; straw.position.set(x0 + Math.sin(a) * L / 2, y0 + Math.cos(a) * L / 2, 0); straw.castShadow = true; G.add(straw);
    V.strawTip = [R.X + 0.2 + x0, R.TY + y0, R.TZ + 0.05];
    /* bubbles (instanced), set each frame */
    V.bub = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshStandardMaterial({ color: '#6fb6d6', emissive: '#2a6f8f', emissiveIntensity: 0.25, roughness: 0.1, transparent: true, opacity: 0.9 }), 40); V.bub.renderOrder = 3; G.add(V.bub);

    /* the hand mirror: a round mirror in a blue plastic frame on a small stand */
    const Mi = V.mirror = new THREE.Group(); Mi.position.set(R.X - 0.22, R.TY, R.TZ - 0.02); scene.add(Mi);
    const blue = mat('#3a78c2', { roughness: 0.4 });
    cy(0.05, 0.055, 0.012, blue, Mi, 0, 0.006, 0); cy(0.008, 0.008, 0.1, blue, Mi, 0, 0.06, 0);
    const fr = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.009, 12, 48), blue); fr.position.set(0, 0.2, 0); Mi.add(fr);
    const refl = canvasTex(256, 256, (g, W, H) => { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#dfe8ef'); gr.addColorStop(0.45, '#9fb2c2'); gr.addColorStop(0.55, '#b9c9d6'); gr.addColorStop(1, '#7d91a3'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(110,80,60,0.5)'; g.fillRect(0, 170, W, 90); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(40, 30); g.lineTo(90, 30); g.lineTo(30, 150); g.lineTo(10, 150); g.fill(); });
    const glass = new THREE.Mesh(new THREE.CircleGeometry(0.084, 48), new THREE.MeshStandardMaterial({ map: refl, metalness: 0.6, roughness: 0.08 })); glass.position.set(0, 0.2, 0.002); Mi.add(glass);
    const fogT = canvasTex(256, 256, (g, W, H) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.7, 'rgba(245,248,250,0.85)'); gr.addColorStop(1, 'rgba(245,248,250,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * 0.5})`; g.beginPath(); g.arc(rnd() * W, rnd() * H, 1 + rnd() * 2, 0, 7); g.fill(); } });
    V.fogM = new THREE.MeshBasicMaterial({ map: fogT, transparent: true, opacity: 0, depthWrite: false });
    const fog = new THREE.Mesh(new THREE.CircleGeometry(0.084, 48), V.fogM); fog.position.set(0, 0.2, 0.004); Mi.add(fog);
    G.visible = Mi.visible = false;
  }

  /* ================= the village yard: a bamboo bench, a palm-leaf fan, a gamcha ================= */
  {
    const X = ROAD.VIL.X, G = V.yard = new THREE.Group(); G.position.set(X - 1.2, 0, 0.6); scene.add(G);
    const bam = mat('#c9a865', { roughness: 0.7 });
    for (let i = 0; i < 6; i++) { const c = cy(0.03, 0.03, 1.3, bam, G, 0, 0.45, -0.15 + i * 0.06, 12); c.rotation.z = Math.PI / 2; }
    [[-0.55, -0.16], [0.55, -0.16], [-0.55, 0.2], [0.55, 0.2]].forEach(([x, z]) => cy(0.03, 0.03, 0.45, bam, G, x, 0.225, z, 10));
    /* the fan: a round palm leaf with folds, a bound rim and a handle, lying on the bench */
    const fanT = canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#d9c08a'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#a88a4e'; g.lineWidth = 3;
      for (let a = 0; a < 40; a++) { const t = Math.PI * 0.15 + a / 40 * Math.PI * 1.7; g.beginPath(); g.moveTo(128, 200); g.lineTo(128 + 124 * Math.cos(t), 128 + 124 * Math.sin(t)); g.stroke(); }
      g.strokeStyle = '#b5462e'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.stroke(); });
    const fan = new THREE.Mesh(new THREE.CircleGeometry(0.16, 40), new THREE.MeshStandardMaterial({ map: fanT, roughness: 0.9, side: THREE.DoubleSide })); fan.rotation.x = -Math.PI / 2; fan.position.set(-0.25, 0.485, 0.02); fan.castShadow = true; G.add(fan);
    const hd = cy(0.012, 0.012, 0.2, mat('#8a6a3a'), G, -0.25, 0.49, 0.25, 10); hd.rotation.x = Math.PI / 2;
    /* the gamcha: red and white checks, folded over the bench's end */
    const gT = canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#c62f35'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < W; i += 32) { g.fillRect(i, 0, 8, H); g.fillRect(0, i, W, 8); } g.fillStyle = 'rgba(40,80,160,.5)'; for (let i = 16; i < W; i += 64) { g.fillRect(i, 0, 4, H); g.fillRect(0, i, W, 4); } });
    const gm = new THREE.MeshStandardMaterial({ map: gT, roughness: 1, side: THREE.DoubleSide });
    bx(0.3, 0.008, 0.42, gm, G, 0.35, 0.487, 0.03); const hang = bx(0.3, 0.3, 0.008, gm, G, 0.35, 0.34, 0.245); hang.rotation.x = 0.08;
    G.visible = false;
  }

  /* ================= MO: a city flat's passage in the morning ================= */
  {
    const R = Q853.MO, G = V.morn = new THREE.Group(); G.position.x = R.X; scene.add(G);
    const wall = mat('#d9e4d0', { roughness: 0.95 });
    const tileT = canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#d8d3c8'; g.fillRect(0, 0, W, H); g.strokeStyle = '#b5ad9e'; g.lineWidth = 3; for (let i = 0; i <= W; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, H); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(W, i); g.stroke(); } });
    tileT.wrapS = tileT.wrapT = THREE.RepeatWrapping; tileT.repeat.set(5, 4);
    bx(R.W, 0.05, R.D, new THREE.MeshStandardMaterial({ map: tileT, roughness: 0.6 }), G, 0, -0.025, 0);
    bx(R.W, R.H, 0.05, wall, G, 0, R.H / 2, -R.D / 2); bx(0.05, R.H, R.D, wall, G, -R.W / 2, R.H / 2, 0); bx(0.05, R.H, R.D, wall, G, R.W / 2, R.H / 2, 0);
    /* the bathroom door: a white door, a little open, light blue tiles inside; the door frame */
    const fr = mat('#8a5a34', { roughness: 0.6 });
    bx(0.06, 2.1, 0.08, fr, G, -0.85, 1.05, -R.D / 2 + 0.04); bx(0.06, 2.1, 0.08, fr, G, -0.05, 1.05, -R.D / 2 + 0.04); bx(0.86, 0.06, 0.08, fr, G, -0.45, 2.13, -R.D / 2 + 0.04);
    const inT = canvasTex(256, 512, (g, W, H) => { g.fillStyle = '#bfe0ea'; g.fillRect(0, 0, W, H); g.strokeStyle = '#94bfcc'; g.lineWidth = 3; for (let i = 0; i <= W; i += 42) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, H); g.stroke(); } for (let i = 0; i <= H; i += 42) { g.beginPath(); g.moveTo(0, i); g.lineTo(W, i); g.stroke(); } });
    bx(0.76, 2.08, 0.01, new THREE.MeshBasicMaterial({ map: inT }), G, -0.45, 1.04, -R.D / 2 + 0.03);
    const door = new THREE.Group(); door.position.set(-0.83, 0, -R.D / 2 + 0.06); door.rotation.y = -0.75; G.add(door);
    bx(0.76, 2.06, 0.04, mat('#b98a5e', { roughness: 0.5 }), door, 0.38, 1.04, 0); cy(0.012, 0.012, 0.09, mat('#b8bec6', { metalness: 0.85, roughness: 0.3 }), door, 0.68, 1.0, 0.04).rotation.z = Math.PI / 2;
    /* the wall clock, at 7 o'clock */
    const ck = new THREE.Group(); ck.position.set(0.55, 1.75, -R.D / 2 + 0.04); G.add(ck);
    const face = canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.fillStyle = '#1a1a2e'; g.font = 'bold 34px Hind Siliguri, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      ['১২', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯', '১০', '১১'].forEach((n, i) => { const a = i / 12 * Math.PI * 2 - Math.PI / 2; g.fillText(n, 128 + 96 * Math.cos(a), 128 + 96 * Math.sin(a)); }); });
    const cf = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 40), [mat('#2b2f3a'), new THREE.MeshStandardMaterial({ map: face }), mat('#2b2f3a')]); cf.rotation.x = Math.PI / 2; ck.add(cf);
    const hand = (L, w, a) => { const h = new THREE.Mesh(new THREE.BoxGeometry(w, L, 0.004), mat('#1a1a2e')); h.geometry.translate(0, L / 2, 0); h.position.z = 0.02; h.rotation.z = -a; ck.add(h); };
    hand(0.08, 0.012, 7 / 12 * Math.PI * 2); hand(0.12, 0.008, 0);
    /* a small table with a glass of water */
    bx(0.5, 0.04, 0.4, mat('#7a5232'), G, 0.95, 0.74, -R.D / 2 + 0.35); [[-0.21, -0.16], [0.21, -0.16], [-0.21, 0.16], [0.21, 0.16]].forEach(([x, z]) => bx(0.035, 0.72, 0.035, mat('#5f3f25'), G, 0.95 + x, 0.36, -R.D / 2 + 0.35 + z));
    const gl = lathe([[0.032, 0], [0.034, 0.003], [0.04, 0.12], [0.0375, 0.12], [0.032, 0.006], [0, 0.006]], new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.05, transparent: true, opacity: 0.3, side: THREE.DoubleSide })); gl.position.set(0.95, 0.76, -R.D / 2 + 0.35); G.add(gl);
    const wt = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.033, 0.09, 28), new THREE.MeshStandardMaterial({ color: '#cfe8f5', roughness: 0.05, transparent: true, opacity: 0.55 })); wt.position.set(0.95, 0.76 + 0.051, -R.D / 2 + 0.35); G.add(wt);
    /* morning light through a window on the right wall */
    V.mornL = new THREE.PointLight('#fff1d6', 0, 7, 1.2); V.mornL.position.set(0.8, 2.2, 0.6); G.add(V.mornL);
    G.visible = false;
  }
};

/* o.v853 = { lamp: {on 0..1, dark 0..1}, kantha: true, board: true, dark: {torch 0..1}, vert: {ry, hi}, lime: {milky 0..1, blow 0..1, t},
              mirror: {fog 0..1}, yard: true, morn: true } */
frameV3 = function (o) {
  _f853(o);
  const V = V853, q = o.v853 || {};
  const lit = q.lamp ? cl(q.lamp.on === undefined ? 1 : q.lamp.on) : 0;
  V.lamp.visible = V.book.visible = !!q.lamp; V.kantha.visible = !!q.kantha; V.board.visible = !!q.board; V.dark.visible = !!q.dark;
  V.vert.visible = !!q.vert; V.lime.visible = !!q.lime; V.mirror.visible = !!q.mirror; V.yard.visible = !!q.yard; V.morn.visible = !!q.morn;
  if ((q.lamp || q.kantha || q.lime || q.mirror) && typeof V81 !== 'undefined' && V81 && V81.kol) { V81.kol.visible = false; if (V81.vglass) V81.vglass.visible = false; if (V81.stream) V81.stream.visible = false; }
  /* the lamp: flame flickers, the globe glows a little, the room is lit by it in the dark */
  V.lampL.intensity = 2.4 * lit * (1 + 0.06 * Math.sin((q.t || 0) * 17) + 0.04 * Math.sin((q.t || 0) * 29));
  V.flame.visible = lit > 0.02; V.flame.scale.set(1, 1 + 0.08 * Math.sin((q.t || 0) * 13), 1); V.glassM.emissiveIntensity = 0.22 * lit;
  const dk = q.lamp ? cl(q.lamp.dark || 0) : q.dark ? 1 : 0;
  if (dk > 0 && typeof V85 !== 'undefined' && V85) { if (V85.sun) V85.sun.intensity *= (1 - 0.94 * dk); if (V85.hemi) V85.hemi.intensity *= (1 - 0.8 * dk); }
  if (q.dark) { const k = cl(q.dark.torch || 0); V.torchL.intensity = 6 * k; V.lensM.color.set(k > 0.05 ? '#fffbe8' : '#555'); }
  else V.torchL.intensity = 0;
  if (q.vert) { V.vertM.rotation.y = q.vert.ry || 0; const h = cl(q.vert.hi || 0); V.cordM853.color.set('#f1e3b8').lerp(new THREE.Color('#FFC83D'), 0.6 * h); V.cordM853.emissive.set('#FFC83D').multiplyScalar(0.25 * h); }
  if (q.lime) { const m = cl(q.lime.milky || 0); V.limeM.color.set('#d8eef5').lerp(new THREE.Color('#f7f7f2'), m); V.limeM.opacity = 0.18 + 0.8 * m; V.limeM.emissive.setRGB(0.55 * m, 0.55 * m, 0.53 * m);
    const b = cl(q.lime.blow || 0), tt = q.lime.t || 0, M4 = new THREE.Matrix4(); let n = 0;
    for (let i = 0; i < 40; i++) { const ph = (tt * 1.4 + i * 0.137) % 1, on = b > 0.02 && i < 22 * b; const r = 0.0018 + 0.0008 * ((i * 7) % 3);
      const x = -0.022 + 0.004 * Math.sin(i * 2.1 + tt * 3) + 0.006 * ph * Math.sin(i), z = 0.005 * Math.cos(i * 1.7), y = 0.024 + ph * 0.07;
      M4.makeScale(on ? r : 0.00001, on ? r : 0.00001, on ? r : 0.00001); M4.setPosition(x, y, z); V.bub.setMatrixAt(n++, M4); }
    V.bub.instanceMatrix.needsUpdate = true; }
  if (q.mirror) V.fogM.opacity = 0.85 * cl(q.mirror.fog || 0);
  if (q.morn) V.mornL.intensity = 0.5; else V.mornL.intensity = 0;
};

/* cameras of video 3 */
const CV853 = {
  /* the village table from the front, at a sitting student's eye level; k zooms to the lamp and the page */
  lamp: (k = 0) => { const R = Q8.VR, lx = R.X + Q853.LAMP[0]; return { pos: [R.X - 0.12 + 0.04 * k, R.TY + 0.38 - 0.12 * k, R.TZ + 1.05 - 0.55 * k], look: [lx + 0.18 + 0.02 * k, R.TY + 0.1, R.TZ + 0.02], fov: 42, near: 0.02 }; },
  /* the কাঁথা and needle close */
  kantha: (k = 0) => { const p = NEEDLE853(); return { pos: [p[0] - 0.04, p[1] + 0.2 - 0.07 * k, p[2] + 0.36 - 0.18 * k], look: [p[0], p[1] - 0.01, p[2]], fov: 40, near: 0.01 }; },
  /* the notice board, from the room */
  board: (k = 0) => { const p = BPIN853(); return { pos: [p[0] - 0.06, p[1] - 0.02, p[2] + 1.1 - 0.75 * k], look: [p[0], p[1], p[2]], fov: 44, level: true, near: 0.01 }; },
  /* the dark room from the bed's side, the torch on the table looking at you */
  dark: (k = 0) => { const R = Q853.DK; return { pos: [R.X - 0.15, R.TY + 0.32, R.TZ + 1.6 - 0.5 * k], look: [R.X + 0.05, R.TY + 0.06, R.TZ], fov: 46, level: true }; },
  /* the vertebra model close, a little above */
  vert: (k = 0) => { const p = VERT853(); return { pos: [p[0] + 0.1, p[1] + 0.42 + 0.12 * k, p[2] - 0.38 + 0.16 * k], look: [p[0], p[1] + 0.19, p[2]], fov: 36, near: 0.02 }; },
  /* the limewater glass from the side, the straw going out at the right */
  lime: (k = 0) => { const R = Q8.VR, x = R.X + 0.2; return { pos: [x + 0.02, R.TY + 0.1, R.TZ + 0.05 + 0.5 - 0.2 * k], look: [x + 0.03, R.TY + 0.075, R.TZ + 0.05], fov: 40, level: true, near: 0.02 }; },
  /* the hand mirror from the front */
  mirror: (k = 0) => { const R = Q8.VR, x = R.X - 0.22; return { pos: [x + 0.02, R.TY + 0.2, R.TZ + 0.65 - 0.3 * k], look: [x, R.TY + 0.19, R.TZ - 0.02], fov: 40, level: true, near: 0.02 }; },
  /* the yard at noon, the bench in front */
  yard: (k = 0) => { const X = ROAD.VIL.X; return { pos: [X - 1.0, 1.35 - 0.25 * k, 3.4 - 1.2 * k], look: [X - 1.2, 0.5, 0.4], fov: 46 }; },
  /* the passage in the morning */
  morn: (k = 0) => { const R = Q853.MO; return { pos: [R.X + 0.1, 1.45, 0.9 - 0.3 * k], look: [R.X + 0.1, 1.25, -R.D / 2], fov: 52, level: true }; }
};

/* ======================= 2D pictures of video 3 (set খ) ======================= */
const TITLE853 = 'মেরুরজ্জু, <b>প্রতিবর্ত ক্রিয়া</b> ও রেচন';
/* a question with its hint (no answer): the hint fades in after the question */
function hintRow3(y, n, q, h, o = 1, hp = 1) { return prow(y, BN(n), q + `<div style="font-size:42px;color:#6E4C00;margin-top:6px;opacity:${cl(hp).toFixed(2)}">হিন্ট: ${h}</div>`, 'w', o, 160, 1600, 48); }

/* ---- the reflex arc (চিত্র ৫.৬): the spinal cord cut across at the right, skin with a pin at the upper left, a muscle at the lower left.
   cx, cy = centre of the cord; returns the three paths so a part can run a dot along them ---- */
function arcGeo(cx = 1260, cy = 560) {
  return { cx, cy, skin: [300, 330], musc: [330, 790], gang: [900, 362],
    sens: [[300, 352], [520, 330], [720, 340], [900, 362], [1040, 400], [cx - 112, cy - 92]],
    inter: [[cx - 104, cy - 80], [cx - 70, cy - 10], [cx - 100, cy + 78]],
    mot: [[cx - 112, cy + 92], [1060, 720], [820, 780], [600, 795], [460, 792]] };
}
function arc853(G, o = 1, st = {}) {
  if (o <= 0) return ''; const { cx, cy } = G;
  let g = `<g opacity="${cl(o).toFixed(2)}">`;
  /* skin: epidermis over dermis, a small patch */
  g += `<rect x="170" y="300" width="270" height="70" rx="18" fill="#f6d9c6" stroke="#b3684a" stroke-width="4"/><rect x="170" y="300" width="270" height="22" rx="10" fill="#e9b796"/>`;
  /* the pin, its point on the skin */
  const pk = cl(st.pin === undefined ? 1 : st.pin), py = 330 - 70 * (1 - pk);
  g += `<line x1="300" y1="${F(py - 150)}" x2="300" y2="${F(py)}" stroke="#8a929c" stroke-width="7" stroke-linecap="round"/><circle cx="300" cy="${F(py - 156)}" r="16" fill="#d6332b" stroke="#7a1a14" stroke-width="3"/>`;
  /* the voluntary muscle: a red spindle with stripes and white tendons */
  g += `<path d="M${F(G.musc[0] - 190)} ${F(G.musc[1])} Q${F(G.musc[0])} ${F(G.musc[1] - 80 * (1 - 0.25 * (st.contract || 0)))} ${F(G.musc[0] + 190)} ${F(G.musc[1])} Q${F(G.musc[0])} ${F(G.musc[1] + 80 * (1 - 0.25 * (st.contract || 0)))} ${F(G.musc[0] - 190)} ${F(G.musc[1])} Z" fill="#d9746b" stroke="#8e3a33" stroke-width="5"/>`;
  for (let i = -3; i <= 3; i++) g += `<line x1="${F(G.musc[0] + i * 40)}" y1="${F(G.musc[1] - 40 + Math.abs(i) * 8)}" x2="${F(G.musc[0] + i * 40)}" y2="${F(G.musc[1] + 40 - Math.abs(i) * 8)}" stroke="#a84a42" stroke-width="3" opacity=".6"/>`;
  g += `<line x1="${F(G.musc[0] - 230)}" y1="${F(G.musc[1])}" x2="${F(G.musc[0] - 190)}" y2="${F(G.musc[1])}" stroke="#efe6d6" stroke-width="12" stroke-linecap="round"/><line x1="${F(G.musc[0] + 190)}" y1="${F(G.musc[1])}" x2="${F(G.musc[0] + 230)}" y2="${F(G.musc[1])}" stroke="#efe6d6" stroke-width="12" stroke-linecap="round"/>`;
  g += cordCut(cx, cy, 1, 1, st.grey || 0, st.white || 0);
  /* the nerves: sensory blue (with its ganglion), the connecting neuron yellow, motor pink; drawn to fraction st.* (0..1); cut = a gap */
  const w = 10;
  g += pathTo(G.sens, st.sens || 0, NC('sens'), w, 1);
  if ((st.sens || 0) > 0.6) g += `<ellipse cx="${G.gang[0]}" cy="${G.gang[1]}" rx="30" ry="20" fill="${NC('sens')}" stroke="#fff" stroke-width="4"/>`;
  g += pathTo(G.inter, st.inter || 0, NC('syn'), w, 1);
  g += pathTo(G.mot, st.mot || 0, NC('mot'), w, 1);
  if (st.cut) { const k = cl(st.cut); g += `<g opacity="${k.toFixed(2)}"><rect x="660" y="300" width="60" height="80" fill="${GROUNDN}"/><line x1="650" y1="300" x2="730" y2="380" stroke="#C62828" stroke-width="10" stroke-linecap="round"/><line x1="730" y1="300" x2="650" y2="380" stroke="#C62828" stroke-width="10" stroke-linecap="round"/></g>`; }
  return g + '</g>';
}

/* ---- the excretory system (চিত্র ৫.৭), no body outline: two kidneys, the great vessels between them, the ureters down to the bladder ---- */
function excr853(x, y, s = 1, o = 1, hi = {}, t = 0) {
  if (o <= 0) return ''; const P = (a, b) => `${F(x + a * s)} ${F(y + b * s)}`;
  let g = `<g opacity="${cl(o).toFixed(2)}">`;
  /* aorta (red) and vena cava (blue) down the middle */
  g += `<path d="M${P(-22, -330)} L${P(-22, 120)}" stroke="#d64541" stroke-width="${F(30 * s)}" stroke-linecap="round" fill="none"/><path d="M${P(24, -330)} L${P(24, 120)}" stroke="#3c6fd1" stroke-width="${F(30 * s)}" stroke-linecap="round" fill="none"/>`;
  const kid = d => { const K = (a, b) => P(d * a, b);
    return `<path d="M${K(150, -230)} C${K(230, -240)} ${K(270, -150)} ${K(260, -70)} C${K(250, 10)} ${K(200, 40)} ${K(150, 20)} C${K(120, 10)} ${K(118, -40)} ${K(130, -80)} C${K(118, -110)} ${K(100, -150)} ${K(150, -230)} Z" fill="${hi.kid ? NC('kid') : '#b4524a'}" stroke="#6e2a25" stroke-width="${F(5 * s)}"/>` +
      `<path d="M${K(160, -190)} C${K(215, -185)} ${K(235, -120)} ${K(225, -70)} C${K(215, -20)} ${K(185, 0)} ${K(160, -10)}" fill="none" stroke="#e3a59c" stroke-width="${F(10 * s)}" opacity=".7"/>`; };
  /* renal artery and vein from the vessels to each kidney */
  [-1, 1].forEach(d => { g += `<path d="M${P(d * 0 - 22, -120)} L${P(d * 132, -112)}" stroke="#d64541" stroke-width="${F(14 * s)}" stroke-linecap="round"/><path d="M${P(24, -92)} L${P(d * 132, -88)}" stroke="#3c6fd1" stroke-width="${F(14 * s)}" stroke-linecap="round"/>`; });
  g += kid(-1) + kid(1);
  /* ureters to the bladder, the bladder, the urethra */
  const ur = d => [[d * 138, -60], [d * 128, 40], [d * 96, 180], [d * 52, 285]];
  [-1, 1].forEach(d => { const pts = ur(d).map(([a, b]) => [x + a * s, y + b * s]); g += pathTo(pts, 1, '#e8c35a', 12 * s, 1); if (hi.flow) g += runDot(pts, ((t * 0.4) + (d > 0 ? 0.5 : 0)) % 1, '#f0d96a', 1, 10 * s); });
  const fill = cl(hi.fill || 0);
  g += `<path d="M${P(-80, 280)} C${P(-110, 360)} ${P(-60, 420)} ${P(0, 420)} C${P(60, 420)} ${P(110, 360)} ${P(80, 280)} C${P(50, 250)} ${P(-50, 250)} ${P(-80, 280)} Z" fill="#f3d7b9" stroke="#9c6a3e" stroke-width="${F(5 * s)}"/>`;
  if (fill > 0) g += `<clipPath id="bl3"><path d="M${P(-80, 280)} C${P(-110, 360)} ${P(-60, 420)} ${P(0, 420)} C${P(60, 420)} ${P(110, 360)} ${P(80, 280)} C${P(50, 250)} ${P(-50, 250)} ${P(-80, 280)} Z"/></clipPath><rect clip-path="url(#bl3)" x="${F(x - 120 * s)}" y="${F(y + (420 - 160 * fill) * s)}" width="${F(240 * s)}" height="${F(170 * s)}" fill="#f2df7a"/>`;
  g += `<path d="M${P(0, 420)} L${P(0, 500)}" stroke="#9c6a3e" stroke-width="${F(14 * s)}" stroke-linecap="round"/>`;
  return g + '</g>';
}
/* label points of excr853 (to be scaled) */
const EXPT = { kid: [220, -120], art: [80, -116], vein: [90, -90], ure: [118, 100], blad: [0, 350], ureth: [0, 480], aorta: [-22, -280], cava: [24, -280] };

/* ---- skin cut across, with a pore, a hair and a coiled sweat gland; sweat drops come out of the pore (k = 0..1) ---- */
function skin853(x, y, s = 1, o = 1, k = 0, t = 0) {
  if (o <= 0) return ''; const P = (a, b) => `${F(x + a * s)} ${F(y + b * s)}`;
  let g = `<g opacity="${cl(o).toFixed(2)}">`;
  g += `<rect x="${F(x - 380 * s)}" y="${F(y - 160 * s)}" width="${F(760 * s)}" height="${F(60 * s)}" fill="#e9b796" stroke="#a86a48" stroke-width="${F(4 * s)}"/>`;
  g += `<rect x="${F(x - 380 * s)}" y="${F(y - 100 * s)}" width="${F(760 * s)}" height="${F(260 * s)}" fill="#f6d9c6" stroke="#a86a48" stroke-width="${F(4 * s)}"/>`;
  g += `<rect x="${F(x - 380 * s)}" y="${F(y + 160 * s)}" width="${F(760 * s)}" height="${F(80 * s)}" fill="#f8ecc4" stroke="#a86a48" stroke-width="${F(4 * s)}"/>`;
  /* a hair in its follicle */
  g += `<path d="M${P(-200, 120)} L${P(-190, -160)} L${P(-215, -270)}" stroke="#3b2a20" stroke-width="${F(8 * s)}" fill="none" stroke-linecap="round"/><ellipse cx="${F(x - 200 * s)}" cy="${F(y + 125 * s)}" rx="${F(20 * s)}" ry="${F(16 * s)}" fill="#c98a68"/>`;
  /* the sweat gland: a coil deep down, its duct up to the pore */
  let coil = ''; for (let i = 0; i <= 50; i++) { const a = i / 50 * Math.PI * 6; coil += (i ? 'L' : 'M') + P(120 + 36 * Math.cos(a) + i * 0.6, 120 + 22 * Math.sin(a)); }
  g += `<path d="${coil}" fill="none" stroke="#F2965A" stroke-width="${F(10 * s)}" stroke-linecap="round"/><path d="M${P(150, 110)} C${P(160, 40)} ${P(100, -20)} ${P(110, -90)} L${P(110, -160)}" fill="none" stroke="#F2965A" stroke-width="${F(10 * s)}"/>`;
  g += `<ellipse cx="${F(x + 110 * s)}" cy="${F(y - 160 * s)}" rx="${F(16 * s)}" ry="${F(8 * s)}" fill="#7a3e1e"/>`;
  /* sweat drops out of the pore */
  if (k > 0) for (let i = 0; i < 3; i++) { const ph = (t * 0.35 + i / 3) % 1, dy = -175 - 70 * ph, r = (14 + 10 * ph) * s;
    g += `<path d="M${P(110, dy - 24 * (r / s) / 14)} Q${P(110 + r / s, dy)} ${P(110, dy + r / s)} Q${P(110 - r / s, dy)} ${P(110, dy - 24 * (r / s) / 14)}" fill="#bfe3f5" stroke="#5AA9DE" stroke-width="${F(3 * s)}" opacity="${(cl(k) * (1 - 0.3 * ph)).toFixed(2)}"/>`; }
  return g + '</g>';
}

/* ---- a grid of n dots (particles of breath, grains of waste): the first m of colour c, the rest grey ---- */
function dotGrid(x, y, cols, rows, gap, m, c, o = 1, r = 13, grey = '#c9c2b2') {
  if (o <= 0) return ''; let g = `<g opacity="${cl(o).toFixed(2)}">`, i = 0;
  for (let j = 0; j < rows; j++) for (let k = 0; k < cols; k++, i++) g += `<circle cx="${F(x + k * gap)}" cy="${F(y + j * gap)}" r="${r}" fill="${i < m ? c : grey}" stroke="#fff" stroke-width="2"/>`;
  return g + '</g>';
}

/* ---- a pair of lungs with the windpipe ---- */
function lungs853(x, y, s = 1, o = 1, hi = 0) {
  if (o <= 0) return ''; const P = (a, b) => `${F(x + a * s)} ${F(y + b * s)}`, c = hi ? NC('lung') : '#e79a9a';
  let g = `<g opacity="${cl(o).toFixed(2)}"><path d="M${P(0, -150)} L${P(0, -40)}" stroke="#c9b6a0" stroke-width="${F(22 * s)}" stroke-linecap="round"/>`;
  [-1, 1].forEach(d => { g += `<path d="M${P(d * 20, -60)} C${P(d * 70, -130)} ${P(d * 150, -110)} ${P(d * 160, -20)} C${P(d * 170, 70)} ${P(d * 150, 130)} ${P(d * 90, 130)} C${P(d * 40, 130)} ${P(d * 25, 60)} ${P(d * 20, -60)} Z" fill="${c}" stroke="#8e3a3a" stroke-width="${F(5 * s)}"/>`;
    g += `<path d="M${P(0, -40)} L${P(d * 30, -10)} L${P(d * 70, 30)} M${P(d * 30, -10)} L${P(d * 60, -40)}" stroke="#c9b6a0" stroke-width="${F(8 * s)}" fill="none" stroke-linecap="round"/>`; });
  return g + '</g>';
}

/* ---- a single eye (rule 04): white, iris, pupil, lashes; lid = 0 open .. 1 closed ---- */
function eye853(x, y, s = 1, lid = 0, o = 1) {
  if (o <= 0) return ''; const P = (a, b) => `${F(x + a * s)} ${F(y + b * s)}`, L = cl(lid);
  let g = `<g opacity="${cl(o).toFixed(2)}"><defs><clipPath id="eyc"><path d="M${P(-180, 0)} Q${P(0, -120)} ${P(180, 0)} Q${P(0, 120)} ${P(-180, 0)} Z"/></clipPath></defs>`;
  g += `<path d="M${P(-200, 0)} Q${P(0, -150)} ${P(200, 0)} Q${P(0, 150)} ${P(-200, 0)} Z" fill="#e9b796"/>`;
  g += `<g clip-path="url(#eyc)"><rect x="${F(x - 200 * s)}" y="${F(y - 130 * s)}" width="${F(400 * s)}" height="${F(260 * s)}" fill="#fbf8f2"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(72 * s)}" fill="#6b4226"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(30 * s * (1 - 0.35 * L))}" fill="#111"/><circle cx="${F(x + 22 * s)}" cy="${F(y - 24 * s)}" r="${F(12 * s)}" fill="#fff" opacity=".85"/>`;
  /* the upper lid comes down to cover the eye */
  g += `<path d="M${P(-200, -130)} L${P(200, -130)} L${P(200, 0)} Q${P(0, -120 + 240 * L)} ${P(-200, 0)} Z" fill="#dca582" stroke="#8a5236" stroke-width="${F(4 * s)}"/></g>`;
  g += `<path d="M${P(-180, 0)} Q${P(0, -120 + 240 * L)} ${P(180, 0)}" fill="none" stroke="#3b2418" stroke-width="${F(7 * s)}" stroke-linecap="round"/>`;
  for (let i = -4; i <= 4; i++) { const u = i / 4.6, bx = x + 180 * s * u, by = y + (-120 + 240 * L) * s * (1 - u * u); g += `<line x1="${F(bx)}" y1="${F(by)}" x2="${F(bx + i * 4 * s)}" y2="${F(by + (L > 0.5 ? 26 : -26) * s)}" stroke="#2a1a12" stroke-width="${F(4 * s)}" stroke-linecap="round"/>`; }
  g += `<path d="M${P(-170, -40)} Q${P(0, -190)} ${P(170, -40)}" fill="none" stroke="#4a2e1e" stroke-width="${F(14 * s)}" stroke-linecap="round" opacity=".9"/>`;
  return g + '</g>';
}
/* labels may name a thing (cord, sens, kid ...) instead of a colour key: map it through nkey (nerve85.js) */
{ const _labK = labK; labK = function (x, y, s, k = 'b', o = 1, size = 40) { return _labK(x, y, s, K2C[k] ? k : nkey(k), o, size); }; }
