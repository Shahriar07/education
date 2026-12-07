/* Class 8 chapter 6 video 1 (পরমাণুর গঠন, পারমাণবিক সংখ্যা ও আইসোটোপ): new places and things, through the same hooks
   (buildV3 / frameV3) as the zone files before it. Metres. Every place is shown only when its key is given in o.v81.
   R1 (x 13000) a village room: lime-washed mud walls, a wooden table with a clay কলসি and a steel glass. The কলসি tips by
       itself (no hand, plan) and rolls on its belly; the stream leaves the lowest point of its lip and falls on a parabola.
   R2 (x 13100) a studio with a cream backdrop: a 3D atom model (Dalton's solid ball that opens; nucleus of red protons and
       blue neutrons; green electrons on green orbits).
   R3 (x 13200) a school lab bench with an equal-arm balance, a pointer and a scale; model balls on its pans.
   R4 (x 13300) a dim lab for the gold-foil experiment: a lead block with a slot (the source), a gold foil in a frame, and a round
       screen round the foil that shows a dot of light where a particle hits it (the tracks are drawn on the overlay, atom81.js).
   R5 (x 13400) a hospital trolley with a steel tray of instruments (scissors, forceps, scalpel, syringe).
   R6 (x 13500) a lab bench for চিত্র ৬.৩: a clay pot of soil, the base of one stem and one leaf (never the whole plant, rule 04),
       a syringe that presses by itself, a probe on a stand and a dial meter whose needle rises.
   R7 (x 13600) a table with a clear box of strawberries (চিত্র ৬.৪).
   R8 (x 13700) a museum corner: a fossil thigh bone in a glass case (a bone may be shown, rule 04).
   R9 (x 13800) a study table in a city flat: white paper with pencil circles, a pencil, three steel bowls of ছোলা, মটর and মসুর ডাল,
       grains laid on the paper (নিজে করো); also a pencil for ৩খ.
   R10 (x 13900) a village kitchen corner: a clay চুলা with lumps of coal.
   The city-flat table of class 7 (M3, zones71) gets a glass of water and a salt shaker (lবণদানি).
   Atom colours (rule 07, every class): proton red, neutron blue, electron and orbit green; 3D uses the light shades. */
const Q8 = {
  VR: { X: 13000, W: 4.0, D: 3.2, H: 2.8, TY: 0.76, TZ: -0.75 },
  ST: { X: 13100, Y: 1.35, Z: -0.6 },
  BL: { X: 13200, W: 4.0, D: 3.2, H: 2.9, TY: 0.86, TZ: -0.9 },
  RU: { X: 13300, W: 4.4, D: 3.4, H: 2.8, TY: 0.9, TZ: -0.6, SRC: -0.55, R: 0.36, BAND: 0.13 },
  HO: { X: 13400, W: 3.6, D: 3.0, H: 2.8, TY: 0.9, TZ: -0.6 },
  AG: { X: 13500, W: 4.0, D: 3.2, H: 2.9, TY: 0.86, TZ: -0.9 },
  SB: { X: 13600, W: 3.6, D: 3.0, H: 2.8, TY: 0.78, TZ: -0.7 },
  MU: { X: 13700 },
  DT: { X: 13800, W: 3.6, D: 3.0, H: 2.8, TY: 0.75, TZ: -0.7 },
  CH: { X: 13900 }
};
/* the কলসি: a smaller copy (0.6) of the village kolshi profile; tipping angle in radians, + = lip towards +x */
const KOL = { S: 0.6, PTS: [[0, 0], [0.16, 0.02], [0.27, 0.12], [0.3, 0.26], [0.27, 0.4], [0.16, 0.5], [0.09, 0.54], [0.09, 0.6], [0.13, 0.63]], LIP_R: 0.078, LIP_Y: 0.378,
  X: -0.25, V0: 0.32, G: 9.8, GLASS_H: 0.11, GLASS_R: 0.04 };
/* 3D colours of the atom (light shades over a 3D picture, rule 07) */
const A3 = { p: '#FF6B5E', n: '#7FD1FF', e: '#7CE38B', ball: '#9aa3b5' };
/* packed nucleus: N points in a small ball, relaxed once by repulsion (deterministic) and cached; unit = one nucleon radius */
const _nucCache = {};
function nucPack(N) {
  if (_nucCache[N]) return _nucCache[N];
  const P = []; for (let i = 0; i < N; i++) { const y = N === 1 ? 0 : 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996; P.push([r * Math.cos(a) * 0.9 * Math.cbrt(N), y * 0.9 * Math.cbrt(N), r * Math.sin(a) * 0.9 * Math.cbrt(N)]); }
  for (let it = 0; it < 300; it++) {
    for (let i = 0; i < N; i++) { let f = [0, 0, 0];
      for (let j = 0; j < N; j++) if (i !== j) { const d = [P[i][0] - P[j][0], P[i][1] - P[j][1], P[i][2] - P[j][2]], l = Math.hypot(...d) || 1e-3; if (l < 2.0) { const k = (2.0 - l) * 0.5 / l; f = f.map((v, m) => v + d[m] * k); } }
      f = f.map((v, m) => v - P[i][m] * 0.04);
      P[i] = P[i].map((v, m) => v + f[m]); } }
  const c = [0, 1, 2].map(m => P.reduce((s, p) => s + p[m], 0) / N);
  return (_nucCache[N] = P.map(p => p.map((v, m) => v - c[m])));
}
/* which nucleons are protons: spread through the ball (every other one, from a fixed order) */
function nucKinds(np, nn) { const N = np + nn, k = []; let a = 0, b = 0; for (let i = 0; i < N; i++) { const wantP = (a + 1) / np <= (b + 1) / Math.max(nn, 1) || b >= nn; if (wantP && a < np) { k.push('p'); a++; } else { k.push('n'); b++; } } return k; }

