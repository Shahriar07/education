/* Class 8 chapter 5 video 1 (উদ্ভিদে সমন্বয় ও হরমোন): new places and things, through the same hooks (buildV3 / frameV3) as
   the zone files before it. Metres. Every place is shown only when its key is given in o.v85.
   P1 (x 15000) a study room in a city flat with a real grill window in its left wall: a ceiling and solid walls, so sunlight
       comes in only through the window opening (rule 03: a ray shown entering through an opening passes through it). A small
       wooden table by the window holds a clay pot (টব) with a money plant: four vines with heart-shaped variegated leaves.
       Plants (rule 04, my decision 2026-12-12): only the pot, its soil and the vines, never a whole tree.
   The vines are rods whose direction is integrated along their length: a fixed bend (grown before), gravity sag, and the new
   bend of the growing tip towards the light (ট্রপিক চলন), which happens only in the last part of each vine (the growing region).
   Day and night: the sun and the sky light are dimmed for the night, the sky outside turns dark blue. */
const Q85 = {
  RM: { X: 15000, W: 4.0, D: 3.4, H: 2.8, WZ: -0.35, WY0: 0.9, WH: 1.2, WW: 1.1, TX: -1.6, TZ: -0.35, TH: 0.62 },
  SUN_RM: [-30, 14, 4]          /* sunlight for P1: from outside the left wall, about 25 deg above the horizon */
};
/* the direction light travels in P1 (from the sun towards the target), the same as frame() uses: target (lx, 0, -4) */
const LIGHT85 = (() => { const s = Q85.SUN_RM, d = [-s[0], -s[1], -4 - s[2]], n = Math.hypot(...d); return d.map(v => v / n); })();

let V85 = null;
const _b85 = buildV3, _f85 = frameV3;

