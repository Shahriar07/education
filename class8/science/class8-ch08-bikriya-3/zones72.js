/* Class 7 chapter 1 video 2 (ছত্রাক, শৈবাল, অ্যামিবা ও এন্টামিবা): new places and things, through the same hooks
   (buildV3 / frameV3) as the zone files before it. Metres. Every place is shown only when its key is given in o.v72.
   N1 (x 12000) a room in the rainy season: rain on the window, a wooden almirah on legs with a pair of leather sandals under it,
       a study table with a clear plastic box holding a wet slice of bread, a wall calendar (শ্রাবণ), and for নিজে করো a steel glass
       of water, a khata and a magnifying glass. Mould grows on the bread and the sandals with o.v72.room.mould (0..1).
   N2 (x 12100) a long table of things to do with ছত্রাক, laid out left to right as we read (rule 04):
       where it grows (stale rice, a rotten orange, wet bread, a leather wallet, a dung cake: ঘুঁটে), its uses (penicillin box,
       yeast packet, dough that rises, yeast tablets, a basket of mushrooms, a straw bag with mushrooms growing), its harm to crops
       (a potato with blight, jute stalks with black bands, a split sugarcane with red rot), the things not to share (shirt, comb,
       cap, sandal), a spray bottle beside a spotted leaf, and tea leaves with red rust (শৈবাল); a cane মোড়া with rot on the floor.
   Added to video 1's places: an ice-cream cup on the city-flat table (M3), and in the ডোবা (M4) a thick green layer of শৈবাল
   over the water (o.v72.alg 0..1) and a sack of fish feed on the bank. No trees, whole plants, animals or people (rule 04). */
const N1 = { X: 12000, W: 4.0, D: 3.2, H: 2.8, TY: 0.76, TZ: -1.1, AX: -1.1 };
const N2 = { X: 12100, TY: 0.8, TZ: -0.6 };
/* x places (table-local) of the things on the long table, in reading order */
const NX = { rice: -2.75, orange: -2.5, bread: -2.25, wallet: -2.0, dung: -1.74,
  peni: -1.25, yeast: -1.03, dough: -0.78, tabs: -0.52, basket: -0.27, bag: 0.0,
  potato: 0.42, jute: 0.68, cane: 0.95, shirt: 1.45, comb: 1.7, cap: 1.92, sandal: 2.16, spray: 2.5, tea: 2.85 };