let V81 = null;
const _b81 = buildV3, _f81 = frameV3;
buildV3 = function (k) {
  _b81(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const V = V81 = {};
  const lathe = (pts, m, seg = 48) => { const g = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); g.castShadow = true; g.receiveShadow = true; return g; };
  const tm = (t, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ map: t, roughness: 0.8 }, o));
  const plane = (w, h, m, parent, x, y, z, rx = 0, ry = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); p.receiveShadow = true; parent.add(p); return p; };
  const sph = (r, m, parent, x = 0, y = 0, z = 0, seg = 24) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg * 0.66 | 0)), m); s.position.set(x, y, z); s.castShadow = true; s.receiveShadow = true; parent.add(s); return s; };
  let sd = 81; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const noiseTex = (base, dots, n = 1500, sz = 256) => canvasTex(sz, sz, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = dots(rnd()); g.fillRect(rnd() * w, rnd() * h, 2, 2); } });
  function room(X, W, D, H, floorT, wallC, ceil = false) {
    const G = new THREE.Group(); G.position.x = X; scene.add(G);
    plane(W, D, floorT, G, 0, 0, 0, -Math.PI / 2);
    const wm = mat(wallC, { roughness: 0.95 });
    box(W, H, 0.1, wm, 0, H / 2, -D / 2 - 0.05, G); box(0.1, H, D, wm, -W / 2 - 0.05, H / 2, 0, G); box(0.1, H, D, wm, W / 2 + 0.05, H / 2, 0, G);
    if (ceil) box(W + 0.2, 0.1, D + 4, mat('#1c2029'), 0, H + 0.05, 1.0, G);
    return G;
  }
  const tiles = (c, line, rep = 0.5, W = 4, D = 3.2) => { const t = canvasTex(256, 256, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.lineWidth = 6; g.strokeRect(3, 3, 250, 250); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * 0.06})`; g.fillRect(rnd() * w, rnd() * h, 3, 3); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(W / rep, D / rep); return tm(t, { roughness: 0.55 }); };
  const wood = (c1 = '#8a5a34', c2 = '#6e4527') => { const t = canvasTex(256, 256, (g, w, h) => { g.fillStyle = c1; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { g.fillStyle = `rgba(60,30,10,${0.05 + 0.1 * Math.abs(Math.sin(y * 0.21) * Math.sin(y * 0.047))})`; g.fillRect(0, y, w, 2); } g.fillStyle = c2; g.globalAlpha = 0.15; for (let i = 0; i < 12; i++) g.fillRect(0, rnd() * h, w, 1); }); return tm(t, { roughness: 0.6 }); };
  function table(G, W, Dp, TY, z, m, legM) { box(W, 0.035, Dp, m, 0, TY - 0.0175, z, G); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => box(0.045, TY - 0.035, 0.045, legM || m, a * (W / 2 - 0.05), (TY - 0.035) / 2, z + b * (Dp / 2 - 0.05), G)); }
  function windowOn(G, x, y, w, h, z, picM) {
    plane(w, h, picM, G, x, y, z + 0.005);
    const fm = mat('#f4f1ea');
    [[w + 0.08, 0.06, 0, h / 2], [w + 0.08, 0.06, 0, -h / 2], [0.06, h, -w / 2, 0], [0.06, h, w / 2, 0], [0.04, h, 0, 0]].forEach(([a, b, dx, dy]) => box(a, b, 0.06, fm, x + dx, y + dy, z + 0.03, G));
  }
  const steel = mat('#c9ced4', { metalness: 0.85, roughness: 0.28 });
  const clay = mat('#a65a22', { roughness: 0.8 });

  /* ---------- R1 village room: কলসি and steel glass ---------- */
  {
    const R = Q8.VR;
    const floor = tm(noiseTex('#b39570', v => `rgba(${90 + v * 40},${60 + v * 30},30,${0.08 + v * 0.1})`, 2500), { roughness: 1 }); floor.map.wrapS = floor.map.wrapT = THREE.RepeatWrapping; floor.map.repeat.set(4, 3);
    const G = V.vr = room(R.X, R.W, R.D, R.H, floor, '#e9dfc6');
    /* window: the yard in the afternoon sun, a tin roof of the next house, sky; no trees */
    const yardT = canvasTex(400, 400, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8fc6ef'); gr.addColorStop(0.55, '#d8ecf8'); gr.addColorStop(0.56, '#c9a77a'); gr.addColorStop(1, '#b8915f'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#d8cdb5'; g.fillRect(40, 150, 220, 75); g.fillStyle = '#8d979f'; g.beginPath(); g.moveTo(20, 152); g.lineTo(280, 152); g.lineTo(250, 112); g.lineTo(50, 112); g.fill();
      g.strokeStyle = '#6f7880'; g.lineWidth = 2; for (let x = 50; x < 280; x += 9) { g.beginPath(); g.moveTo(x, 112); g.lineTo(x - 6, 152); g.stroke(); }
      g.fillStyle = '#6b4324'; g.fillRect(120, 175, 40, 50); });
    windowOn(G, 1.0, 1.55, 0.9, 0.9, -R.D / 2, new THREE.MeshBasicMaterial({ map: yardT }));
    table(G, 1.1, 0.6, R.TY, R.TZ, wood());
    /* the কলসি (pivot group at its base centre; tipping and rolling set in frameV3) */
    const kol = V.kol = new THREE.Group(); G.add(kol);
    V.kolPts = kolPts();
    const kt = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#a65a22'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1200; i++) { g.fillStyle = `rgba(${60 + rnd() * 80},${30 + rnd() * 30},10,${rnd() * 0.12})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
      g.strokeStyle = 'rgba(70,30,10,0.35)'; g.lineWidth = 3; [70, 78, 86].forEach(y => { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }); });
    const km = new THREE.Mesh(new THREE.LatheGeometry(V.kolPts.map(([x, y]) => new THREE.Vector2(x, y)), 64), tm(kt, { roughness: 0.8, side: THREE.DoubleSide })); km.castShadow = true; kol.add(km);
    const inner = new THREE.Mesh(new THREE.CircleGeometry(KOL.LIP_R - 0.012, 32), mat('#2a1a10')); inner.rotation.x = -Math.PI / 2; inner.position.y = KOL.LIP_Y - 0.012; kol.add(inner);
    /* the steel glass: a straight steel tumbler with a rolled rim; water inside rises as it fills */
    const gl = V.vglass = new THREE.Group(); G.add(gl);
    gl.add(lathe([[0.034, 0], [0.036, 0.002], [0.04, KOL.GLASS_H - 0.004], [0.0415, KOL.GLASS_H], [0.0385, KOL.GLASS_H], [0.0345, 0.004], [0, 0.004]], new THREE.MeshStandardMaterial({ color: '#e6e9ed', metalness: 0.5, roughness: 0.28, side: THREE.DoubleSide })));
    V.vwater = new THREE.Mesh(new THREE.CircleGeometry(0.037, 32), new THREE.MeshStandardMaterial({ color: '#9fc6dc', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.9 })); V.vwater.rotation.x = -Math.PI / 2; gl.add(V.vwater);
    /* the stream (a tube rebuilt each frame along its parabola) */
    V.streamM = new THREE.MeshStandardMaterial({ color: '#cfe6f2', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.8 });
    V.stream = new THREE.Mesh(new THREE.BufferGeometry(), V.streamM); G.add(V.stream);
  }

  /* ---------- the city flat of class 7 (M3): a glass of water and a salt shaker ---------- */
  {
    const F = V.flatX = new THREE.Group(); F.position.set(M3.X, 0, 0); scene.add(F);
    const glassM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.32, side: THREE.DoubleSide });
    const cg = new THREE.Group(); cg.position.set(-0.22, M3.TY, M3.TZ + 0.08); F.add(cg);
    cg.add(lathe([[0.03, 0], [0.032, 0.003], [0.037, 0.11], [0.0345, 0.11], [0.03, 0.006], [0, 0.006]], glassM));
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.0295, 0.075, 32), new THREE.MeshStandardMaterial({ color: '#cfe8f5', roughness: 0.05, transparent: true, opacity: 0.55 })); w.position.y = 0.006 + 0.0375; cg.add(w);
    V.cityGlass = cg;
    /* salt shaker: glass body with a steel cap with holes, white salt inside */
    const sh = V.salt = new THREE.Group(); sh.position.set(0.3, M3.TY, M3.TZ + 0.06); F.add(sh);
    sh.add(lathe([[0.022, 0], [0.024, 0.004], [0.024, 0.07], [0.02, 0.078], [0, 0.078]], glassM));
    const saltT = noiseTex('#f4f4f1', v => `rgba(180,180,175,${v * 0.4})`, 900, 128);
    const sm = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.045, 28), tm(saltT, { roughness: 0.9 })); sm.position.y = 0.026; sh.add(sm);
    const capT = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#c9ced4'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a3f46'; [[64, 64], [40, 50], [88, 50], [50, 86], [78, 86], [64, 30], [64, 100]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }); });
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.0225, 0.022, 28), [new THREE.MeshStandardMaterial({ color: '#c9ced4', metalness: 0.85, roughness: 0.3 }), new THREE.MeshStandardMaterial({ map: capT, metalness: 0.6, roughness: 0.35 }), steel]); cap.position.y = 0.089; sh.add(cap);
    F.visible = false;
  }

  /* ---------- R2 studio: the 3D atom model ---------- */
  {
    const R = Q8.ST, G = V.st = new THREE.Group(); G.position.x = R.X; scene.add(G);
    /* a curved cream backdrop (cyclorama) and floor */
    const cyc = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 5, 48, 1, true, Math.PI * 0.5, Math.PI), new THREE.MeshStandardMaterial({ color: '#efe8da', roughness: 1, side: THREE.BackSide })); cyc.position.set(0, 2.5, 1.2); G.add(cyc);
    plane(9, 8, mat('#e6dccb', { roughness: 1 }), G, 0, 0, 0, -Math.PI / 2);
    V.stLight = new THREE.PointLight('#fff3e0', 0.7, 8); V.stLight.position.set(1.2, 2.6, 1.6); G.add(V.stLight);
    const at = V.atom = new THREE.Group(); at.position.set(0, R.Y, R.Z); G.add(at);
    const pm = new THREE.MeshStandardMaterial({ color: A3.p, roughness: 0.35, emissive: A3.p, emissiveIntensity: 0.15 });
    const nm = new THREE.MeshStandardMaterial({ color: A3.n, roughness: 0.35, emissive: A3.n, emissiveIntensity: 0.12 });
    const em = new THREE.MeshStandardMaterial({ color: A3.e, roughness: 0.3, emissive: A3.e, emissiveIntensity: 0.35 });
    V.nucG = new THREE.Group(); at.add(V.nucG);
    V.nucBalls = []; for (let i = 0; i < 20; i++) V.nucBalls.push(sph(0.034, pm, V.nucG, 0, 0, 0, 24));
    V.pm3 = pm; V.nm3 = nm;
    /* orbits: thin green rings; electrons */
    V.orbits = [0.32, 0.55].map(r => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0045, 8, 120), new THREE.MeshStandardMaterial({ color: A3.e, emissive: A3.e, emissiveIntensity: 0.25, transparent: true, opacity: 0.85 })); t.rotation.x = Math.PI / 2; at.add(t); return t; });
    V.elec = []; for (let i = 0; i < 10; i++) V.elec.push(sph(0.028, em, at, 0, 0, 0, 20));
    /* Dalton's solid ball: two grey hemispheres that part */
    const bm = new THREE.MeshStandardMaterial({ color: A3.ball, roughness: 0.45, metalness: 0.15, side: THREE.DoubleSide });
    V.half = [0, 1].map(s => { const h = new THREE.Mesh(new THREE.SphereGeometry(0.6, 48, 24, 0, Math.PI * 2, s ? Math.PI / 2 : 0, Math.PI / 2), bm); h.castShadow = true; at.add(h); return h; });
    V.ballM = bm;
  }

  /* ---------- R3 school lab bench with an equal-arm balance ---------- */
  {
    const R = Q8.BL, G = V.bl = room(R.X, R.W, R.D, R.H, tiles('#cfc6b4', '#a99f8a', 0.5, R.W, R.D), '#dfe9ea');
    const winT = canvasTex(400, 400, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fd0f2'); gr.addColorStop(1, '#e6f3fb'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#d6c7a8'; g.fillRect(0, 260, w, 140); g.fillStyle = '#c4b597'; for (let x = 0; x < w; x += 70) g.fillRect(x, 230, 50, 30); });
    windowOn(G, -1.1, 1.65, 1.0, 1.0, -R.D / 2, new THREE.MeshBasicMaterial({ map: winT }));
    /* the bench: a dark top on a white cabinet */
    box(2.2, 0.04, 0.75, mat('#2f3a40', { roughness: 0.4 }), 0, R.TY - 0.02, R.TZ, G); box(2.15, R.TY - 0.04, 0.7, mat('#eef0ee'), 0, (R.TY - 0.04) / 2, R.TZ, G);
    /* the balance: base, column, beam on a knife edge, a long pointer down in front of a scale, two pans on three strings */
    const B = V.bal = new THREE.Group(); B.position.set(0, R.TY, R.TZ + 0.05); G.add(B);
    const blk = mat('#2b2b30', { roughness: 0.5 }), brass = mat('#c9a04a', { metalness: 0.75, roughness: 0.3 });
    box(0.5, 0.03, 0.16, blk, 0, 0.015, 0, B); cyl(0.012, 0.016, 0.36, brass, 0, 0.21, 0, B, 20);
    V.balBeam = new THREE.Group(); V.balBeam.position.set(0, 0.4, 0); B.add(V.balBeam);
    box(0.46, 0.012, 0.012, brass, 0, 0, 0, V.balBeam); cyl(0.012, 0.012, 0.03, brass, 0, 0, 0, V.balBeam, 16).rotation.x = Math.PI / 2;
    box(0.006, 0.28, 0.004, mat('#b02e26'), 0, -0.14, 0.012, V.balBeam);   /* the pointer */
    const scT = canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#fdfbf3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1a1a2e'; g.lineWidth = 3; for (let i = -5; i <= 5; i++) { const x = w / 2 + i * 22; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, i === 0 ? 46 : 24); g.stroke(); } });
    plane(0.12, 0.03, tm(scT), B, 0, 0.12, 0.016);
    const pan = () => { const p = new THREE.Group(); B.add(p);
      const d = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.012, 40), brass); d.castShadow = true; d.receiveShadow = true; p.add(d);
      const strs = [0, 1, 2].map(i => { const s = cyl(0.0008, 0.0008, 1, mat('#444'), 0, 0, 0, p, 4); s.userData.a = i * 2 * Math.PI / 3 + 0.5; return s; }); p.userData.strs = strs; return p; };
    V.panL = pan(); V.panR = pan();
    /* model balls on the pans (positions set in frameV3): red protons, blue neutrons, green electron */
    V.panBalls = { L: [], R: [] };
    const pm = new THREE.MeshStandardMaterial({ color: A3.p, roughness: 0.35, emissive: A3.p, emissiveIntensity: 0.12 });
    const nm = new THREE.MeshStandardMaterial({ color: A3.n, roughness: 0.35, emissive: A3.n, emissiveIntensity: 0.1 });
    const em = new THREE.MeshStandardMaterial({ color: A3.e, roughness: 0.35, emissive: A3.e, emissiveIntensity: 0.3 });
    V.balMats = { p: pm, n: nm, e: em };
    ['L', 'R'].forEach(s => { for (let i = 0; i < 3; i++) V.panBalls[s].push(sph(0.026, pm, s === 'L' ? V.panL : V.panR, 0, 0, 0, 24)); });
  }

  /* ---------- R4 the gold-foil experiment, in a dim lab ---------- */
  {
    const R = Q8.RU, G = V.ru = room(R.X, R.W, R.D, R.H, tiles('#3a3f49', '#2c3038', 0.5, R.W, R.D), '#3b4250', true);
    box(1.8, 0.04, 0.9, mat('#262a31', { roughness: 0.6 }), 0, R.TY - 0.02, R.TZ, G); box(1.75, R.TY - 0.04, 0.85, mat('#4a505b'), 0, (R.TY - 0.04) / 2, R.TZ, G);
    V.ruLamp = new THREE.PointLight('#ffe3b0', 0.55, 4); V.ruLamp.position.set(0.6, 2.2, R.TZ + 0.8); G.add(V.ruLamp);
    const Y0 = R.TY + 0.12;
    /* the source: a lead block with a narrow slot, on a short stand; a yellow trefoil label on top */
    const lead = mat('#5d636b', { roughness: 0.55, metalness: 0.4 });
    box(0.14, 0.11, 0.12, lead, R.SRC - 0.07, R.TY + 0.065, R.TZ, G); box(0.004, 0.014, 0.014, mat('#0c0d10'), R.SRC + 0.0005, Y0, R.TZ, G, false);
    const trT = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#f2c230'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a2e'; g.beginPath(); g.arc(64, 64, 10, 0, 7); g.fill(); for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(64, 64); g.arc(64, 64, 46, i * 2.094 - 1.57 - 0.52, i * 2.094 - 1.57 + 0.52); g.fill(); } g.fillStyle = '#f2c230'; g.beginPath(); g.arc(64, 64, 16, 0, 7); g.fill(); g.fillStyle = '#1a1a2e'; g.beginPath(); g.arc(64, 64, 9, 0, 7); g.fill(); });
    plane(0.07, 0.07, tm(trT), G, R.SRC - 0.07, R.TY + 0.1205, R.TZ, -Math.PI / 2);
    /* the gold foil: a thin gold square in a dark frame on a rod, facing the source */
    const fr = mat('#22252b', { roughness: 0.5 });
    cyl(0.005, 0.005, 0.1, fr, 0, R.TY + 0.05, R.TZ, G, 12);
    box(0.006, 0.07, 0.006, fr, 0, Y0, R.TZ - 0.032, G); box(0.006, 0.07, 0.006, fr, 0, Y0, R.TZ + 0.032, G); box(0.006, 0.006, 0.07, fr, 0, Y0 + 0.032, R.TZ, G); box(0.006, 0.006, 0.07, fr, 0, Y0 - 0.032, R.TZ, G);
    const foil = new THREE.Mesh(new THREE.PlaneGeometry(0.058, 0.058), new THREE.MeshStandardMaterial({ color: '#e7b93e', metalness: 0.9, roughness: 0.25, side: THREE.DoubleSide, emissive: '#5a4210', emissiveIntensity: 0.3 })); foil.rotation.y = Math.PI / 2; foil.position.set(0, Y0, R.TZ); G.add(foil);
    /* the round screen: a band round the foil, open where the beam comes in (0.5 rad = 18 cm at R 0.36, so the way in reads clearly); inside face coated (pale green-grey) */
    const gap = 0.5, band = new THREE.Mesh(new THREE.CylinderGeometry(R.R, R.R, R.BAND, 96, 1, true, Math.PI / 2 + gap / 2 - Math.PI, 2 * Math.PI - gap), new THREE.MeshStandardMaterial({ color: '#c9d6cf', roughness: 0.9, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }));
    band.position.set(0, Y0, R.TZ); G.add(band); V.ruBand = band;
    /* the band's opening faces −x: three.js puts θ = 0 of a cylinder at +z, turning towards +x; the start above puts the gap at −x */
    for (let i = 0; i < 3; i++) { const a = Math.PI * 0.5 + i * 2.1; cyl(0.004, 0.004, Y0 - R.TY - R.BAND / 2, fr, R.R * Math.cos(a), (R.TY + Y0 - R.BAND / 2) / 2, R.TZ + R.R * Math.sin(a), G, 8); }
    /* light dots on the screen: a pool of small glowing discs, placed in frameV3 */
    V.ruDots = []; const dm = new THREE.MeshBasicMaterial({ color: '#eaffd0', transparent: true, opacity: 1 });
    for (let i = 0; i < 90; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.009, 12, 8), dm.clone()); d.visible = false; G.add(d); V.ruDots.push(d); }
    V.ruY0 = Y0;
  }

  /* ---------- R5 hospital: a trolley with a steel tray of instruments ---------- */
  {
    const R = Q8.HO, G = V.ho = room(R.X, R.W, R.D, R.H, tiles('#e9eef0', '#c6d0d4', 0.4, R.W, R.D), '#d7ecea');
    box(0.8, 0.03, 0.5, steel, 0, R.TY - 0.015, R.TZ, G); box(0.8, 0.02, 0.5, steel, 0, 0.3, R.TZ, G);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => cyl(0.012, 0.012, R.TY - 0.03, steel, a * 0.37, (R.TY - 0.03) / 2, R.TZ + b * 0.22, G, 12));
    /* the tray: 40 x 28 cm, 2.5 cm deep */
    const T = new THREE.Group(); T.position.set(0, R.TY, R.TZ); G.add(T);
    box(0.4, 0.002, 0.28, steel, 0, 0.001, 0, T); box(0.4, 0.025, 0.004, steel, 0, 0.0125, 0.14, T); box(0.4, 0.025, 0.004, steel, 0, 0.0125, -0.14, T); box(0.004, 0.025, 0.28, steel, 0.2, 0.0125, 0, T); box(0.004, 0.025, 0.28, steel, -0.2, 0.0125, 0, T);
    const bright = mat('#dfe3e8', { metalness: 0.95, roughness: 0.15 });
    /* scissors: two blades crossing at a screw, two ring handles */
    const sc = new THREE.Group(); sc.position.set(-0.12, 0.006, 0.02); sc.rotation.y = 0.4; T.add(sc);
    [0.12, -0.12].forEach(a => { const b = new THREE.Group(); b.rotation.y = a; sc.add(b); box(0.09, 0.003, 0.009, bright, 0.045, 0, 0, b); box(0.05, 0.004, 0.006, bright, -0.025, 0, 0, b);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0028, 8, 24), bright); ring.rotation.x = Math.PI / 2; ring.position.set(-0.062, 0, 0); b.add(ring); });
    /* forceps: two long strips joined at one end */
    const fc = new THREE.Group(); fc.position.set(0.02, 0.005, -0.07); fc.rotation.y = -0.15; T.add(fc);
    [0.035, -0.035].forEach(a => { const s = box(0.13, 0.003, 0.006, bright, 0.065, 0, 0, fc); s.rotation.y = a; s.position.z = -a * 0.065; });
    /* scalpel: flat handle and a small blade */
    const sp = new THREE.Group(); sp.position.set(0.08, 0.005, 0.07); sp.rotation.y = 0.1; T.add(sp);
    box(0.1, 0.004, 0.01, bright, 0, 0, 0, sp); const bl = new THREE.Mesh(new THREE.ShapeGeometry((() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0.03, 0.003); s.quadraticCurveTo(0.04, -0.004, 0.03, -0.007); s.lineTo(0, -0.004); s.lineTo(0, 0); return s; })()), bright); bl.rotation.x = -Math.PI / 2; bl.position.set(0.05, 0.003, 0.002); sp.add(bl);
    /* syringe on the tray */
    const sy = new THREE.Group(); sy.position.set(0.12, 0.012, -0.03); sy.rotation.z = Math.PI / 2; sy.rotation.y = 0.3; T.add(sy);
    sy.add(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.08, 20), new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.45, roughness: 0.1 })));
    cyl(0.0006, 0.0006, 0.035, bright, 0, -0.058, 0, sy, 6); cyl(0.002, 0.002, 0.07, mat('#eeeeee'), 0, 0.055, 0, sy, 8); cyl(0.012, 0.012, 0.003, mat('#eeeeee'), 0, 0.09, 0, sy, 16);
    V.hoTray = T;
  }

  /* ---------- R6 চিত্র ৬.৩: pot, stem base, one leaf, syringe, probe and meter ---------- */
  {
    const R = Q8.AG, G = V.ag = room(R.X, R.W, R.D, R.H, tiles('#d4cdbd', '#aaa290', 0.5, R.W, R.D), '#e6efe3');
    box(2.2, 0.04, 0.75, mat('#2f3a40', { roughness: 0.4 }), 0, R.TY - 0.02, R.TZ, G); box(2.15, R.TY - 0.04, 0.7, mat('#eef0ee'), 0, (R.TY - 0.04) / 2, R.TZ, G);
    const P = new THREE.Group(); P.position.set(-0.2, R.TY, R.TZ); G.add(P); V.agP = P;
    /* clay pot 18 cm across, 15 cm high, a rolled rim; soil inside */
    const potT = noiseTex('#b5643a', v => `rgba(${90 + v * 60},40,20,${v * 0.15})`, 900, 128);
    P.add(lathe([[0, 0], [0.065, 0], [0.068, 0.004], [0.088, 0.135], [0.096, 0.137], [0.097, 0.15], [0.085, 0.15], [0.08, 0.14], [0.062, 0.008], [0, 0.008]], tm(potT, { side: THREE.DoubleSide })));
    const soilT = noiseTex('#4a3322', v => `rgba(${100 + v * 60},${70 + v * 40},40,${v * 0.35})`, 2000, 128);
    const soil = new THREE.Mesh(new THREE.CircleGeometry(0.083, 40), tm(soilT, { roughness: 1 })); soil.rotation.x = -Math.PI / 2; soil.position.y = 0.132; P.add(soil);
    /* the stem: 7 mm at the soil, tapering; it runs up out of the picture (only this part of the plant is drawn) */
    const stemM = mat('#5d8c3a', { roughness: 0.7 });
    const stem = cyl(0.0035, 0.0045, 0.6, stemM, 0, 0.132 + 0.3, 0, P, 12); V.stemTop = 0.132 + 0.6;
    /* one leaf on a short stalk at 0.30 m, towards the camera and to the right */
    const LY = 0.30, petiole = cyl(0.0018, 0.0022, 0.05, stemM, 0.02, LY + 0.012, 0.004, P, 8); petiole.rotation.z = -1.0;
    const lsh = new THREE.Shape(); lsh.moveTo(0, 0); lsh.bezierCurveTo(0.03, 0.035, 0.09, 0.04, 0.13, 0); lsh.bezierCurveTo(0.09, -0.04, 0.03, -0.035, 0, 0);
    const leafT = canvasTex(256, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6fae45'); gr.addColorStop(1, '#4f8a2e'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#c9e3a6'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); g.lineWidth = 1.5; for (let i = 1; i < 8; i++) { const x = i * w / 8; g.beginPath(); g.moveTo(x - 10, h / 2); g.lineTo(x + 18, h / 2 - 36); g.moveTo(x - 10, h / 2); g.lineTo(x + 18, h / 2 + 36); g.stroke(); } });
    const lg = new THREE.ShapeGeometry(lsh, 24); lg.computeBoundingBox(); { const uv = lg.attributes.uv, pos = lg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 0.13, (pos.getY(i) + 0.04) / 0.08); }
    const leaf = new THREE.Mesh(lg, new THREE.MeshStandardMaterial({ map: leafT, roughness: 0.6, side: THREE.DoubleSide })); leaf.position.set(0.04, LY + 0.03, 0.006); leaf.rotation.set(-0.5, -0.25, 0.25); leaf.castShadow = true; P.add(leaf);
    V.leaf = leaf; V.leafY = LY;
    /* the syringe: in the soil at a slant, its plunger pressed by itself (o.v81.ag.press 0..1) */
    const sy = V.agSy = new THREE.Group(); sy.position.set(-0.035, 0.125, 0.03); sy.rotation.set(0.25, 0, 0.55); P.add(sy);
    sy.add(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.09, 20), new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.4, roughness: 0.1 })));
    V.agLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.0082, 0.0082, 1, 20), new THREE.MeshStandardMaterial({ color: '#f4d35e', emissive: '#c99a10', emissiveIntensity: 0.4, transparent: true, opacity: 0.85 })); sy.add(V.agLiq);
    cyl(0.0007, 0.0007, 0.04, steel, 0, -0.065, 0, sy, 6);
    V.agPl = new THREE.Group(); sy.add(V.agPl); cyl(0.0085, 0.0085, 0.006, mat('#333'), 0, 0, 0, V.agPl, 16); cyl(0.0025, 0.0025, 0.09, mat('#f2f2f2'), 0, 0.045, 0, V.agPl, 8); cyl(0.013, 0.013, 0.004, mat('#f2f2f2'), 0, 0.09, 0, V.agPl, 20);
    /* the probe on a stand, pointed at the leaf; a cable to the dial meter */
    const st = new THREE.Group(); st.position.set(0.22, R.TY, R.TZ + 0.06); G.add(st);
    box(0.1, 0.012, 0.08, mat('#333'), 0, 0.006, 0, st); cyl(0.004, 0.004, 0.42, steel, 0, 0.21, 0, st, 10);
    const pr = new THREE.Group(); pr.position.set(-0.05, 0.33, 0); pr.rotation.z = -1.35; st.add(pr);
    cyl(0.013, 0.013, 0.12, mat('#3c4148', { roughness: 0.4 }), 0, 0, 0, pr, 20); cyl(0.0145, 0.013, 0.02, steel, 0, 0.07, 0, pr, 20);
    box(0.06, 0.006, 0.006, steel, 0.03, -0.0, 0, pr);
    const meter = new THREE.Group(); meter.position.set(0.48, R.TY, R.TZ - 0.02); meter.rotation.y = -0.35; G.add(meter);
    box(0.18, 0.13, 0.08, mat('#f0c93a', { roughness: 0.45 }), 0, 0.065, 0, meter);
    const dialT = canvasTex(512, 320, (g, w, h) => { g.fillStyle = '#fbfaf4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1a1a2e'; g.fillStyle = '#1a1a2e'; g.lineWidth = 5;
      g.beginPath(); g.arc(256, 280, 200, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); g.font = '700 40px "Hind Siliguri"'; g.textAlign = 'center';
      for (let i = 0; i <= 10; i++) { const a = Math.PI * 1.15 + i * Math.PI * 0.07, c = Math.cos(a), s = Math.sin(a); g.lineWidth = i % 5 ? 3 : 6; g.beginPath(); g.moveTo(256 + 200 * c, 280 + 200 * s); g.lineTo(256 + (i % 5 ? 175 : 160) * c, 280 + (i % 5 ? 175 : 160) * s); g.stroke(); if (i % 5 === 0) g.fillText(BN(i * 10), 256 + 128 * c, 292 + 128 * s); }
      g.fillStyle = '#e63946'; g.fillRect(380, 30, 0, 0); });
    plane(0.15, 0.094, tm(dialT, { roughness: 0.5 }), meter, 0, 0.072, 0.0405);
    V.needle = new THREE.Group(); V.needle.position.set(0, 0.072 - 0.094 / 2 + 0.094 * (40 / 320), 0.043); meter.add(V.needle);
    box(0.0025, 0.068, 0.002, mat('#c0392b'), 0, 0.034, 0, V.needle);
    const cab = new THREE.CatmullRomCurve3([[0.22 - 0.05 + 0.06 * Math.cos(1.35) * 0, R.TY + 0.33, R.TZ + 0.06], [0.3, R.TY + 0.25, R.TZ + 0.1], [0.36, R.TY + 0.01, R.TZ + 0.06], [0.42, R.TY + 0.01, R.TZ + 0.0], [0.46, R.TY + 0.05, R.TZ - 0.04]].map(p => new THREE.Vector3(p[0], p[1], p[2])));
    G.add(new THREE.Mesh(new THREE.TubeGeometry(cab, 40, 0.0028, 6), mat('#1d1f24')));
    /* ³²P: yellow glowing dots, placed in frameV3 along the syringe, the soil, the stem and the leaf */
    V.pDots = []; const pd = new THREE.MeshStandardMaterial({ color: '#ffd84a', emissive: '#ffb703', emissiveIntensity: 0.9 });
    for (let i = 0; i < 16; i++) { const d = sph(0.004, pd, P, 0, 0, 0, 10); d.castShadow = false; d.visible = false; V.pDots.push(d); }
  }

  /* ---------- R7 a clear box of strawberries ---------- */
  {
    const R = Q8.SB, G = V.sb = room(R.X, R.W, R.D, R.H, tiles('#d9cfc0', '#b3a893', 0.5, R.W, R.D), '#f1e6d2');
    table(G, 1.0, 0.6, R.TY, R.TZ, wood('#b98b5a', '#8a623a'));
    const box2 = new THREE.Group(); box2.position.set(0, R.TY, R.TZ); G.add(box2);
    const clear = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide });
    box(0.18, 0.002, 0.12, clear, 0, 0.001, 0, box2, false); [[0.18, 0.07, 0.002, 0, 0.035, 0.06], [0.18, 0.07, 0.002, 0, 0.035, -0.06], [0.002, 0.07, 0.12, 0.09, 0.035, 0], [0.002, 0.07, 0.12, -0.09, 0.035, 0]].forEach(([a, b, c, x, y, z]) => box(a, b, c, clear, x, y, z, box2, false));
    const sT = canvasTex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#d7192a'); gr.addColorStop(1, '#a50f1c'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let y = 10; y < h; y += 22) for (let x = (y / 22 % 2) * 11; x < w; x += 22) { g.fillStyle = '#f1d36a'; g.beginPath(); g.ellipse(x, y, 2.5, 4, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(80,0,10,0.35)'; g.beginPath(); g.arc(x, y + 4, 4, 0, 7); g.fill(); } });
    const berry = () => { const b = new THREE.Group(); const body = lathe([[0, 0], [0.006, 0.003], [0.014, 0.014], [0.018, 0.027], [0.017, 0.036], [0.01, 0.041], [0, 0.042]], tm(sT, { roughness: 0.35 }), 28); b.add(body);
      const cal = new THREE.Group(); cal.position.y = 0.041; b.add(cal); for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(0.004, 0.018, 4), mat('#3f8a2a')); s.rotation.set(0, i, 1.4); s.position.set(0.008 * Math.cos(i), 0, 0.008 * Math.sin(i)); s.rotation.order = 'YXZ'; s.rotation.y = -i; cal.add(s); }
      cyl(0.0015, 0.0015, 0.012, mat('#4f7a2a'), 0, 0.006, 0, cal, 6); return b; };
    V.berries = [];
    [[-0.055, -0.03, 0.4], [-0.012, -0.032, -0.3], [0.032, -0.028, 0.2], [0.068, -0.025, -0.5], [-0.06, 0.022, -0.6], [-0.018, 0.025, 0.7], [0.026, 0.026, -0.1], [0.065, 0.028, 0.9]].forEach(([x, z, r]) => { const b = berry(); b.position.set(x, 0.022, z); b.rotation.set(1.35, r, 0); b.rotation.order = 'YXZ'; box2.add(b); V.berries.push(b); });
  }

  /* ---------- R8 museum: a fossil thigh bone in a glass case ---------- */
  {
    const R = Q8.MU, G = V.mu = new THREE.Group(); G.position.x = R.X; scene.add(G);
    plane(8, 6, mat('#5b5f66', { roughness: 0.9 }), G, 0, 0, 0, -Math.PI / 2);
    box(8, 3.2, 0.1, mat('#2f3b4a', { roughness: 1 }), 0, 1.6, -1.6, G);
    V.muLamp = new THREE.SpotLight('#fff1d6', 1.2, 6, 0.5, 0.5); V.muLamp.position.set(0, 2.6, 0.4); V.muLamp.target.position.set(0, 1.0, -0.8); G.add(V.muLamp); G.add(V.muLamp.target);
    box(0.9, 0.9, 0.5, mat('#e9e3d6', { roughness: 0.7 }), 0, 0.45, -0.8, G);
    const glassM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, roughness: 0.03, side: THREE.DoubleSide });
    [[0.86, 0.36, 0.004, 0, 1.08, -0.56], [0.86, 0.36, 0.004, 0, 1.08, -1.04], [0.004, 0.36, 0.48, 0.43, 1.08, -0.8], [0.004, 0.36, 0.48, -0.43, 1.08, -0.8], [0.86, 0.004, 0.48, 0, 1.26, -0.8]].forEach(([a, b, c, x, y, z]) => box(a, b, c, glassM, x, y, z, G, false));
    /* the bone: a shaft with a round head and a knobbed lower end, stone-brown with darker patches */
    const boneT = noiseTex('#a88a62', v => `rgba(${70 + v * 50},${50 + v * 30},25,${v * 0.25})`, 3000, 256);
    const bone = new THREE.Group(); bone.position.set(0, 0.95, -0.8); bone.rotation.set(0, 0.25, Math.PI / 2); G.add(bone);
    bone.add(lathe([[0.0, -0.19], [0.02, -0.188], [0.034, -0.175], [0.036, -0.15], [0.022, -0.12], [0.018, -0.05], [0.017, 0.05], [0.02, 0.12], [0.026, 0.15], [0.02, 0.17], [0, 0.175]], tm(boneT, { roughness: 0.9 }), 32));
    sph(0.032, tm(boneT, { roughness: 0.9 }), bone, 0.025, 0.19, 0, 24); sph(0.022, tm(boneT), bone, -0.018, -0.185, 0.012, 16); sph(0.022, tm(boneT), bone, 0.018, -0.185, -0.012, 16);
    const plT = canvasTex(512, 160, (g, w, h) => { g.fillStyle = '#fdfbf3'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a2e'; g.font = '700 64px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('ফসিল: উরুর হাড়', w / 2, 100); });
    plane(0.32, 0.1, tm(plT), G, 0, 0.855, -0.548);
  }

  /* ---------- R9 study table in a city flat: paper, pencil, three bowls of ডাল ---------- */
  {
    const R = Q8.DT, G = V.dt = room(R.X, R.W, R.D, R.H, tiles('#e2e0da', '#bdbab1', 0.6, R.W, R.D), '#cfe0ee');
    table(G, 1.2, 0.65, R.TY, R.TZ, wood('#c49a6c', '#9a7148'));
    /* the paper (A4 lying landscape): its picture is set in frameV3 (3 circles for hydrogen, or 3 for carbon) */
    const paperT = n => canvasTex(1188, 840, (g, w, h) => { g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4a4a52'; g.lineWidth = 4; g.setLineDash([]);
      const R0 = n === 'H' ? 160 : 180; [-1, 0, 1].forEach(k => { g.beginPath(); g.arc(w / 2 + k * 380, h / 2 + 30, R0, 0, 7); g.stroke(); }); });
    V.paperT = { H: paperT('H'), C: paperT('C'), none: canvasTex(64, 64, (g, w, h) => { g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, w, h); }) };
    V.paperM = new THREE.MeshStandardMaterial({ map: V.paperT.H, roughness: 0.9 });
    plane(0.297, 0.21, V.paperM, G, 0, R.TY + 0.0008, R.TZ + 0.04, -Math.PI / 2);
    /* a pencil: yellow six-sided body, sharpened tip */
    const pen = V.pencil = new THREE.Group(); pen.position.set(0.2, R.TY + 0.0042, R.TZ + 0.1); pen.rotation.y = 0.5; G.add(pen);
    const pb = cyl(0.0038, 0.0038, 0.16, mat('#f2b705', { roughness: 0.5 }), 0, 0, 0, pen, 6); pb.rotation.z = Math.PI / 2;
    /* sharpened end, pointing along +x (rotation.z = -90° turns the cone's +y apex to +x): a bare-wood cone that narrows from the
       body's 3.8 mm to the lead's 1.1 mm over 18 mm, then the graphite lead tapering to a point over 5 mm */
    const pc = new THREE.Mesh(new THREE.CylinderGeometry(0.0011, 0.0038, 0.018, 18), mat('#e3c08a', { roughness: 0.85 })); pc.rotation.z = -Math.PI / 2; pc.position.x = 0.08 + 0.009; pen.add(pc);
    const pt = new THREE.Mesh(new THREE.ConeGeometry(0.0011, 0.005, 12), mat('#3a3d42', { roughness: 0.35, metalness: 0.5 })); pt.rotation.z = -Math.PI / 2; pt.position.x = 0.098 + 0.0025; pen.add(pt);
    cyl(0.004, 0.004, 0.01, mat('#d24a4a'), -0.085, 0, 0, pen, 12).rotation.z = Math.PI / 2;
    /* the grains: ছোলা (chickpea, 9 mm, beige, with a small beak), মটর (pea, 7 mm, green), মসুর (lentil, 4 x 2 mm, orange) */
    const chM = mat('#d9b77c', { roughness: 0.7 }), moM = mat('#8bb54a', { roughness: 0.45 }), maM = mat('#e2743a', { roughness: 0.5 });
    V.grainM = { ch: chM, mo: moM, ma: maM };
    const chick = () => { const g = new THREE.Group(); const b = sph(0.0045, chM, g, 0, 0.0042, 0, 18); b.scale.set(1, 0.9, 1.05); const bk = new THREE.Mesh(new THREE.ConeGeometry(0.0018, 0.004, 10), chM); bk.position.set(0.004, 0.0055, 0); bk.rotation.z = -1.2; g.add(bk); return g; };
    const pea = () => { const g = new THREE.Group(); sph(0.0035, moM, g, 0, 0.0034, 0, 18); return g; };
    const lent = () => { const g = new THREE.Group(); const b = sph(0.0022, maM, g, 0, 0.0009, 0, 16); b.scale.set(1, 0.42, 1); return g; };
    V.grains = { ch: [], mo: [], ma: [] };
    for (let i = 0; i < 18; i++) { const c = chick(); c.visible = false; G.add(c); V.grains.ch.push(c); }
    for (let i = 0; i < 21; i++) { const c = pea(); c.visible = false; G.add(c); V.grains.mo.push(c); }
    for (let i = 0; i < 18; i++) { const c = lent(); c.visible = false; G.add(c); V.grains.ma.push(c); }
    /* three steel bowls of grains at the back of the table */
    [['ch', -0.36], ['mo', -0.22], ['ma', -0.08]].forEach(([kk, x]) => { const bw = new THREE.Group(); bw.position.set(x, R.TY, R.TZ - 0.19); G.add(bw);
      bw.add(lathe([[0, 0], [0.025, 0], [0.045, 0.02], [0.05, 0.032], [0.047, 0.032], [0.042, 0.021], [0.023, 0.003], [0, 0.003]], new THREE.MeshStandardMaterial({ color: '#e6e9ed', metalness: 0.5, roughness: 0.28, side: THREE.DoubleSide })));
      const mk = { ch: chick, mo: pea, ma: lent }[kk]; for (let i = 0; i < 22; i++) { const r = 0.034 * Math.sqrt(rnd()), a = rnd() * 7; const gr = mk(); gr.position.set(r * Math.cos(a), 0.012 + 0.008 * (1 - r / 0.034) + rnd() * 0.004, r * Math.sin(a)); gr.rotation.y = rnd() * 7; bw.add(gr); } });
  }

  /* ---------- R10 village kitchen corner: a clay চুলা with coal ---------- */
  {
    const R = Q8.CH, G = V.ch = new THREE.Group(); G.position.x = R.X; scene.add(G);
    const earth = tm(noiseTex('#a6855c', v => `rgba(${80 + v * 40},${55 + v * 30},25,${0.1 + v * 0.1})`, 2500), { roughness: 1 }); earth.map.wrapS = earth.map.wrapT = THREE.RepeatWrapping; earth.map.repeat.set(4, 4);
    plane(6, 5, earth, G, 0, 0, 0, -Math.PI / 2);
    box(6, 2.4, 0.12, mat('#d9c9a5', { roughness: 1 }), 0, 1.2, -1.3, G); box(0.12, 2.4, 3, mat('#d9c9a5', { roughness: 1 }), -1.6, 1.2, 0.2, G);
    /* the চুলা: a clay ring 0.42 m across, 0.22 m high, a mouth cut in front (a dark patch), soot on the rim */
    const cT = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#9c6b45'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(40,25,15,${rnd() * 0.15})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } const gr = g.createLinearGradient(0, 0, 0, 40); gr.addColorStop(0, 'rgba(20,15,10,0.7)'); gr.addColorStop(1, 'rgba(20,15,10,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, 40); });
    const ch = lathe([[0.2, 0], [0.21, 0.17], [0.19, 0.22], [0.15, 0.22], [0.14, 0.06], [0, 0.05]], tm(cT, { side: THREE.DoubleSide }), 40); ch.position.set(-0.4, 0, -0.6); ch.rotation.y = Math.PI; G.add(ch);
    /* the mouth: a dark arch on the front, with coal and ash inside */
    const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.07, 24, 0, Math.PI), mat('#1b1410')); mouth.position.set(-0.4, 0.02, -0.6 + 0.212); G.add(mouth);
    V.coal = []; const coalM = mat('#1e1e20', { roughness: 0.55, metalness: 0.15 });
    const lump = (s, x, y, z, r) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), coalM); m.position.set(x, y, z); m.rotation.set(r, r * 2, r * 3); m.scale.set(1, 0.75, 1.15); m.castShadow = true; G.add(m); V.coal.push(m); return m; };
    for (let i = 0; i < 10; i++) { const a = rnd() * 7, r = 0.1 * Math.sqrt(rnd()); lump(0.018 + rnd() * 0.012, -0.4 + r * Math.cos(a), 0.07 + rnd() * 0.04, -0.6 + r * Math.sin(a), rnd() * 3); }
    /* a heap of coal on a tin plate beside the চুলা */
    cyl(0.16, 0.15, 0.008, mat('#8a9197', { metalness: 0.6, roughness: 0.4 }), 0.15, 0.004, -0.45, G, 32);
    for (let i = 0; i < 16; i++) { const a = rnd() * 7, r = 0.11 * Math.sqrt(rnd()); lump(0.02 + rnd() * 0.014, 0.15 + r * Math.cos(a), 0.02 + (0.11 - r) * 0.4 + rnd() * 0.01, -0.45 + r * Math.sin(a), rnd() * 3); }
  }

  [V.vr, V.flatX, V.st, V.bl, V.ru, V.ho, V.ag, V.sb, V.mu, V.dt, V.ch].forEach(g => g.visible = false);
};