/* ---------- plant toolkit (shared by every place of this video) ---------- */
const PL85 = (() => {
  const v = (x, y, z) => new THREE.Vector3(x, y, z);
  const sstep = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
  /* a rod (stem, vine, root): direction integrated along its length. curv(s, d) gives the change of direction per metre
     (s = 0 at the base, 1 at the tip). Returns n + 1 points. */
  function rod(p0, d0, L, curv, n = 40) {
    const pts = [p0.clone()], d = d0.clone().normalize(), p = p0.clone(), ds = L / n;
    for (let i = 0; i < n; i++) { const s = (i + 0.5) / n; d.add(curv(s, d).multiplyScalar(ds)).normalize(); p.addScaledVector(d, ds); pts.push(p.clone()); }
    return pts;
  }
  /* the part of a target direction T across the rod's direction d: turning d towards T */
  const toward = (T, d) => T.clone().addScaledVector(d, -T.dot(d));
  /* point and tangent at fraction s along a polyline */
  function at(pts, s) {
    const n = pts.length - 1, f = Math.min(n - 1e-6, Math.max(0, s * n)), i = Math.floor(f), k = f - i;
    const p = pts[i].clone().lerp(pts[i + 1], k), t = pts[i + 1].clone().sub(pts[i]).normalize();
    return { p, t };
  }
  /* a heart-shaped leaf picture (money plant): green with cream-yellow streaks, a pale midrib; transparent outside the blade.
     The stalk joins at canvas (128, 206), the tip at (128, 10). */
  function pothosTex(seed, gold = 0.5) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d');
    let sd = seed; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const outline = () => { g.beginPath(); g.moveTo(128, 206); g.bezierCurveTo(104, 246, 24, 238, 20, 168); g.bezierCurveTo(16, 98, 78, 46, 128, 10);
      g.bezierCurveTo(178, 46, 240, 98, 236, 168); g.bezierCurveTo(232, 238, 152, 246, 128, 206); g.closePath(); };
    outline(); const gr = g.createLinearGradient(0, 230, 0, 10); gr.addColorStop(0, '#2f7a2c'); gr.addColorStop(0.6, '#3d9136'); gr.addColorStop(1, '#4fa443');
    g.fillStyle = gr; g.fill(); g.save(); outline(); g.clip();
    /* streaks of the golden variety run out from the midrib along the side veins */
    for (let i = 0; i < 26; i++) { const y0 = 30 + rnd() * 170, side = rnd() < 0.5 ? -1 : 1, len = 30 + rnd() * 90;
      g.strokeStyle = `rgba(${226 + rnd() * 20 | 0},${212 + rnd() * 25 | 0},${110 + rnd() * 50 | 0},${(0.25 + rnd() * 0.45) * gold})`; g.lineWidth = 2 + rnd() * 7; g.lineCap = 'round';
      g.beginPath(); g.moveTo(128 + side * 3, y0); g.quadraticCurveTo(128 + side * len * 0.5, y0 - 10 - rnd() * 14, 128 + side * len, y0 - 24 - rnd() * 30); g.stroke(); }
    /* side veins, then the midrib */
    g.strokeStyle = 'rgba(200,230,170,0.35)'; g.lineWidth = 2;
    for (let i = 0; i < 7; i++) { const y0 = 50 + i * 22; [-1, 1].forEach(sd2 => { g.beginPath(); g.moveTo(128, y0); g.quadraticCurveTo(128 + sd2 * 50, y0 - 12, 128 + sd2 * (80 - i * 4), y0 - 46); g.stroke(); }); }
    g.strokeStyle = 'rgba(214,236,176,0.85)'; g.lineWidth = 5; g.beginPath(); g.moveTo(128, 206); g.quadraticCurveTo(126, 110, 128, 14); g.stroke();
    /* a soft darker rim */
    g.restore(); outline(); g.strokeStyle = 'rgba(30,70,25,0.7)'; g.lineWidth = 3; g.stroke();
    const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
  }
  /* an oval leaf picture (bean, seedling, twig): k = shape {w: half width, tip: pointedness}, colour c (dark), c2 (light) */
  function ovalTex(c = '#2e7d32', c2 = '#5cab4e', w = 0.36, veins = 6, yellow = 0) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d');
    const half = y => { const v = (236 - y) / 226; return 128 * w * 2 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.8)), 0.85); };
    const outline = () => { g.beginPath(); g.moveTo(128, 236); for (let y = 236; y >= 10; y -= 4) g.lineTo(128 - half(y), y); for (let y = 10; y <= 236; y += 4) g.lineTo(128 + half(y), y); g.closePath(); };
    outline(); const gr = g.createLinearGradient(0, 236, 0, 10); gr.addColorStop(0, c); gr.addColorStop(1, c2); g.fillStyle = gr; g.fill();
    if (yellow > 0) { g.save(); outline(); g.clip(); g.fillStyle = `rgba(222,190,60,${yellow})`; g.fillRect(0, 0, 256, 256); g.fillStyle = `rgba(150,100,30,${yellow * 0.35})`; for (let i = 0; i < 30; i++) g.fillRect(40 + (i * 53) % 170, 30 + (i * 97) % 200, 6, 5); g.restore(); }
    g.strokeStyle = 'rgba(220,240,190,0.55)'; g.lineWidth = 2;
    for (let i = 0; i < veins; i++) { const y0 = 210 - i * (180 / veins); [-1, 1].forEach(s => { g.beginPath(); g.moveTo(128, y0); g.quadraticCurveTo(128 + s * half(y0) * 0.5, y0 - 10, 128 + s * half(y0 - 26) * 0.85, y0 - 30); g.stroke(); }); }
    g.strokeStyle = 'rgba(225,242,195,0.9)'; g.lineWidth = 4; g.beginPath(); g.moveTo(128, 236); g.lineTo(128, 14); g.stroke();
    outline(); g.strokeStyle = 'rgba(20,60,20,0.6)'; g.lineWidth = 2.5; g.stroke();
    const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
  }
  /* a leaf blade: a plane bent like a real leaf (cupped across, arched back along), the stalk joint at the origin, the blade
     along +y, its face along +z. j = the canvas row of the stalk joint (206 for the heart leaf, 236 for the oval). */
  function bladeGeo(L, j = 206, cup = 0.22, arch = 0.18) {
    const geo = new THREE.PlaneGeometry(L, L, 10, 10), p = geo.attributes.position;
    const y0 = L * (0.5 - j / 256);       /* plane y of the joint (canvas row j; canvas top = plane top) */
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) - y0, u = x / L, w = y / L;
      p.setXYZ(i, x, y, L * (cup * u * u * 2 - arch * Math.max(0, w) * Math.max(0, w) - 0.06 * Math.abs(u))); }
    geo.computeVertexNormals(); return geo;
  }
  function leafMat(tex) {
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.48, metalness: 0, side: THREE.DoubleSide, alphaTest: 0.5, transparent: false });
    const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
    return { m, dm };
  }
  function blade(L, LM, j) { const b = new THREE.Mesh(bladeGeo(L, j), LM.m); b.customDepthMaterial = LM.dm; b.castShadow = true; b.receiveShadow = true; return b; }
  /* set an object's frame from three axes (x, y, z must be orthonormal), at position p */
  function frameAt(o, p, x, y, z) { const m = new THREE.Matrix4().makeBasis(x, y, z); o.quaternion.setFromRotationMatrix(m); o.position.copy(p); }
  /* a blade at p, pointing along dir, its face turned as near to n as it can */
  function aimBlade(o, p, dir, n) {
    const y = dir.clone().normalize(), z = n.clone().addScaledVector(y, -n.dot(y)); if (z.lengthSq() < 1e-6) z.set(0, 1, 0).addScaledVector(y, -y.y); z.normalize();
    const x = y.clone().cross(z).normalize(); frameAt(o, p, x, y, z);
  }
  /* a tube through points; old geometry is disposed */
  function setTube(mesh, pts, r, seg = 48, rs = 7) {
    if (mesh.geometry) mesh.geometry.dispose();
    mesh.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, rs, false);
  }
  /* a tapering tube (radius r0 at the base to r1 at the tip) */
  function setTaper(mesh, pts, r0, r1, seg = 40, rs = 7) {
    if (mesh.geometry) mesh.geometry.dispose();
    const curve = new THREE.CatmullRomCurve3(pts), geo = new THREE.TubeGeometry(curve, seg, 1, rs, false), p = geo.attributes.position;
    const fr = curve.computeFrenetFrames(seg, false);
    for (let i = 0; i <= seg; i++) { const c = curve.getPointAt(i / seg), r = r0 + (r1 - r0) * (i / seg);
      for (let j = 0; j <= rs; j++) { const k = i * (rs + 1) + j, a = j / rs * Math.PI * 2, N = fr.normals[i], B = fr.binormals[i];
        p.setXYZ(k, c.x + r * (Math.cos(a) * N.x + Math.sin(a) * B.x), c.y + r * (Math.cos(a) * N.y + Math.sin(a) * B.y), c.z + r * (Math.cos(a) * N.z + Math.sin(a) * B.z)); } }
    geo.computeVertexNormals(); mesh.geometry = geo;
  }
  /* a clay pot (টব): lathe profile in metres, with a rim and a saucer */
  function pot(R = 0.11, H = 0.19, col = '#b8623a') {
    const G = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.92, side: THREE.DoubleSide });
    const prof = [[0, 0.004], [R * 0.66, 0.004], [R * 0.68, 0.012], [R * 0.9, H * 0.82], [R * 0.92, H * 0.82], [R * 1.02, H * 0.86], [R * 1.02, H], [R * 0.94, H], [R * 0.92, H * 0.9], [R * 0.86, H * 0.9]];
    const body = new THREE.Mesh(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 40), m); body.castShadow = body.receiveShadow = true; G.add(body);
    const sau = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.86, R * 0.8, 0.018, 40), m); sau.position.y = 0.009 - 0.004; sau.castShadow = sau.receiveShadow = true; G.add(sau);
    const soil = new THREE.Mesh(new THREE.CircleGeometry(R * 0.88, 40), new THREE.MeshStandardMaterial({ color: '#4a3424', roughness: 1 })); soil.rotation.x = -Math.PI / 2; soil.position.y = H * 0.9 - 0.004; soil.receiveShadow = true; G.add(soil);
    /* a few crumbs on the soil */
    for (let i = 0; i < 14; i++) { const a = i * 2.4, r = R * 0.75 * Math.sqrt((i + 0.5) / 14); const c = new THREE.Mesh(new THREE.SphereGeometry(0.004 + (i % 3) * 0.002, 6, 4), new THREE.MeshStandardMaterial({ color: i % 2 ? '#5b4130' : '#3a281b', roughness: 1 })); c.position.set(r * Math.cos(a), H * 0.9, r * Math.sin(a)); G.add(c); }
    G.userData.soilY = H * 0.9; G.userData.R = R; return G;
  }
  return { v, sstep, rod, toward, at, pothosTex, ovalTex, bladeGeo, leafMat, blade, aimBlade, frameAt, setTube, setTaper, pot };
})();