let V72 = null;
const _b72 = buildV3, _f72 = frameV3;
buildV3 = function (k) {
  _b72(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const V = V72 = {};
  const lathe = (pts, m, seg = 48) => { const g = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); g.castShadow = true; g.receiveShadow = true; return g; };
  const tm = (t, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ map: t, roughness: 0.8 }, o));
  const plane = (w, h, m, parent, x, y, z, rx = 0, ry = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); p.receiveShadow = true; parent.add(p); return p; };
  let sd = 5; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  function room(X, W, D, H, floorC, lineC, wallC, tile = 0.5) {
    const G = new THREE.Group(); G.position.x = X; scene.add(G);
    const ft = canvasTex(256, 256, (g, w, h) => { g.fillStyle = floorC; g.fillRect(0, 0, w, h); g.strokeStyle = lineC; g.lineWidth = 6; g.strokeRect(3, 3, 250, 250);
      for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * 0.06})`; g.fillRect(rnd() * w, rnd() * h, 3, 3); } });
    ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(W / tile, D / tile);
    plane(W, D, tm(ft, { roughness: 0.55 }), G, 0, 0, 0, -Math.PI / 2);
    const wm = mat(wallC, { roughness: 0.95 });
    box(W, H, 0.1, wm, 0, H / 2, -D / 2 - 0.05, G); box(0.1, H, D, wm, -W / 2 - 0.05, H / 2, 0, G); box(0.1, H, D, wm, W / 2 + 0.05, H / 2, 0, G);
    box(W, 0.1, 0.02, mat('#f4efe4'), 0, 0.05, -D / 2 + 0.01, G);
    return G;
  }
  /* mould: soft white clumps (cotton-like), later with tiny black heads; each clump grows from its own start time t0 */
  V.moulds = [];
  const fuzzM = new THREE.MeshStandardMaterial({ color: '#f4f4ee', roughness: 1, transparent: true, opacity: 0.9 });
  const greyM = new THREE.MeshStandardMaterial({ color: '#d9dccf', roughness: 1, transparent: true, opacity: 0.85 });
  const headM = mat('#1d1d1d', { roughness: 0.6 }), sphG = new THREE.SphereGeometry(1, 10, 8);
  function mould(parent, x, y, z, r, t0 = 0, key = 'room') {
    if (key === 'none') return null;
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(sphG, i % 3 ? fuzzM : greyM); const a = rnd() * 6.28, d = rnd() * r * 0.75, q = r * (0.28 + 0.2 * rnd()); m.position.set(d * Math.cos(a), q * 0.25, d * Math.sin(a)); m.scale.set(q, q * 0.45, q * (0.8 + 0.3 * rnd())); g.add(m); }
    const heads = new THREE.Group(); g.add(heads);
    for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, d = rnd() * r * 0.8, hh = r * (0.4 + 0.3 * rnd());
      const st = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.025, r * 0.025, hh, 4), fuzzM); st.position.set(d * Math.cos(a), hh / 2, d * Math.sin(a)); heads.add(st);
      const hd = new THREE.Mesh(sphG, headM); hd.scale.setScalar(r * 0.06); hd.position.set(d * Math.cos(a), hh, d * Math.sin(a)); heads.add(hd); }
    V.moulds.push({ g, heads, t0, key }); return g;
  }
  /* a slice of bread: soft crumb on top inside a brown crust; wet = darker, with damp patches */
  const breadT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#e6cf98'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a8743b'; c.lineWidth = 20; c.strokeRect(10, 10, 236, 236);
    for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(170,135,80,${rnd() * 0.35})`; c.beginPath(); c.arc(20 + rnd() * 216, 20 + rnd() * 216, 1 + rnd() * 3, 0, 7); c.fill(); }
    for (let i = 0; i < 6; i++) { const x = 40 + rnd() * 170, y = 40 + rnd() * 170, g2 = c.createRadialGradient(x, y, 4, x, y, 40); g2.addColorStop(0, 'rgba(150,120,70,0.35)'); g2.addColorStop(1, 'rgba(150,120,70,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } });
  const crustM = mat('#b57a3e');
  function bread(parent, x, y, z, key, t0s) {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    box(0.11, 0.015, 0.11, [crustM, crustM, tm(breadT, { roughness: 0.95 }), crustM, crustM, crustM], 0, 0.0075, 0, g);
    [[-0.025, -0.02, 0.016], [0.025, 0.018, 0.017], [0.022, -0.028, 0.012], [-0.028, 0.026, 0.013], [0.0, 0.0, 0.015], [-0.005, -0.035, 0.011], [0.035, -0.005, 0.01], [-0.035, 0.0, 0.011]].forEach(([a, b, r], i) => mould(g, a, 0.015, b, r, t0s[i % t0s.length], key));
    return g;
  }
  /* a leather sandal: a foot-shaped sole and two crossing straps (r = 1 right foot, -1 left) */
  const leatherM = mat('#6b3f22', { roughness: 0.55 }), leatherTop = mat('#5e351c', { roughness: 0.6, side: THREE.DoubleSide }), soleM = mat('#3d2617', { roughness: 0.8 });
  function sandal(parent, x, y, z, side, ry, key, t0s) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
    const sh = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, L = 0.13, W = Math.sin(a) > 0 ? 0.05 : 0.04; const px = W * Math.cos(a) + side * 0.008 * Math.sin(a), pz = L * Math.sin(a); i ? sh.lineTo(px, pz) : sh.moveTo(px, pz); }
    const sg = new THREE.ExtrudeGeometry(sh, { depth: 0.018, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 2 });
    const sole = new THREE.Mesh(sg, soleM); sole.rotation.x = Math.PI / 2; sole.position.y = 0.021; sole.castShadow = true; g.add(sole);
    const top = new THREE.Mesh(new THREE.ShapeGeometry(sh), leatherTop); top.rotation.x = Math.PI / 2; top.position.y = 0.0245; g.add(top);
    [0.45, -0.45].forEach((a, i) => { const s = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.005, 6, 20, Math.PI), leatherM); s.scale.set(1, 0.5, 2.3); s.rotation.y = a; s.position.set(0, 0.024, 0.05 + i * 0.002); s.castShadow = true; g.add(s); });
    [[0.0, -0.02, 0.013], [0.01, 0.05, 0.01], [-0.012, -0.08, 0.012], [0.02, 0.1, 0.009], [-0.015, 0.02, 0.009]].forEach(([a, b, r], i) => mould(g, a, i === 1 ? 0.048 : 0.026, b, r, t0s[i % t0s.length], key));
    return g;
  }

  /* ---------- N1 room in the rainy season ---------- */
  {
    const G = V.room = room(N1.X, N1.W, N1.D, N1.H, '#b9a48a', '#9a856b', '#e7ddc2', 0.5);
    const wood = mat('#7a4e2b', { roughness: 0.55 }), woodD = mat('#5e3b20', { roughness: 0.6 });
    /* window over the table: a grey sky with rain streaks that move (offset in frameV3) */
    const skyT = canvasTex(256, 280, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7d8a96'); gr.addColorStop(1, '#b7c1c8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#8b959b'; [[0, 170, 90, 110], [100, 200, 70, 80], [180, 150, 76, 130]].forEach(([x, y, a, b]) => g.fillRect(x, y, a, b)); });
    plane(1.0, 1.1, new THREE.MeshBasicMaterial({ map: skyT }), G, 0.75, 1.65, -N1.D / 2 + 0.004);
    V.rainT = canvasTex(256, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(235,242,250,0.75)'; g.lineWidth = 2; for (let i = 0; i < 160; i++) { const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5, y + 26 + rnd() * 20); g.stroke(); } });
    V.rainT.wrapS = V.rainT.wrapT = THREE.RepeatWrapping;
    plane(1.0, 1.1, new THREE.MeshBasicMaterial({ map: V.rainT, transparent: true }), G, 0.75, 1.65, -N1.D / 2 + 0.008);
    const fm = mat('#f4f1ea');
    [[1.08, 0.06, 0, 0.55], [1.08, 0.06, 0, -0.55], [0.06, 1.1, -0.5, 0], [0.06, 1.1, 0.5, 0], [0.04, 1.1, 0, 0]].forEach(([a, b, dx, dy]) => box(a, b, 0.06, fm, 0.75 + dx, 1.65 + dy, -N1.D / 2 + 0.03, G));
    /* a damp patch under the window (the rainy season) */
    const dampT = canvasTex(256, 256, (g, w, h) => { const g2 = g.createRadialGradient(128, 80, 10, 128, 110, 130); g2.addColorStop(0, 'rgba(120,110,80,0.35)'); g2.addColorStop(1, 'rgba(120,110,80,0)'); g.fillStyle = g2; g.fillRect(0, 0, w, h); });
    plane(1.3, 1.0, new THREE.MeshBasicMaterial({ map: dampT, transparent: true, depthWrite: false }), G, 0.75, 0.6, -N1.D / 2 + 0.003);
    /* wooden almirah on four legs, 0.9 x 1.75 x 0.5, legs 0.16 m: room under it for a pair of sandals */
    const al = new THREE.Group(); al.position.set(N1.AX, 0, -N1.D / 2 + 0.27); G.add(al);
    box(0.9, 1.75, 0.5, wood, 0, 0.16 + 0.875, 0, al);
    [[-0.41, -0.21], [0.41, -0.21], [-0.41, 0.21], [0.41, 0.21]].forEach(([a, b]) => cyl(0.025, 0.02, 0.16, woodD, a, 0.08, b, al, 10));
    box(0.004, 1.6, 0.01, woodD, 0, 1.04, 0.252, al);
    [[-0.215, 0], [0.215, 0]].forEach(([a]) => box(0.38, 1.5, 0.012, mat('#86572f', { roughness: 0.5 }), a, 1.05, 0.255, al));
    [-0.05, 0.05].forEach(a => box(0.012, 0.12, 0.02, mat('#c8a24a', { metalness: 0.6, roughness: 0.3 }), a, 1.05, 0.27, al));
    /* the pair of sandals, half under the almirah */
    V.sandals = new THREE.Group(); G.add(V.sandals);
    sandal(V.sandals, N1.AX - 0.08, 0, -N1.D / 2 + 0.5, -1, 0.15, 'room', [0.05, 0.2, 0.35, 0.5]);
    sandal(V.sandals, N1.AX + 0.08, 0, -N1.D / 2 + 0.52, 1, -0.1, 'room', [0.1, 0.28, 0.42, 0.55]);
    /* wall calendar between the almirah and the window: শ্রাবণ, the day changes (one texture per day) */
    V.calT = [];
    for (let d = 1; d <= 9; d++) V.calT.push(canvasTex(320, 440, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, 110);
      g.fillStyle = '#fff'; g.font = '700 70px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('শ্রাবণ', w / 2, 82);
      g.fillStyle = '#1a1a2e'; g.font = '700 230px "Hind Siliguri"'; g.fillText(BN(d), w / 2, 350); g.fillStyle = '#7a7a7a'; g.fillRect(40, 392, w - 80, 4); }));
    V.calM = new THREE.MeshStandardMaterial({ map: V.calT[0], roughness: 0.9 });
    plane(0.32, 0.44, V.calM, G, -0.25, 1.55, -N1.D / 2 + 0.006);
    cyl(0.006, 0.006, 0.01, mat('#555'), -0.25, 1.79, -N1.D / 2 + 0.01, G, 8);
    /* study table against the back wall, under the window */
    box(1.2, 0.04, 0.6, wood, 0.75, N1.TY - 0.02, N1.TZ, G);
    [[-0.56, -0.26], [0.56, -0.26], [-0.56, 0.26], [0.56, 0.26]].forEach(([dx, dz]) => box(0.045, N1.TY - 0.04, 0.045, woodD, 0.75 + dx, (N1.TY - 0.04) / 2, N1.TZ + dz, G));
    /* the clear plastic box with its lid, and the wet bread in it */
    const bx = V.bbox = new THREE.Group(); bx.position.set(0.5, N1.TY, N1.TZ + 0.02); G.add(bx);
    const clear = new THREE.MeshStandardMaterial({ color: '#e9f3f7', roughness: 0.1, metalness: 0, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide });
    const edge = new THREE.LineBasicMaterial({ color: '#9fb6c2' });
    const bg = new THREE.BoxGeometry(0.17, 0.06, 0.17); const bm = new THREE.Mesh(bg, clear); bm.position.y = 0.03; bx.add(bm);
    const be = new THREE.LineSegments(new THREE.EdgesGeometry(bg), edge); be.position.y = 0.03; bx.add(be);
    V.lid = new THREE.Group(); bx.add(V.lid); const lg = new THREE.BoxGeometry(0.178, 0.01, 0.178);
    V.lid.add(new THREE.Mesh(lg, new THREE.MeshStandardMaterial({ color: '#cfe6ef', roughness: 0.2, transparent: true, opacity: 0.45, depthWrite: false })));
    V.lid.add(new THREE.LineSegments(new THREE.EdgesGeometry(lg), edge)); V.lid.position.y = 0.065;
    V.rBread = bread(bx, 0, 0.002, 0, 'room', [0.0, 0.12, 0.25, 0.38, 0.06]);
    /* things for নিজে করো, shown with o.v72.room.act: a steel glass of water, a khata with pen, a magnifying glass */
    const act = V.act = new THREE.Group(); G.add(act);
    const steel = mat('#c9ced4', { metalness: 0.85, roughness: 0.25, side: THREE.DoubleSide });
    const gl = new THREE.Group(); gl.position.set(0.98, N1.TY, N1.TZ - 0.1); act.add(gl);
    gl.add(lathe([[0.028, 0], [0.034, 0.1], [0.035, 0.102]], steel)); const wt = new THREE.Mesh(new THREE.CircleGeometry(0.032, 24), mat('#9fc3d6', { roughness: 0.1, metalness: 0.2 })); wt.rotation.x = -Math.PI / 2; wt.position.y = 0.085; gl.add(wt);
    const kt = canvasTex(360, 512, (c, w, h) => { c.fillStyle = '#fbfbf7'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a9c6e6'; c.lineWidth = 2; for (let y = 60; y < h; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.strokeStyle = '#e8a0a0'; c.beginPath(); c.moveTo(50, 0); c.lineTo(50, h); c.stroke(); });
    const kh = new THREE.Group(); kh.position.set(0.82, N1.TY, N1.TZ + 0.17); kh.rotation.y = 0.12; act.add(kh);
    box(0.17, 0.006, 0.24, [mat('#fff'), mat('#fff'), tm(kt), mat('#fff'), mat('#fff'), mat('#fff')], 0, 0.003, 0, kh);
    const pen = cyl(0.004, 0.004, 0.14, mat('#2457a6'), 0.1, 0.006, 0.0, kh, 10); pen.rotation.set(Math.PI / 2, 0, 0.3);
    const mg = new THREE.Group(); mg.position.set(1.08, N1.TY + 0.008, N1.TZ + 0.12); mg.rotation.y = -0.6; act.add(mg);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.005, 8, 32), mat('#222', { roughness: 0.4 })); ring.rotation.x = Math.PI / 2; mg.add(ring);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.04, 32), new THREE.MeshStandardMaterial({ color: '#dfeff7', transparent: true, opacity: 0.35, roughness: 0.05 })); lens.rotation.x = -Math.PI / 2; lens.position.y = 0.001; mg.add(lens);
    const hd = cyl(0.007, 0.008, 0.09, mat('#7a3b1e', { roughness: 0.5 }), 0.085, 0, 0, mg, 10); hd.rotation.z = Math.PI / 2;
  }

  /* ---------- N2 the long table of ছত্রাক things ---------- */
  {
    const G = V.tab = room(N2.X, 7.0, 3.2, 2.8, '#cbb08f', '#a88c6b', '#e9eef0', 0.5);
    const wood = mat('#8a5a33', { roughness: 0.6 }), woodD = mat('#6b4426', { roughness: 0.6 });
    box(6.2, 0.04, 0.7, wood, 0, N2.TY - 0.02, N2.TZ, G);
    [[-3.0, -0.3], [3.0, -0.3], [-3.0, 0.3], [3.0, 0.3], [0, -0.3], [0, 0.3]].forEach(([dx, dz]) => box(0.05, N2.TY - 0.04, 0.05, woodD, dx, (N2.TY - 0.04) / 2, N2.TZ + dz, G));
    const T = (x, z = 0) => [x, N2.TY, N2.TZ + z];
    const I = V.items = {};
    const grp = (key, x, z = 0) => { const g = I[key] = new THREE.Group(); g.position.set(...T(x, z)); G.add(g); return g; };
    const steel = mat('#c9ced4', { metalness: 0.85, roughness: 0.25, side: THREE.DoubleSide });
    const label = (w, h, draw) => tm(canvasTex(w, h, draw), { roughness: 0.6 });
    const txt = (g, s, x, y, size, c = '#1a1a2e') => { g.fillStyle = c; g.font = `700 ${size}px "Hind Siliguri"`; g.textAlign = 'center'; g.fillText(s, x, y); };
    /* --- where ছত্রাক grows (মৃতভোজী) --- */
    { const g = grp('rice', NX.rice); g.add(lathe([[0, 0.002], [0.1, 0.002], [0.12, 0.012], [0.125, 0.014]], steel));
      const rt = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#efe9d6'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { c.save(); c.translate(rnd() * w, rnd() * h); c.rotate(rnd() * 3); c.fillStyle = `rgba(255,255,250,${0.5 + rnd() * 0.5})`; c.fillRect(-5, -1.5, 10, 3); c.restore(); }
        for (let i = 0; i < 7; i++) { const x = 40 + rnd() * 180, y = 40 + rnd() * 180, g2 = c.createRadialGradient(x, y, 2, x, y, 30); g2.addColorStop(0, 'rgba(90,120,80,0.8)'); g2.addColorStop(0.6, 'rgba(200,210,190,0.7)'); g2.addColorStop(1, 'rgba(200,210,190,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } });
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.08, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), tm(rt, { roughness: 0.95 })); m.scale.y = 0.45; m.position.y = 0.006; g.add(m);
      [[0.02, 0.02, 0.018], [-0.03, -0.01, 0.016]].forEach(([a, b, r]) => mould(g, a, 0.036, b, r, 0, 'tab')); }
    { const g = grp('orange', NX.orange);   /* a rotten orange with a blue-green mould patch ringed white (the mould that penicillin comes from) */
      const ot = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#e8892b'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(170,80,20,${rnd() * 0.25})`; c.beginPath(); c.arc(rnd() * w, rnd() * h, 1.5, 0, 7); c.fill(); }
        [[150, 110, 70], [360, 150, 48]].forEach(([x, y, r]) => { const g2 = c.createRadialGradient(x, y, 4, x, y, r); g2.addColorStop(0, '#3f7f6a'); g2.addColorStop(0.55, '#6aa58a'); g2.addColorStop(0.75, '#f2f2e8'); g2.addColorStop(1, 'rgba(232,137,43,0)'); c.fillStyle = g2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }); });
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.038, 32, 20), tm(ot, { roughness: 0.75 })); m.scale.y = 0.9; m.position.y = 0.034; m.castShadow = true; g.add(m); }
    bread(grp('bread', NX.bread), 0, 0, 0, 'tab', [0, 0, 0, 0, 0]);
    { const g = grp('wallet', NX.wallet, 0.02);   /* an old leather wallet with mould spots */
      const lt = canvasTex(256, 200, (c, w, h) => { c.fillStyle = '#6b3f22'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c9a074'; c.setLineDash([6, 5]); c.lineWidth = 3; c.strokeRect(12, 12, w - 24, h - 24);
        for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(30,15,5,${rnd() * 0.2})`; c.fillRect(rnd() * w, rnd() * h, 2, 2); } });
      box(0.11, 0.014, 0.09, [leatherM, leatherM, tm(lt, { roughness: 0.5 }), leatherM, leatherM, leatherM], 0, 0.007, 0, g);
      [[0.02, 0.015, 0.016], [-0.03, -0.02, 0.013], [0.035, -0.025, 0.01]].forEach(([a, b, r]) => mould(g, a, 0.014, b, r, 0, 'tab')); }
    { const g = grp('dung', NX.dung);   /* a dried cow-dung cake (ঘুঁটে) with white mould */
      const dt = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#5a4630'; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { c.strokeStyle = `rgba(${150 + rnd() * 60},${120 + rnd() * 50},70,0.55)`; c.lineWidth = 1.5; const x = rnd() * w, y = rnd() * h, a = rnd() * 6.3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14 * Math.cos(a), y + 14 * Math.sin(a)); c.stroke(); } });
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.068, 0.014, 28), [mat('#4d3b28'), tm(dt, { roughness: 1 }), mat('#4d3b28')]); m.position.y = 0.007; m.castShadow = true; g.add(m);
      [[0.025, 0.01, 0.016], [-0.02, -0.025, 0.014], [-0.025, 0.03, 0.011]].forEach(([a, b, r]) => mould(g, a, 0.014, b, r, 0, 'tab')); }
    /* --- uses --- */
    { const g = grp('peni', NX.peni);   /* a medicine box, white with a blue band: পেনিসিলিন (no brand) */
      const f = label(400, 200, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#2f6fb5'; c.fillRect(0, 130, w, 70); txt(c, 'পেনিসিলিন', w / 2, 100, 70); txt(c, 'ক্যাপসুল', w / 2, 182, 44, '#fff'); });
      const wm = mat('#f7f7f4'); box(0.1, 0.05, 0.06, [wm, wm, wm, wm, f, wm], 0, 0.025, 0, g); g.rotation.y = 0.0; }
    { const g = grp('yeast', NX.yeast, 0.02);   /* a yeast packet, lying flat, portrait */
      const f = label(320, 440, (c, w, h) => { c.fillStyle = '#f2c230'; c.fillRect(0, 0, w, h); c.fillStyle = '#b5321f'; c.fillRect(0, 0, w, 70); txt(c, 'ইস্ট', w / 2, 250, 120, '#6b1d12'); txt(c, '১০ গ্রাম', w / 2, 360, 54, '#6b1d12');
        c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2, 130, 0, 0, 7); c.fill(); });
      const foil = mat('#cfd3d8', { metalness: 0.7, roughness: 0.35 }); box(0.075, 0.01, 0.1, [foil, foil, f, foil, foil, foil], 0, 0.005, 0, g); }
    { const g = grp('dough', NX.dough);   /* a steel bowl of dough that rises (scale set in frameV3) */
      g.add(lathe([[0, 0.002], [0.05, 0.002], [0.085, 0.03], [0.1, 0.06], [0.102, 0.062]], steel));
      const dg = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#f2e6c9'; c.fillRect(0, 0, w, h); for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(200,180,130,${rnd() * 0.25})`; c.beginPath(); c.arc(rnd() * w, rnd() * h, 1 + rnd() * 2, 0, 7); c.fill(); } });
      V.dough = new THREE.Mesh(new THREE.SphereGeometry(0.075, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), tm(dg, { roughness: 0.9 })); V.dough.position.y = 0.035; g.add(V.dough); }
    { const g = grp('tabs', NX.tabs);   /* a brown bottle of yeast tablets with a cream label */
      g.add(lathe([[0, 0], [0.03, 0], [0.032, 0.005], [0.032, 0.085], [0.024, 0.1], [0.017, 0.105], [0.017, 0.112]], new THREE.MeshStandardMaterial({ color: '#7a3d12', roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.92 })));
      cyl(0.019, 0.019, 0.02, mat('#f3f3f0'), 0, 0.12, 0, g, 24);
      const lt = canvasTex(760, 200, (c, w, h) => { c.fillStyle = '#fff6dc'; c.fillRect(0, 0, w, h); txt(c, 'ইস্ট', 190, 95, 78, '#6b3a12'); txt(c, 'ট্যাবলেট', 190, 170, 56, '#6b3a12'); });
      const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.0325, 0.0325, 0.05, 32, 1, true), tm(lt, { roughness: 0.6 })); lb.position.y = 0.045; lb.rotation.y = -Math.PI / 2 - 0.05; g.add(lb); }
    const capM = mat('#f1ece2', { roughness: 0.65 }), gillM = mat('#c9b9a0', { roughness: 0.9 });
    const mush = (parent, x, y, z, s, rx = 0, rz = 0) => { const m = new THREE.Group(); m.position.set(x, y, z); m.rotation.set(rx, 0, rz); parent.add(m);
      cyl(0.006 * s, 0.007 * s, 0.022 * s, capM, 0, 0.011 * s, 0, m, 10);
      const cp = new THREE.Mesh(new THREE.SphereGeometry(0.018 * s, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), capM); cp.scale.y = 0.75; cp.position.y = 0.02 * s; cp.castShadow = true; m.add(cp);
      const gi = new THREE.Mesh(new THREE.CircleGeometry(0.0175 * s, 20), gillM); gi.rotation.x = Math.PI / 2; gi.position.y = 0.0195 * s; m.add(gi); return m; };
    { const g = grp('basket', NX.basket);   /* a shallow bamboo basket of white button mushrooms (এগারিকাস) */
      const wv = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#c9a463'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8e6a32'; c.lineWidth = 3; for (let x = 0; x < w; x += 12) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 30, h); c.stroke(); c.beginPath(); c.moveTo(x + 30, 0); c.lineTo(x, h); c.stroke(); } });
      g.add(lathe([[0, 0.002], [0.08, 0.002], [0.1, 0.025], [0.11, 0.04], [0.112, 0.042]], tm(wv, { side: THREE.DoubleSide })));
      [[0, 0], [0.04, 0.02], [-0.04, 0.02], [0.02, -0.04], [-0.03, -0.035], [0.06, -0.02], [-0.065, -0.005], [0.0, 0.055], [0.05, 0.05], [-0.05, 0.05]].forEach(([a, b], i) => mush(g, a, 0.012, b, 1.0 + 0.15 * (i % 3), 0.5 * Math.sin(i * 2.1), 0.5 * Math.cos(i * 1.7))); }
    { const g = grp('bag', NX.bag);   /* a straw bag hung up in a mushroom house, set on the table: mushrooms grow out of its holes */
      const st = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#d9c27a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { c.strokeStyle = `rgba(${150 + rnd() * 70},${120 + rnd() * 60},40,0.8)`; c.lineWidth = 2; const x = rnd() * w, y = rnd() * h, a = (rnd() - 0.5) * 0.8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 24 * Math.cos(a), y + 24 * Math.sin(a)); c.stroke(); } });
      const bagM = new THREE.MeshStandardMaterial({ map: st, roughness: 0.9, transparent: true, opacity: 0.93 });
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.26, 24), bagM); b.position.y = 0.13; b.castShadow = true; g.add(b);
      [[0.6, 0.06], [1.6, 0.13], [2.7, 0.08], [-0.3, 0.19], [0.9, 0.2], [2.2, 0.17]].forEach(([a, y], i) => { const r = 0.073 + (0.13 - y) * 0.03; mush(g, r * Math.cos(a), y, r * Math.sin(a), 0.85 + 0.1 * (i % 2), Math.sin(a) * 1.4, -Math.cos(a) * 1.4); }); }
    /* --- harm to crops (পরভোজী) --- */
    { const g = grp('potato', NX.potato);   /* a potato with late blight: dark, sunken purple-brown patches */
      const pt = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#c7a26b'; c.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(120,90,50,${rnd() * 0.3})`; c.beginPath(); c.arc(rnd() * w, rnd() * h, 1 + rnd() * 2, 0, 7); c.fill(); }
        [[130, 120, 95], [330, 100, 80], [430, 170, 55], [60, 60, 45]].forEach(([x, y, r]) => { const g2 = c.createRadialGradient(x, y, 4, x, y, r); g2.addColorStop(0, '#4a3040'); g2.addColorStop(0.6, '#6a4a44'); g2.addColorStop(1, 'rgba(93,61,58,0)'); c.fillStyle = g2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }); });
      const geo = new THREE.SphereGeometry(0.04, 28, 18); const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 1 + 0.06 * Math.sin(x * 90) * Math.cos(z * 70); p.setXYZ(i, x * 1.35 * k, y * 0.78 * k, z * 0.95 * k); }
      geo.computeVertexNormals(); const m = new THREE.Mesh(geo, tm(pt, { roughness: 0.85 })); m.position.y = 0.031; m.castShadow = true; g.add(m); }
    { const g = grp('jute', NX.jute);   /* three pieces of jute stalk with black bands (কালোপট্টি) */
      const jt = canvasTex(64, 512, (c, w, h) => { c.fillStyle = '#a7b26a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(90,100,40,${rnd() * 0.3})`; c.fillRect(rnd() * w, 0, 2, h); }
        [[110, 70], [290, 90], [430, 50]].forEach(([y, bh]) => { c.fillStyle = '#1e1c18'; c.fillRect(0, y - bh / 2, w, bh); c.fillStyle = 'rgba(30,28,24,0.5)'; c.fillRect(0, y - bh / 2 - 14, w, 14); c.fillRect(0, y + bh / 2, w, 14); }); });
      [[-0.02, 0.0], [0.0, 0.03], [0.02, -0.025]].forEach(([dz, dy], i) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.36, 14), tm(jt, { roughness: 0.75 })); c.rotation.z = Math.PI / 2; c.rotation.y = 0.15 * (i - 1); c.position.set(0, 0.009 + (i === 1 ? 0.016 : 0), dz * 1.5); c.castShadow = true; g.add(c); }); }
    { const g = grp('cane', NX.cane);   /* a piece of sugarcane split along its length: inside, red with white bands (লাল পচা) */
      const rind = canvasTex(64, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, '#4a2f52'); g2.addColorStop(0.5, '#6e4a78'); g2.addColorStop(1, '#4a2f52'); c.fillStyle = g2; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 170) { c.fillStyle = '#c9c08a'; c.fillRect(0, y + 160, w, 10); c.fillStyle = 'rgba(240,240,230,0.35)'; c.fillRect(0, y + 150, w, 8); } });
      const face = canvasTex(512, 128, (c, w, h) => { c.fillStyle = '#efe6cc'; c.fillRect(0, 0, w, h); for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(200,190,150,0.4)`; c.fillRect(0, rnd() * h, w, 1.5); }
        const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(178,34,34,0)'); g2.addColorStop(0.2, 'rgba(178,34,34,0.85)'); g2.addColorStop(0.85, 'rgba(160,30,30,0.9)'); g2.addColorStop(1, 'rgba(160,30,30,0.4)'); c.fillStyle = g2; c.fillRect(0, 20, w, h - 40);
        [110, 250, 380].forEach(x => { c.fillStyle = 'rgba(250,250,240,0.95)'; c.fillRect(x, 24, 22, h - 48); }); for (let x = 0; x < w; x += 128) { c.fillStyle = '#b8ac76'; c.fillRect(x + 120, 0, 8, h); } });
      const half = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 24, 1, false, 0, Math.PI), tm(rind, { roughness: 0.5, side: THREE.DoubleSide })); half.rotation.set(0, 0, Math.PI / 2); half.rotation.x = Math.PI; half.position.y = 0.02; g.add(half);
      const fc = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.04), tm(face, { roughness: 0.8 })); fc.rotation.x = -Math.PI / 2; fc.position.y = 0.0201; g.add(fc); 
      /* a whole piece of cane behind it, so it reads as sugarcane: purple rind, pale rings at the nodes */
      const whole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 24), [tm(rind, { roughness: 0.45 }), mat('#e9dfb8'), mat('#e9dfb8')]); whole.rotation.z = Math.PI / 2; whole.position.set(0.0, 0.02, -0.07); whole.castShadow = true; g.add(whole); }
    /* a cane মোড়া on the floor in front of the table, rotting: dark patches with white mould */
    { const g = I.mora = new THREE.Group(); g.position.set(0.7, 0, N2.TZ + 0.75); G.add(g);
      const wv = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#c79a52'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a6430'; c.lineWidth = 4; for (let x = -h; x < w; x += 16) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + h, h); c.stroke(); c.beginPath(); c.moveTo(x + h, 0); c.lineTo(x, h); c.stroke(); }
        [[90, 170, 60], [300, 90, 50], [420, 190, 40]].forEach(([x, y, r]) => { const g2 = c.createRadialGradient(x, y, 4, x, y, r); g2.addColorStop(0, 'rgba(45,35,25,0.95)'); g2.addColorStop(0.7, 'rgba(70,55,35,0.6)'); g2.addColorStop(1, 'rgba(70,55,35,0)'); c.fillStyle = g2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
          for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(240,240,232,0.8)'; c.beginPath(); c.arc(x + (rnd() - 0.5) * r * 1.2, y + (rnd() - 0.5) * r * 1.2, 2 + rnd() * 3, 0, 7); c.fill(); } }); });
      g.add(lathe([[0.17, 0], [0.13, 0.12], [0.1, 0.23], [0.13, 0.34], [0.17, 0.45], [0.0, 0.45]], tm(wv, { side: THREE.DoubleSide, roughness: 0.8 }), 40));
      const top = new THREE.Mesh(new THREE.CircleGeometry(0.17, 40), tm(wv, { roughness: 0.8 })); top.rotation.x = -Math.PI / 2; top.position.y = 0.451; g.add(top); }
    /* --- things not to share: shirt, comb, cap, sandal --- */
    { const g = grp('shirt', NX.shirt);
      const ct = canvasTex(256, 200, (c, w, h) => { c.fillStyle = '#6f93cf'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(30,50,110,0.45)'; c.lineWidth = 3; for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
        c.fillStyle = '#fff'; c.fillRect(100, 0, 56, 36); c.fillStyle = '#dcdcdc'; [60, 110, 160].forEach(y => { c.beginPath(); c.arc(128, y, 5, 0, 7); c.fill(); }); });
      const sm = mat('#5f82bd'); box(0.22, 0.04, 0.18, [sm, sm, tm(ct, { roughness: 0.9 }), sm, sm, sm], 0, 0.02, 0, g);
      [-1, 1].forEach(k => { const cl2 = box(0.055, 0.012, 0.035, mat('#f4f6fa'), k * 0.03, 0.046, -0.07, g); cl2.rotation.y = k * 0.5; }); }
    { const g = grp('comb', NX.comb, 0.03); const cm = mat('#2b2b33', { roughness: 0.4 });
      box(0.13, 0.006, 0.014, cm, 0, 0.003, -0.016, g); for (let i = 0; i < 26; i++) box(0.0022, 0.005, 0.03, cm, -0.062 + i * 0.005, 0.0025, 0.006, g); g.rotation.y = 0.2; }
    { const g = grp('cap', NX.cap); const cm = mat('#2f5f9e', { roughness: 0.85 });
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.07, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), cm); dome.scale.y = 0.8; dome.castShadow = true; g.add(dome);
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.005, 28, 1, false, -0.9, 1.8), cm); brim.position.set(0, 0.003, 0.045); brim.scale.z = 1.2; g.add(brim); g.rotation.y = 0.5; }
    sandal(grp('sandal', NX.sandal), 0, 0, 0, 1, Math.PI / 2 + 0.2, 'none', [9]);
    /* --- a spray bottle beside a leaf with brown spots --- */
    { const g = grp('spray', NX.spray, -0.1);
      g.add(lathe([[0, 0], [0.032, 0], [0.034, 0.01], [0.034, 0.13], [0.026, 0.155], [0.016, 0.165], [0.016, 0.17]], new THREE.MeshStandardMaterial({ color: '#4fae7a', roughness: 0.3, transparent: true, opacity: 0.9 })));
      const hd = new THREE.Group(); hd.position.y = 0.17; g.add(hd); box(0.026, 0.04, 0.03, mat('#f2f2f2'), 0, 0.02, 0, hd); box(0.05, 0.016, 0.02, mat('#f2f2f2'), 0.03, 0.03, 0, hd); box(0.008, 0.035, 0.016, mat('#e04b3a'), 0.015, 0.0, 0, hd);
      V.mist = new THREE.Group(); V.mist.position.set(0.06, 0.2, 0); g.add(V.mist);
      const mm = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85, depthWrite: false });
      for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(sphG, mm); d.scale.setScalar(0.003 + rnd() * 0.003); d.userData = { a: (rnd() - 0.5) * 0.5, b: (rnd() - 0.5) * 0.4, s: rnd() }; V.mist.add(d); } }
    { const g = grp('leaf', NX.spray + 0.13, 0.05);   /* a potato leaflet with dark blight spots (only the leaf, rule 04) */
      const lt = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.translate(w / 2, h / 2); c.fillStyle = '#4f8f35'; c.beginPath(); c.ellipse(0, 0, 70, 110, 0, 0, 7); c.fill();
        c.strokeStyle = '#8cc46a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 110); c.lineTo(0, -100); c.stroke(); for (let j = -3; j <= 3; j++) { c.beginPath(); c.moveTo(0, j * 25); c.lineTo(55, j * 25 - 30); c.moveTo(0, j * 25); c.lineTo(-55, j * 25 - 30); c.stroke(); }
        c.globalCompositeOperation = 'source-atop'; [[25, -40, 24], [-30, 20, 20], [20, 55, 16]].forEach(([x, y, r]) => { const g2 = c.createRadialGradient(x, y, 2, x, y, r * 1.6); g2.addColorStop(0, '#3a2a1c'); g2.addColorStop(0.6, '#5b4325'); g2.addColorStop(0.75, 'rgba(200,200,90,0.8)'); g2.addColorStop(1, 'rgba(200,200,90,0)'); c.fillStyle = g2; c.fillRect(-w, -h, 2 * w, 2 * h); }); });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.12), tm(lt, { transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.7 })); m.rotation.x = -Math.PI / 2; m.rotation.z = 0.4; m.position.y = 0.004; g.add(m); }
    /* --- tea leaves with red rust (শৈবাল), on a small white plate: two leaves and a bud --- */
    { const g = grp('tea', NX.tea);
      g.add(lathe([[0, 0.002], [0.07, 0.002], [0.085, 0.01], [0.088, 0.011]], mat('#f7f7f4', { roughness: 0.3, side: THREE.DoubleSide })));
      const lt = rust => canvasTex(256, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.translate(w / 2, h / 2); c.fillStyle = '#2f6b2a'; c.beginPath();
        for (let i = 0; i <= 60; i++) { const u = i / 60, y = -230 + u * 460, r = 95 * Math.sin(Math.PI * u) ** 0.8 * (1 + 0.05 * Math.sin(u * 60)); i ? c.lineTo(r, y) : c.moveTo(r, y); }
        for (let i = 60; i >= 0; i--) { const u = i / 60, y = -230 + u * 460, r = 95 * Math.sin(Math.PI * u) ** 0.8 * (1 + 0.05 * Math.sin(u * 60)); c.lineTo(-r, y); } c.closePath(); c.fill();
        c.strokeStyle = '#7fb86a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 230); c.lineTo(0, -225); c.stroke(); for (let j = -3; j <= 3; j++) { c.beginPath(); c.moveTo(0, j * 55); c.quadraticCurveTo(40, j * 55 - 20, 75, j * 55 - 50); c.moveTo(0, j * 55); c.quadraticCurveTo(-40, j * 55 - 20, -75, j * 55 - 50); c.stroke(); }
        if (rust) { c.globalCompositeOperation = 'source-atop'; [[30, -80, 18], [-40, 10, 16], [25, 90, 20], [-20, -150, 12], [45, 30, 12], [-45, 120, 13]].forEach(([x, y, r]) => { const g2 = c.createRadialGradient(x, y, 2, x, y, r); g2.addColorStop(0, '#d9541e'); g2.addColorStop(0.7, '#e9782e'); g2.addColorStop(1, 'rgba(233,120,46,0)'); c.fillStyle = g2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }); } });
      [[-0.02, 0.0, 0.5, true, 0.07], [0.025, 0.01, -0.4, true, 0.065], [0.0, -0.035, 0.0, false, 0.04]].forEach(([x, z, a, r, s]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s * 0.5, s), tm(lt(r), { transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.6 })); m.rotation.x = -Math.PI / 2; m.rotation.z = a; m.position.set(x, 0.006, z); g.add(m); }); }
  }

  /* ---------- additions to video 1's places ---------- */
  /* an ice-cream cup on the city-flat table */
  { const g = V.ice = new THREE.Group(); g.position.set(M3.X - 0.25, M3.TY, M3.TZ + 0.05); scene.add(g);
    const ct = canvasTex(512, 128, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#e9779e'; for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 28, h); c.fillStyle = '#fff'; c.fillRect(150, 30, 210, 70); c.fillStyle = '#b03060'; c.font = '700 54px "Hind Siliguri"'; c.textAlign = 'center'; c.fillText('আইসক্রিম', 255, 84); });
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.06, 32, 1, true), tm(ct, { roughness: 0.5, side: THREE.DoubleSide })); cup.position.y = 0.03; cup.castShadow = true; g.add(cup);
    const sc = new THREE.Mesh(new THREE.SphereGeometry(0.037, 24, 14), mat('#f7c3d2', { roughness: 0.7 })); sc.scale.y = 0.75; sc.position.y = 0.065; g.add(sc);
    const sp = box(0.008, 0.002, 0.06, mat('#f0d9a8'), 0.02, 0.09, 0.0, g); sp.rotation.x = 0.8; }
  /* in the ডোবা: a thick green layer of শৈবাল over the water, and a sack of fish feed on the bank */
  { const at = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#4f8a2c'; c.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${60 + rnd() * 80},${120 + rnd() * 80},${30 + rnd() * 30},${0.4 + rnd() * 0.5})`; c.beginPath(); c.arc(rnd() * w, rnd() * h, 1 + rnd() * 4, 0, 7); c.fill(); }
      for (let i = 0; i < 30; i++) { const x = rnd() * w, y = rnd() * h, g2 = c.createRadialGradient(x, y, 2, x, y, 40); g2.addColorStop(0, 'rgba(150,200,80,0.5)'); g2.addColorStop(1, 'rgba(150,200,80,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } });
    at.wrapS = at.wrapT = THREE.RepeatWrapping; at.repeat.set(4, 4);
    V.algM = new THREE.MeshStandardMaterial({ map: at, roughness: 0.9, transparent: true, opacity: 0, depthWrite: false });
    const a = V.alg = new THREE.Mesh(new THREE.CircleGeometry(M4.PR - 0.14, 64), V.algM); a.rotation.x = -Math.PI / 2; a.position.set(M4.X, M4.WY + 0.012, 0); scene.add(a);
    const g = V.sack = new THREE.Group(); g.position.set(M4.X + 2.3, 0, M4.PR + 0.7); g.rotation.y = -0.4; scene.add(g);
    const st = canvasTex(300, 400, (c, w, h) => { c.fillStyle = '#e9e3cf'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(160,150,120,0.5)'; for (let x = 0; x < w; x += 6) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
      c.fillStyle = '#2f6fb5'; c.fillRect(0, 120, w, 150); c.fillStyle = '#fff'; c.font = '700 64px "Hind Siliguri"'; c.textAlign = 'center'; c.fillText('মাছের', w / 2, 185); c.fillText('খাবার', w / 2, 255); });
    const sk = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.2, 6, 6, 2), tm(st, { roughness: 0.95 })); const p = sk.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x * (1 - 0.15 * (y / 0.28) ** 2), y, z * (1 + 0.6 * (1 - (x / 0.21) ** 2) * (1 - (y / 0.28) ** 2))); }
    sk.geometry.computeVertexNormals(); sk.position.y = 0.28; sk.castShadow = true; g.add(sk); }

  [V.room, V.tab, V.ice, V.alg, V.sack].forEach(g => g.visible = false);
};