/* the কলসি tipped by a (rad): rotate its profile about its base centre, then lift it so its lowest point rests on the table
   (it rolls on its belly). Returns the lift and the lowest lip point (local to the room group, kolshi base at x = KOL.X). */
let _kolPts = null;
function kolPts() { return _kolPts || (_kolPts = new THREE.SplineCurve(KOL.PTS.map(p => new THREE.Vector2(p[0] * KOL.S, p[1] * KOL.S))).getPoints(80).map(p => [p.x, p.y])); }
function kolPose(a) {
  const c = Math.cos(a), s = Math.sin(a);
  let lo = 0; kolPts().forEach(([x, y]) => { [-x, x].forEach(px => { const yy = px * -s + y * c; if (yy < lo) lo = yy; }); });
  const lift = -lo, R = Q8.VR;
  const lx = KOL.LIP_R * c + KOL.LIP_Y * s, ly = -KOL.LIP_R * s + KOL.LIP_Y * c + lift;
  return { lift, lip: [KOL.X + lx, R.TY + ly] };
}
/* the stream from the lowest lip point: x = x0 + v0 τ, y = y0 − ½ g τ² until the water surface y1 in the glass */
function streamPts(lip, y1) { const pts = [], T = Math.sqrt(Math.max(0, 2 * (lip[1] - y1) / KOL.G)); for (let i = 0; i <= 16; i++) { const tt = T * i / 16; pts.push([lip[0] + KOL.V0 * tt, lip[1] - 0.5 * KOL.G * tt * tt]); } return pts; }
/* where the glass must stand so that the stream lands in its middle when the কলসি is tipped by POUR_A */
const POUR_A = 1.28;
let _glassX = null;
function glassX() { if (_glassX !== null) return _glassX; const p = kolPose(POUR_A), pts = streamPts(p.lip, Q8.VR.TY + 0.05); return (_glassX = pts[pts.length - 1][0]); }