buildV3 = function (k) {
  _b85(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const V = V85 = {};
  const { v } = PL85;
  V.sun = scene.children.find(o => o.isDirectionalLight); V.hemi = scene.children.find(o => o.isHemisphereLight);
  V.sunI = V.sun ? V.sun.intensity : 1.05; V.hemiI = V.hemi ? V.hemi.intensity : 0.62; V.sky = scene.background; V.scene = scene;
  V.night = new THREE.Color('#0d1633');
  const plane = (w, h, m, parent, x, y, z, rx = 0, ry = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); p.receiveShadow = true; parent.add(p); return p; };
  const tm = (t, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ map: t, roughness: 0.85 }, o));

  /* ---------- P1 the study room with a grill window ---------- */
  {
    const R = Q85.RM, G = V.rm = new THREE.Group(); G.position.x = R.X; scene.add(G);
    const W = R.W, D = R.D, H = R.H, T = 0.12;
    /* floor: off-white mosaic tiles 40 cm with grey chips; walls pale sage paint; a skirting (rule 04: floor and walls differ) */
    const flT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e6e1d6'; g.fillRect(0, 0, w, h); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 900; i++) { g.fillStyle = ['#b9b2a4', '#8f887c', '#ece8df', '#a69a86'][i % 4]; g.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 3); }
      g.strokeStyle = '#a49c8e'; g.lineWidth = 4; g.strokeRect(2, 2, 252, 252); });
    flT.wrapS = flT.wrapT = THREE.RepeatWrapping; flT.repeat.set(W / 0.4, D / 0.4);
    plane(W, D, tm(flT, { roughness: 0.55 }), G, 0, 0, 0, -Math.PI / 2);
    const paint = mat('#f1e8d2', { roughness: 0.95 }), skirt = mat('#9c9484');
    /* front and back walls, right wall, ceiling: solid boxes that cast shadows */
    box(W + 2 * T, H, T, paint, 0, H / 2, -D / 2 - T / 2, G); box(W + 2 * T, H, T, paint, 0, H / 2, D / 2 + T / 2, G);
    box(T, H, D, paint, W / 2 + T / 2, H / 2, 0, G);
    box(W + 2 * T, T, D + 2 * T, mat('#f1efe8'), 0, H + T / 2, 0, G);
    /* left wall with the window opening: four boxes round the hole */
    const zA = R.WZ - R.WW / 2, zB = R.WZ + R.WW / 2, y0 = R.WY0, y1 = R.WY0 + R.WH, xw = -W / 2 - T / 2;
    box(T, y0, D, paint, xw, y0 / 2, 0, G); box(T, H - y1, D, paint, xw, (H + y1) / 2, 0, G);
    box(T, y1 - y0, zA + D / 2, paint, xw, (y0 + y1) / 2, (zA - D / 2) / 2, G); box(T, y1 - y0, D / 2 - zB, paint, xw, (y0 + y1) / 2, (zB + D / 2) / 2, G);
    [[0, -D / 2 + 0.01, W, 0], [0, D / 2 - 0.01, W, 0]].forEach(([x, z, w]) => box(w, 0.08, 0.02, skirt, x, 0.04, z, G));
    box(0.02, 0.08, D, skirt, W / 2 - 0.01, 0.04, 0, G); box(0.02, 0.08, D, skirt, -W / 2 + 0.01, 0.04, 0, G);
    /* the window: a grey aluminium frame in the opening, two sliding glass panes (one pushed behind the other, so half is open),
       and a steel grill inside: square bars every 11 cm and two flat bars across. The glass casts no shadow. */
    const alu = mat('#b9bec4', { metalness: 0.6, roughness: 0.35 }), xf = -W / 2 - 0.035;
    box(0.06, 0.04, R.WW, alu, xf, y0 + 0.02, R.WZ, G); box(0.06, 0.04, R.WW, alu, xf, y1 - 0.02, R.WZ, G);
    box(0.06, R.WH, 0.04, alu, xf, (y0 + y1) / 2, zA + 0.02, G); box(0.06, R.WH, 0.04, alu, xf, (y0 + y1) / 2, zB - 0.02, G);
    const glass = new THREE.MeshStandardMaterial({ color: '#cfe6f0', transparent: true, opacity: 0.18, roughness: 0.05, metalness: 0.2 });
    const pw = R.WW / 2 + 0.03;
    [[-0.05, zB - pw / 2 - 0.02], [-0.02, zB - pw / 2 - 0.06 - pw * 0.0]].forEach(([dx, zc], i) => {
      const pg = new THREE.Group(); pg.position.set(xf + dx, (y0 + y1) / 2, zc); G.add(pg);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(pw - 0.04, R.WH - 0.08), glass); gl.rotation.y = Math.PI / 2; gl.castShadow = false; pg.add(gl);
      box(0.03, R.WH - 0.06, 0.025, alu, 0, 0, -pw / 2 + 0.012, pg); box(0.03, R.WH - 0.06, 0.025, alu, 0, 0, pw / 2 - 0.012, pg);
      box(0.03, 0.025, pw, alu, 0, -R.WH / 2 + 0.04, 0, pg); box(0.03, 0.025, pw, alu, 0, R.WH / 2 - 0.04, 0, pg);
      void i; });
    const grill = mat('#3e4347', { metalness: 0.5, roughness: 0.5 }), xg = -W / 2 + 0.03;
    for (let z = zA + 0.06; z < zB - 0.03; z += 0.11) box(0.012, R.WH - 0.02, 0.012, grill, xg, (y0 + y1) / 2, z, G);
    [y0 + 0.35, y0 + 0.82].forEach(y => box(0.015, 0.03, R.WW - 0.02, grill, xg, y, R.WZ, G));
    box(0.015, 0.02, R.WW, grill, xg, y0 + 0.02, R.WZ, G); box(0.015, 0.02, R.WW, grill, xg, y1 - 0.02, R.WZ, G);
    /* a narrow inner ledge under the window */
    box(0.16, 0.03, R.WW + 0.12, mat('#cfc9bb'), -W / 2 + 0.08, y0 - 0.015, R.WZ, G);
    /* outside: a few city buildings across the lane, sunlit on their far side, seen through the window */
    const facT = canvasTex(128, 256, (g, w, h) => { g.fillStyle = '#d8cdb6'; g.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) for (let c = 0; c < 3; c++) { g.fillStyle = (r + c) % 3 ? '#5d6b78' : '#87939e'; g.fillRect(12 + c * 40, 14 + r * 30, 26, 18); g.fillStyle = '#efe7d6'; g.fillRect(10 + c * 40, 33 + r * 30, 30, 3); } });
    [[-9, -3, 6, 14], [-10, 3.5, 7, 18], [-14, -9, 8, 22], [-8.5, 9, 6, 12]].forEach(([x, z, w, h]) => { const t = facT.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 4, h / 6);
      const b = box(4, h, w, tm(t, { roughness: 0.9 }), x, h / 2 - 8, z, G); b.castShadow = false; });
    /* the little wooden table by the window */
    const wood = mat('#8a5b34', { roughness: 0.55 }), woodD = mat('#6b4426', { roughness: 0.6 });
    box(0.5, 0.03, 0.62, wood, R.TX, R.TH - 0.015, R.TZ, G);
    [[-0.21, -0.27], [0.21, -0.27], [-0.21, 0.27], [0.21, 0.27]].forEach(([dx, dz]) => box(0.035, R.TH - 0.03, 0.035, woodD, R.TX + dx, (R.TH - 0.03) / 2, R.TZ + dz, G));
    box(0.46, 0.06, 0.02, woodD, R.TX, R.TH - 0.06, R.TZ - 0.29, G); box(0.46, 0.06, 0.02, woodD, R.TX, R.TH - 0.06, R.TZ + 0.29, G);
    /* the right side of the room: a study table with books, a chair (so the room reads as a room), a wall clock on the front wall */
    box(1.1, 0.03, 0.6, wood, 1.2, 0.74, -1.35, G); [[-0.5, -0.25], [0.5, -0.25], [-0.5, 0.25], [0.5, 0.25]].forEach(([dx, dz]) => box(0.04, 0.72, 0.04, woodD, 1.2 + dx, 0.36, -1.35 + dz, G));
    [['#2f6db0', 0.05], ['#b8432f', 0.04], ['#2e8b57', 0.05], ['#e0b13a', 0.035]].forEach(([c, th], i) => box(0.17, th, 0.24, mat(c, { roughness: 0.7 }), 0.92 + 0.01 * i, 0.755 + [0, 0.05, 0.09, 0.14][i] + th / 2, -1.38, G));
    box(0.45, 0.03, 0.42, woodD, 1.2, 0.45, -0.85, G); box(0.45, 0.5, 0.03, woodD, 1.2, 0.72, -0.63, G);
    [[-0.2, -0.19], [0.2, -0.19], [-0.2, 0.19], [0.2, 0.19]].forEach(([dx, dz]) => box(0.03, 0.45, 0.03, woodD, 1.2 + dx, 0.225, -0.85 + dz, G));
    { const ck = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 40), mat('#f4f1ea')); ck.rotation.x = Math.PI / 2; ck.position.set(0.3, 2.05, -D / 2 + 0.02); G.add(ck);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.012, 8, 40), mat('#7a2e22')); rim.position.set(0.3, 2.05, -D / 2 + 0.035); G.add(rim);
      [[0.09, 0.012, 2.4], [0.12, 0.008, 0.3]].forEach(([l, w, a]) => { const hnd = box(w, l, 0.004, mat('#1a1a2e'), 0, 0, 0, G, false); hnd.geometry.translate(0, l / 2, 0); hnd.position.set(0.3, 2.05, -D / 2 + 0.04); hnd.rotation.z = -a; }); }
    /* the pot and its four vines */
    const P = V.pot = PL85.pot(0.1, 0.18); P.position.set(R.TX, R.TH, R.TZ); G.add(P);
    V.pothosLM = [PL85.leafMat(PL85.pothosTex(11, 0.9)), PL85.leafMat(PL85.pothosTex(29, 0.6))];
    const stemM = new THREE.MeshStandardMaterial({ color: '#6d8f3a', roughness: 0.6 });
    /* each vine, in the pot's own frame at turn 0 (window = −x): base angle on the soil, length, lean, and its sag */
    V.vines = [[200, 0.66, 1], [150, 0.58, 0.85], [250, 0.52, 0.75], [110, 0.46, 0.6], [310, 0.4, 0.5]].map(([a, L, lean], i) => {
      const tube = new THREE.Mesh(new THREE.BufferGeometry(), stemM); tube.castShadow = true; tube.receiveShadow = true; G.add(tube);
      const n = 8, leaves = [];
      for (let j = 0; j < n; j++) { const s = 0.14 + j * 0.11, sz = 0.115 - 0.06 * s * s, lg = new THREE.Group();
        const pet = new THREE.Mesh(new THREE.BufferGeometry(), stemM); pet.castShadow = true; G.add(pet);
        const b = PL85.blade(sz, V.pothosLM[(i + j) % 2], 206); lg.add(b); G.add(lg); leaves.push({ s, sz, g: lg, pet, side: (j + i) % 2 ? 1 : -1 }); }
      return { a: a * Math.PI / 180, L, lean, tube, leaves };
    });
    V.potKey = '';
  }
};