/* o.v72 = { room: {t (seconds, for the rain), day 1..9, mould 0..1, lid 0..1 (0 shut, 1 lifted off), act (show the নিজে করো things)},
             tab: {rise 0..1 (dough), spray 0..1 (mist), show [item keys] (default all)}, ice: true, alg: 0..1, sack: true } */
frameV3 = function (o) {
  _f72(o);
  const V = V72, q = o.v72 || {};
  V.room.visible = !!q.room; V.tab.visible = !!q.tab; V.ice.visible = !!q.ice; V.sack.visible = !!q.sack;
  V.alg.visible = (q.alg || 0) > 0; V.algM.opacity = 0.95 * cl(q.alg || 0);
  const grow = (key, m) => V.moulds.forEach(d => { if (d.key !== key) return; const s = cl((m - d.t0) / 0.45); d.g.visible = s > 0.01; d.g.scale.setScalar(Math.max(0.01, ease(s))); d.heads.visible = s > 0.75; });
  if (q.room) { const r = q.room;
    V.rainT.offset.y = ((r.t || 0) * 1.6) % 1;
    V.calM.map = V.calT[Math.max(0, Math.min(8, (r.day || 1) - 1))]; V.calM.needsUpdate = true;
    grow('room', r.mould || 0);
    const l = cl(r.lid || 0); V.lid.position.set(0.21 * l, 0.065 * (1 - l) + 0.005 * l + 0.1 * Math.sin(Math.PI * l), 0.04 * l);
    V.act.visible = !!r.act; }
  if (q.tab) { const tb = q.tab; grow('tab', 1);
    const want = tb.show; Object.entries(V.items).forEach(([kk, m]) => m.visible = !want || want.includes(kk));
    const rs = cl(tb.rise === undefined ? 0 : tb.rise); V.dough.scale.set(0.8 + 0.2 * rs, 0.45 + 0.75 * rs, 0.8 + 0.2 * rs);
    const sp = tb.spray || 0; V.mist.visible = sp > 0; V.mist.children.forEach(d => { const u = (d.userData.s + sp * 3) % 1; d.position.set(u * 0.16, -u * 0.1 + d.userData.b * u * 0.12, d.userData.a * u * 0.15); }); }
};