/* the gold-foil particles: impact parameter b gives the turn θ = 2 atan(D / 2b) (repulsion ∝ 1/r²); b spread evenly over the
   beam's area (b = bmax √u). D/(2 bmax) = 0.012 here: most pass almost straight, some turn a little; three head-on ones
   (u very small) turn back. Each particle has a side (+1 or −1 in z) and a small tilt so its dot lands on the band. */
const RU_P = (() => { const L = []; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 64; i++) { let u = r(); if (i === 21) u = 0.00002; if (i === 43) u = 0.00005; if (i === 57) u = 0.00009; if (i % 9 === 4) u = 0.002 + r() * 0.01;
    const th = 2 * Math.atan(0.012 / Math.sqrt(u)); L.push({ th, side: r() < 0.5 ? -1 : 1, tilt: (r() - 0.5) * 0.12 }); }
  return L; })();
/* a particle's state at time u after it leaves the slot, speed SPD m/s (slowed for the eye): position in room-local metres and whether it hit */
const RU_SPD = 0.55;
function ruPos(P, u) {
  const R = Q8.RU, y0 = V81 ? V81.ruY0 : R.TY + 0.12, L0 = -R.SRC;     /* slot to foil */
  const d = u * RU_SPD;
  if (d < L0) return { p: [R.SRC + d, y0, R.TZ], hit: false, out: false };
  const dd = d - L0, dir = [Math.cos(P.th), P.tilt * Math.sin(P.th), P.side * Math.sin(P.th)], n = Math.hypot(...dir);
  const k = Math.min(dd, R.R) / n;
  return { p: [dir[0] * k, y0 + dir[1] * k, R.TZ + dir[2] * k], hit: dd >= R.R, out: true };
}