/* the money plant's shape. turn = the pot's turn (radians, about +y); bend = the new bend of the tips back to the window
   (0..1, ট্রপিক চলন over the days); old = the old lean, grown before, fixed in the pot (towards the window at turn 0);
   up = 1 for the wrong picture of ৪খ (the tips grow straight up whatever the light); grow = new length over the days (0..1).
   Each vine is laid out by its direction along its length (s = 0 at the soil, 1 at the tip):
   old shape: in the vertical plane of its lean, at an angle θ(s) from the vertical that grows from the base to the tip (it sags);
   new bend: in the growing tip (the last part of the vine) the direction swings round, on the shortest arc, to the light
   direction L = up and out through the window. From a tip pointing into the room and down, that arc passes through the
   vertical, so the tip rises and curls over towards the window, as a real vine does. */
function pothos85(q) {
  const V = V85, R = Q85.RM, { v, at, sstep, aimBlade, setTaper } = PL85;
  const turn = q.turn || 0, bend = q.bend || 0, old = q.old === undefined ? 1 : q.old, up = q.up || 0, grow = q.grow || 0;
  const key = [turn, bend, old, up, grow].map(x => x.toFixed(4)).join(',');
  V.pot.rotation.y = turn;
  if (key === V.potKey) return; V.potKey = key;
  const c = Math.cos(turn), sn = Math.sin(turn), rotY = p => v(p.x * c + p.z * sn, p.y, -p.x * sn + p.z * c);
  const base0 = v(R.TX, R.TH + V.pot.userData.soilY, R.TZ), UP = v(0, 1, 0);
  const lightTo = v(-LIGHT85[0], -LIGHT85[1], -LIGHT85[2]);
  const slerp = (a, b, k) => { const cs = Math.min(1, Math.max(-1, a.dot(b))), w = Math.acos(cs);
    if (w < 1e-4 || k <= 0) return a.clone(); const s0 = Math.sin((1 - k) * w) / Math.sin(w), s1 = Math.sin(k * w) / Math.sin(w);
    return a.clone().multiplyScalar(s0).addScaledVector(b, s1).normalize(); };
  V.vines.forEach((vn, i) => {
    const r0 = 0.045, out = v(Math.cos(vn.a), 0, Math.sin(vn.a)), b = out.clone().multiplyScalar(r0);
    /* the old lean: towards the window (−x in the pot's frame) with a little of its own side, rotated with the pot */
    const h = rotY(v(-1, 0, 0.5 * out.z).normalize());
    const th0 = (0.2 + 0.12 * vn.lean) * old, th1 = (1.1 + 0.55 * vn.lean) * old;
    /* the light, in the world: towards the sun through the window (−x), each vine keeping a little of its own side */
    const Lw = v(lightTo.x, lightTo.y + 0.15, 0.25 * out.z).normalize();
    const L = vn.L * (1 + 0.22 * grow), n = 44, ds = L / n, pts = [base0.clone().add(rotY(b))], p = pts[0].clone();
    for (let k = 0; k < n; k++) {
      const s = (k + 0.5) / n, th = th0 + (th1 - th0) * Math.pow(s, 1.25);
      let d = v(Math.sin(th) * h.x, Math.cos(th), Math.sin(th) * h.z).normalize();
      /* the growing tip swings to the light in two steps, first up and then over, so it never swings sideways */
      const w = bend * sstep(0.5, 0.74, s * (1 + 0.22 * grow) / (1 + 0.22 * bend));
      if (w > 0) d = w < 0.5 ? slerp(d, UP, 2 * w) : slerp(slerp(d, UP, 1), Lw, 2 * w - 1);
      if (up > 0) d = slerp(d, UP, up * sstep(0.0, 0.35, s));
      p.addScaledVector(d, ds); pts.push(p.clone());
    }
    setTaper(vn.tube, pts, 0.0042, 0.0022);
    vn.leaves.forEach(lf => {
      const { p: pp, t } = at(pts, lf.s), side = t.clone().cross(UP); if (side.lengthSq() < 1e-6) side.set(0, 0, 1); side.normalize().multiplyScalar(lf.side);
      const pd = side.clone().multiplyScalar(0.75).addScaledVector(t, 0.45).add(v(0, 0.35, 0)).normalize(), pl = 0.03 + 0.25 * lf.sz;
      const tip = pp.clone().addScaledVector(pd, pl);
      setTaper(lf.pet, [pp, pp.clone().addScaledVector(pd, pl * 0.5).add(v(0, 0.006, 0)), tip], 0.0018, 0.0014, 6, 5);
      const bd = pd.clone().multiplyScalar(0.7).addScaledVector(t, 0.5).add(v(0, -0.25, 0)).normalize();
      const face = v(0, 0.75, 0).addScaledVector(lightTo, 0.6).normalize();
      aimBlade(lf.g, tip, bd, face);
      lf.g.scale.setScalar(1 + 0.25 * grow * sstep(0.7, 1, lf.s));
    });
    /* where the tip is and where it points (for the labels and arrows of the parts) */
    vn.tipP = pts[n].clone(); vn.tipD = pts[n].clone().sub(pts[n - 4]).normalize();
  });
}