/* cameras of this video */
const CV72 = {
  /* the room from the middle of the back of the room, level (rule 06) */
  rWide: () => ({ pos: [N1.X - 0.1, 1.45, 1.5], look: [N1.X - 0.1, 1.05, -1.4], fov: 52, level: true }),
  rBox: (d = 0.5, y = 0.3) => ({ pos: [N1.X + 0.5, N1.TY + y, N1.TZ + 0.02 + d], look: [N1.X + 0.5, N1.TY + 0.03, N1.TZ + 0.02], fov: 34, near: 0.02 }),
  rTop: (h = 0.3) => ({ pos: [N1.X + 0.5, N1.TY + h, N1.TZ + 0.021], look: [N1.X + 0.5, N1.TY, N1.TZ + 0.02], fov: 40, up: [0, 0, -1], near: 0.02 }),
  rSandal: (d = 0.38, y = 0.46) => ({ pos: [N1.X + N1.AX + 0.03, y, -N1.D / 2 + 0.52 + d], look: [N1.X + N1.AX, 0.02, -N1.D / 2 + 0.52], fov: 36, near: 0.02 }),
  rCal: () => ({ pos: [N1.X - 0.25, 1.5, -0.3], look: [N1.X - 0.25, 1.52, -N1.D / 2], fov: 36, level: true }),
  rDesk: (d = 0.8, y = 0.55) => ({ pos: [N1.X + 0.75, N1.TY + y, N1.TZ + d], look: [N1.X + 0.75, N1.TY + 0.02, N1.TZ], fov: 44, near: 0.02 }),
  /* the long table */
  tWide: (x = 0, d = 2.2, y = 1.0, fov = 48) => ({ pos: [N2.X + x, N2.TY + y, N2.TZ + d], look: [N2.X + x, N2.TY + 0.05, N2.TZ], fov, level: true }),
  tAt: (x, d = 0.45, y = 0.25, fov = 36) => ({ pos: [N2.X + x, N2.TY + y, N2.TZ + d], look: [N2.X + x, N2.TY + 0.03, N2.TZ], fov, near: 0.02 }),
  mora: (d = 1.1) => ({ pos: [N2.X + 0.7, 0.75, N2.TZ + 0.75 + d], look: [N2.X + 0.7, 0.25, N2.TZ + 0.75], fov: 38 }),
  ice: (d = 0.45) => ({ pos: [M3.X - 0.25, M3.TY + 0.28, M3.TZ + 0.05 + d], look: [M3.X - 0.25, M3.TY + 0.05, M3.TZ + 0.05], fov: 34, near: 0.02 }),
  /* a table thing's point on screen: x table-local, h above the table */
  tP: (x, h = 0.05, z = 0) => [N2.X + x, N2.TY + h, N2.TZ + z]
};