/* o.v81 = { vr: {tip (rad), fill 0..1, stream: bool}, flat: true, atom: {open 0..1, ry, np, nn, shells:[..], ephase, nuc 0..1, orb 0..1, ball 0..1},
             bl: {L: [kinds], R: [kinds], tilt (rad, + = right pan down)}, ru: {t (s since the first particle), n (how many fired), dark},
             ho: true, ag: {press 0..1, rise 0..1, needle 0..1}, sb: true, mu: true, dt: {paper: 'H'|'C', grains: [[kind, x, z, show 0..1], ..]}, ch: true } */
frameV3 = function (o) {
  _f81(o);
  const V = V81, q = o.v81 || {};
  V.vr.visible = !!q.vr; V.flatX.visible = !!q.flat; V.st.visible = !!q.atom; V.bl.visible = !!q.bl; V.ru.visible = !!q.ru;
  V.ho.visible = !!q.ho; V.ag.visible = !!q.ag; V.sb.visible = !!q.sb; V.mu.visible = !!q.mu; V.dt.visible = !!q.dt; V.ch.visible = !!q.ch;
  if (q.vr) { const R = Q8.VR, a = q.vr.tip || 0, P = kolPose(a);
    V.kol.position.set(KOL.X, R.TY + P.lift, R.TZ); V.kol.rotation.set(0, 0, -a);
    const gx = glassX(); V.vglass.position.set(gx, R.TY, R.TZ);
    const lvl = 0.006 + 0.084 * cl(q.vr.fill || 0); V.vwater.position.y = lvl;
    if (V.stream.geometry) V.stream.geometry.dispose();
    if (q.vr.stream) { const pts = streamPts(P.lip, R.TY + lvl).map(([x, y]) => new THREE.Vector3(x, y, R.TZ));
      /* the stream thins as it speeds up: r = r0 √(v0 / v) */
      const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.0045, 8);
      const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i), ctr = pts.reduce((b, p) => Math.abs(p.y - y) < Math.abs(b.y - y) ? p : b, pts[0]); const v = Math.sqrt(KOL.V0 * KOL.V0 + 2 * KOL.G * Math.max(0, P.lip[1] - ctr.y)), k = Math.sqrt(KOL.V0 / v);
        pos.setX(i, ctr.x + (pos.getX(i) - ctr.x) * k); pos.setZ(i, R.TZ + (pos.getZ(i) - R.TZ) * k); }
      V.stream.geometry = geo; V.stream.visible = true; }
    else { V.stream.geometry = new THREE.BufferGeometry(); V.stream.visible = false; } }
  if (q.atom) { const A = q.atom, open = cl(A.open || 0), ball = A.ball === undefined ? 1 - open : A.ball;
    V.atom.rotation.y = A.ry || 0; V.atom.rotation.x = A.rx || 0;
    V.half.forEach((h, i) => { h.visible = ball > 0.01; h.position.y = (i ? -1 : 1) * 0.75 * ease(open); h.material.opacity = cl(ball); h.material.transparent = ball < 1; });
    const np = A.np === undefined ? 8 : A.np, nn = A.nn === undefined ? 8 : A.nn, N = np + nn, pk = nucPack(N), kinds = nucKinds(np, nn), nsc = 0.034 * 1.02;
    V.nucBalls.forEach((b, i) => { b.visible = i < N && (A.nuc === undefined || A.nuc > 0); if (i < N) { b.position.set(pk[i][0] * nsc, pk[i][1] * nsc, pk[i][2] * nsc); b.material = kinds[i] === 'p' ? V.pm3 : V.nm3; const s = A.nuc === undefined ? 1 : Math.max(0.01, back(cl(A.nuc))); b.scale.setScalar(s); } });
    const sh = A.shells || [2, 6], orb = A.orb === undefined ? 1 : cl(A.orb), radii = [0.32, 0.55];
    V.orbits.forEach((t, i) => { t.visible = i < sh.length && orb > 0.01; t.material.opacity = 0.85 * orb; t.scale.setScalar(Math.max(0.01, orb)); });
    let e = 0; sh.forEach((n, si) => { for (let j = 0; j < n; j++, e++) { const b = V.elec[e]; if (!b) return; const a = (A.ephase || 0) * (si ? 0.7 : 1) + j * 2 * Math.PI / n; b.visible = orb > 0.01; b.position.set(radii[si] * orb * Math.cos(a), 0, radii[si] * orb * Math.sin(a)); } });
    for (; e < V.elec.length; e++) V.elec[e].visible = false; }
  if (q.bl) { const R = Q8.BL, th = q.bl.tilt || 0, ARM = 0.21, DROP = 0.2; V.balBeam.rotation.z = -th;
    [[V.panL, -1, 'L'], [V.panR, 1, 'R']].forEach(([p, s, key]) => { const hx = s * ARM * Math.cos(th), hy = 0.4 - s * ARM * Math.sin(th), bot = hy - DROP;
      p.position.set(hx, bot, 0);
      p.userData.strs.forEach(st => { const a = st.userData.a, ex = 0.065 * Math.cos(a), ez = 0.065 * Math.sin(a), top = new THREE.Vector3(0, DROP, 0), end = new THREE.Vector3(ex, 0.006, ez), d = top.clone().sub(end);
        st.position.copy(end.clone().add(top).multiplyScalar(0.5)); st.scale.set(1, d.length(), 1); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); });
      const ks = q.bl[key] || [];
      V.panBalls[key].forEach((b, i) => { b.visible = i < ks.length && ks[i] !== null; if (!b.visible) return; const kd = ks[i]; b.material = V.balMats[kd[0]]; const sc = kd[0] === 'e' ? 0.45 : 1; b.scale.setScalar(sc * (kd.length > 1 ? Number(kd.slice(1)) : 1));
        const n = ks.filter(x => x !== null).length, xo = (i - (n - 1) / 2) * 0.05; b.position.set(xo, 0.006 + 0.026 * sc, 0); }); }); }
  if (q.ru) { const R = Q8.RU, n = q.ru.n || 0, t = q.ru.t || 0, gap = q.ru.gap || 0.32;
    V.ruDots.forEach(d => d.visible = false);
    let k = 0; for (let i = 0; i < Math.min(n, RU_P.length); i++) { const u = t - i * gap; if (u <= 0) continue; const s = ruPos(RU_P[i], u); if (!s.hit) continue;
      const d = V.ruDots[k++]; if (!d) break; d.visible = true; d.position.set(s.p[0], s.p[1], s.p[2]); d.lookAt(0, s.p[1], R.TZ); const age = u - (R.R - R.SRC) / RU_SPD; d.material.opacity = 0.55 + 0.45 * Math.exp(-age * 1.5); d.scale.setScalar(1 + 1.2 * Math.exp(-age * 3)); }
    if (q.ru.dark) V71.lights.forEach(([l, i]) => l.intensity = i * 0.35); }
  if (q.ag) { const A = q.ag, pr = cl(A.press || 0);
    V.agPl.position.y = 0.045 - 0.08 * pr; V.agLiq.scale.y = Math.max(0.001, 0.07 * (1 - pr)); V.agLiq.position.y = -0.045 + 0.035 * (1 - pr) + 0.0;
    const rise = cl(A.rise || 0);
    /* the dots: from the needle tip into the soil, to the stem base, up the stem, out along the stalk into the leaf */
    const path = [[-0.005, 0.1, 0.012], [0, 0.11, 0], [0, 0.13, 0], [0, V.leafY, 0], [0.04, V.leafY + 0.03, 0.006], [0.09, V.leafY + 0.045, 0.03], [0.13, V.leafY + 0.06, 0.05]];
    const segL = []; let tot = 0; for (let i = 1; i < path.length; i++) { const l = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1], path[i][2] - path[i - 1][2]); segL.push(l); tot += l; }
    const at = s => { let d = s * tot; for (let i = 0; i < segL.length; i++) { if (d <= segL[i]) { const k = d / segL[i]; return path[i].map((v, m) => v + (path[i + 1][m] - v) * k); } d -= segL[i]; } return path[path.length - 1]; };
    V.pDots.forEach((d, i) => { const s = rise * 1.25 - i * 0.075; d.visible = (pr > 0.3 || rise > 0) && s > -0.2; const sc = cl(s, 0, 1); const p = s < 0 ? path[0] : at(sc); const j = i * 2.4; d.position.set(p[0] + (s >= 0.85 ? 0.012 * Math.cos(j) : 0), p[1] + (s >= 0.85 ? 0.008 * Math.sin(j) : 0), p[2]); });
    V.needle.rotation.z = (0.63 - 1.26 * cl(A.needle || 0)) * 1.0; }
  if (q.dt) { const R = Q8.DT, D = q.dt;
    V.paperM.map = V.paperT[D.paper || 'H']; V.paperM.needsUpdate = true;
    const used = { ch: 0, mo: 0, ma: 0 };
    Object.values(V.grains).forEach(a => a.forEach(g => g.visible = false));
    (D.grains || []).forEach(([kd, x, z, sh]) => { if (sh <= 0) return; const g = V.grains[kd][used[kd]++]; if (!g) return; g.visible = true; const drop = 0.05 * (1 - ease(cl(sh))); g.position.set(x, R.TY + 0.0009 + drop, R.TZ + 0.04 + z); g.rotation.y = (x * 97 + z * 53) % 6; }); }
};