frameV3 = function (o) {
  _f85(o);
  const V = V85, q = o.v85 || {};
  V.rm.visible = !!q.rm;
  /* light: day by default; q.night 0..1 dims the sun and the sky light and darkens the sky */
  const nt = q.night || 0;
  const inRoom = !!q.rm;   /* inside a room with a ceiling the window sun is the main light: stronger sun, softer sky light */
  if (V.sun) V.sun.intensity = V.sunI * (inRoom ? 1.9 : 1) * (1 - nt);
  if (V.hemi) V.hemi.intensity = V.hemiI * (inRoom ? 0.85 : 1) * (1 - 0.78 * nt);
  V.scene.background = nt > 0.5 ? V.night : V.sky;
  if (q.rm) pothos85(q.plant || {});
};

/* cameras of this video */
const CV85 = {
  /* P1 from the middle of the back wall (rule 06), level */
  rmWide: (dx = 0) => ({ pos: [Q85.RM.X + 0.3 + dx, 1.45, 1.55], look: [Q85.RM.X + Q85.RM.TX + 0.1, 1.0, Q85.RM.TZ], fov: 50, level: true }),
  /* the side view: the window wall at the left of the frame, so 'towards the window' is to the left and 'into the room' to the right */
  rmSide: () => { const X = Q85.RM.X + Q85.RM.TX, Z = Q85.RM.TZ; return { pos: [X + 1.05, 1.22, Z + 1.15], look: [X - 0.12, 0.98, Z - 0.05], fov: 42, level: true }; },
  /* the mean place of the vine tips and the way they point, for the labels and arrows of the parts */
  tips: () => { const n = V85.vines.length, p = [0, 0, 0], d = [0, 0, 0]; V85.vines.forEach(v => { p[0] += (v.tipP.x + Q85.RM.X) / n; p[1] += v.tipP.y / n; p[2] += v.tipP.z / n; d[0] += v.tipD.x / n; d[1] += v.tipD.y / n; d[2] += v.tipD.z / n; }); return { p, d }; },
  /* parallel sunrays through the window opening, ending at x (room frame): rule 03, each enters through the opening */
  rays: (ys = [1.16, 1.4, 1.64], z = -0.22, x1 = -1.62) => ys.map(y => { const L = LIGHT85, X0 = Q85.RM.X - Q85.RM.W / 2, k = (x1 + Q85.RM.W / 2) / L[0];
    return [[X0, y, z], [X0 + L[0] * k, y + L[1] * k, z + L[2] * k]]; }),
  /* closer to the pot, from inside the room, a little above it */
  rmPot: (d = 1.0, h = 0.42, a = 0.55, fov = 42) => { const X = Q85.RM.X + Q85.RM.TX, Z = Q85.RM.TZ, y = Q85.RM.TH + 0.25; return { pos: [X + d * Math.cos(a), y + h, Z + d * Math.sin(a)], look: [X - 0.05, y, Z], fov, level: true }; }
};