/* cameras of this video */
const CV81 = {
  /* village room from the middle of the back, level (rule 06) */
  vWide: () => ({ pos: [Q8.VR.X - 0.05, 1.42, 1.45], look: [Q8.VR.X - 0.05, 1.0, -1.4], fov: 50, level: true }),
  vSide: (d = 1.0, y = 0.32, dx = 0.0, fov = 36) => ({ pos: [Q8.VR.X + dx, Q8.VR.TY + y, Q8.VR.TZ + d], look: [Q8.VR.X + dx, Q8.VR.TY + 0.15, Q8.VR.TZ], fov, level: true }),
  vGlass: (h = 0.22, fov = 34) => ({ pos: [Q8.VR.X + glassX(), Q8.VR.TY + h, Q8.VR.TZ + 0.001], look: [Q8.VR.X + glassX(), Q8.VR.TY + 0.05, Q8.VR.TZ], fov, up: [0, 0, -1], near: 0.01 }),
  vGlassSide: (d = 0.3, y = 0.14) => ({ pos: [Q8.VR.X + glassX(), Q8.VR.TY + y, Q8.VR.TZ + d], look: [Q8.VR.X + glassX(), Q8.VR.TY + 0.07, Q8.VR.TZ], fov: 34, near: 0.02 }),
  /* the city flat table (class 7's M3) */
  fGlass: (d = 0.75, y = 0.3, dx = 0) => ({ pos: [M3.X - 0.1 + dx, M3.TY + y, M3.TZ + d], look: [M3.X - 0.1 + dx, M3.TY + 0.06, M3.TZ + 0.06], fov: 38, level: true }),
  fSalt: (d = 0.32, y = 0.12) => ({ pos: [M3.X + 0.3, M3.TY + y, M3.TZ + 0.06 + d], look: [M3.X + 0.3, M3.TY + 0.05, M3.TZ + 0.06], fov: 34, near: 0.02 }),
  /* the studio */
  atom: (a = 0, d = 2.2, y = 0.25, fov = 40) => ({ pos: [Q8.ST.X + d * Math.sin(a), Q8.ST.Y + y, Q8.ST.Z + d * Math.cos(a)], look: [Q8.ST.X, Q8.ST.Y, Q8.ST.Z], fov }),
  /* the balance */
  bal: (d = 0.85, y = 0.38, fov = 38) => ({ pos: [Q8.BL.X, Q8.BL.TY + y, Q8.BL.TZ + 0.05 + d], look: [Q8.BL.X, Q8.BL.TY + 0.27, Q8.BL.TZ + 0.05], fov, level: true }),
  balRoom: () => ({ pos: [Q8.BL.X, 1.45, 1.4], look: [Q8.BL.X, 1.0, -1.4], fov: 46, level: true }),
  /* the gold-foil experiment: side, raised, top */
  ru: (a = 0.0, d = 1.25, y = 0.35, fov = 40) => ({ pos: [Q8.RU.X - 0.1 + d * Math.sin(a), Q8.RU.TY + 0.12 + y, Q8.RU.TZ + d * Math.cos(a)], look: [Q8.RU.X - 0.1, Q8.RU.TY + 0.1, Q8.RU.TZ], fov }),
  ruTop: (h = 1.25, fov = 44) => ({ pos: [Q8.RU.X - 0.1, Q8.RU.TY + h, Q8.RU.TZ + 0.12], look: [Q8.RU.X - 0.1, Q8.RU.TY + 0.12, Q8.RU.TZ], fov }),
  ruFoil: (d = 0.18) => ({ pos: [Q8.RU.X - d * 0.7, Q8.RU.TY + 0.12 + d * 0.25, Q8.RU.TZ + d * 0.7], look: [Q8.RU.X, Q8.RU.TY + 0.12, Q8.RU.TZ], fov: 34, near: 0.01 }),
  /* hospital tray */
  hoTop: (h = 0.7) => ({ pos: [Q8.HO.X, Q8.HO.TY + h, Q8.HO.TZ + 0.001], look: [Q8.HO.X, Q8.HO.TY, Q8.HO.TZ], fov: 40, up: [0, 0, -1], near: 0.02 }),
  hoSide: (d = 0.8, y = 0.45) => ({ pos: [Q8.HO.X, Q8.HO.TY + y, Q8.HO.TZ + d], look: [Q8.HO.X, Q8.HO.TY + 0.02, Q8.HO.TZ], fov: 38, level: true }),
  /* চিত্র ৬.৩ bench */
  ag: (dx = 0, d = 0.95, y = 0.28, fov = 40) => ({ pos: [Q8.AG.X + dx, Q8.AG.TY + y, Q8.AG.TZ + d], look: [Q8.AG.X + dx, Q8.AG.TY + 0.2, Q8.AG.TZ], fov, level: true }),
  agMeter: (d = 0.35) => ({ pos: [Q8.AG.X + 0.48 - 0.35 * d, Q8.AG.TY + 0.09, Q8.AG.TZ - 0.02 + 0.94 * d], look: [Q8.AG.X + 0.48, Q8.AG.TY + 0.075, Q8.AG.TZ - 0.02], fov: 34, near: 0.02 }),
  /* strawberries */
  sb: (d = 0.45, y = 0.22, fov = 36) => ({ pos: [Q8.SB.X, Q8.SB.TY + y, Q8.SB.TZ + d], look: [Q8.SB.X, Q8.SB.TY + 0.03, Q8.SB.TZ], fov, near: 0.02 }),
  /* museum */
  mu: (dx = 0, d = 1.6) => ({ pos: [Q8.MU.X + dx, 1.25, -0.8 + d], look: [Q8.MU.X + dx * 0.4, 0.98, -0.8], fov: 34, level: true }),
  /* the study table, from above (the paper is read from above) and from the side */
  dtTop: (h = 0.45, dx = 0, dz = 0, fov = 40) => ({ pos: [Q8.DT.X + dx, Q8.DT.TY + h, Q8.DT.TZ + 0.04 + dz + 0.001], look: [Q8.DT.X + dx, Q8.DT.TY, Q8.DT.TZ + 0.04 + dz], fov, up: [0, 0, -1], near: 0.01 }),
  dtSide: (d = 0.9, y = 0.45) => ({ pos: [Q8.DT.X - 0.1, Q8.DT.TY + y, Q8.DT.TZ + d], look: [Q8.DT.X - 0.1, Q8.DT.TY + 0.02, Q8.DT.TZ - 0.05], fov: 40, level: true }),
  dtPencil: (d = 0.3) => ({ pos: [Q8.DT.X + 0.2, Q8.DT.TY + 0.12, Q8.DT.TZ + 0.1 + d], look: [Q8.DT.X + 0.2, Q8.DT.TY + 0.005, Q8.DT.TZ + 0.1], fov: 34, near: 0.02 }),
  /* চুলা */
  ch: (d = 1.1, y = 0.75, dx = 0) => ({ pos: [Q8.CH.X - 0.12 + dx, y, -0.5 + d], look: [Q8.CH.X - 0.12 + dx, 0.08, -0.55], fov: 40 })
};
