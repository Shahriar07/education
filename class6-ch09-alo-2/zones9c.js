/* Chapter 9, video 2: the table in the corner of a room (figs 9.4ক and 9.4খ), a pool of light rays for every part, and
   torch helpers. Same hooks as zones9.js (buildV3 once, frameV3 every frame). Units: metres.

   TB  x 10100  a table top at TB.TOP; a back wall (z = TB.WZ) and a side wall (x = TB.X - TB.SX) meet behind it, as the
                two lines of the textbook figure. On it: a new steel থালা (smooth; its flat bottom a plane, n = up) or a
                crumpled sheet of paper (a height field: each point has its own normal, from the slope of the surface).
   Every reflected ray: r = d - 2 (d.n) n. */
const TB = { X: 10100, TOP: 0.76, WZ: -0.45, SX: 0.75, PLATE: { x: 0, z: -0.12, r: 0.14, flat: 0.105 }, PAPER: { x: 0, z: -0.12, w: 0.21, d: 0.15, n: 64 } };
/* the crumpled paper's height above the table (m), a fixed sum of creases and bumps; x, z in the paper's own frame */
function tbPaperH(x, z) {
  const P = TB.PAPER, u = x / P.w + 0.5, v = z / P.d + 0.5;
  if (u < 0 || u > 1 || v < 0 || v > 1) return 0;
  const e = Math.min(1, Math.min(u, 1 - u, v, 1 - v) / 0.08);
  const f = 0.006 * Math.abs(Math.sin(9.1 * u + 3.3 * v)) + 0.005 * Math.abs(Math.sin(5.3 * v - 7.7 * u + 1.2)) + 0.003 * Math.sin(17 * u) * Math.cos(13 * v) + 0.004 * Math.abs(Math.sin(12.5 * v + 2 * u + 0.4));
  return 0.002 + f * (0.4 + 0.6 * e);
}
function tbPaperN(x, z) {
  const h = 0.0008, dx = (tbPaperH(x + h, z) - tbPaperH(x - h, z)) / (2 * h), dz = (tbPaperH(x, z + h) - tbPaperH(x, z - h)) / (2 * h);
  const n = [-dx, 1, -dz], l = Math.hypot(...n); return n.map(v => v / l);
}
/* five parallel rays from the torch, 1.1 cm apart (incoming direction d in the x-y plane, th degrees from the vertical,
   coming from +x), each reflected at the surface it meets. Returns [{L start, M hit, R end of the reflected ray, n}] */
function tbRays(th, kind, len = 0.42, outLen = 0.32) {
  const a = th * Math.PI / 180, d = [-Math.sin(a), -Math.cos(a), 0], out = [];
  const c = kind === 'paper' ? [TB.X + TB.PAPER.x, TB.TOP, TB.PAPER.z] : [TB.X + TB.PLATE.x, TB.TOP + 0.003, TB.PLATE.z];
  for (let i = -2; i <= 2; i++) {
    const off = i * 0.011 / Math.cos(a);                       // the rays meet the table plane 1.1 / cos th cm apart along x
    const aim = [c[0] + off, c[1], c[2]], L = aim.map((v, j) => v - d[j] * len);
    let M, n;
    if (kind === 'paper') {   /* bisect along the ray for the point where it reaches the paper's surface */
      let lo = 0, hi = len * 1.3;
      for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2, p = L.map((v, j) => v + d[j] * m); if (p[1] - TB.TOP > tbPaperH(p[0] - c[0], p[2] - c[2])) lo = m; else hi = m; }
      M = L.map((v, j) => v + d[j] * hi); n = tbPaperN(M[0] - c[0], M[2] - c[2]);
    } else { M = aim.slice(); n = [0, 1, 0]; }
    const dn = d[0] * n[0] + d[1] * n[1] + d[2] * n[2], r = d.map((v, j) => v - 2 * dn * n[j]);
    out.push({ L, M, R: M.map((v, j) => v + r[j] * outLen), n });
  }
  return out;
}
/* a torch, as in video 1: body along its local +x, lens at +0.1305 */
function mkTorch9b(cyl, box, mat, parent) {
  const tor = new THREE.Group(); parent.add(tor);
  const body = cyl(0.017, 0.017, 0.16, mat('#2b2f36', { roughness: 0.4, metalness: 0.3 }), 0, 0, 0, tor, 20); body.rotation.z = Math.PI / 2;
  const hd2 = cyl(0.027, 0.018, 0.05, mat('#c9ced2', { metalness: 0.8, roughness: 0.25 }), 0.105, 0, 0, tor, 24); hd2.rotation.z = -Math.PI / 2;
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.025, 24), new THREE.MeshBasicMaterial({ color: '#fffbe6' })); lens.rotation.y = Math.PI / 2; lens.position.x = 0.1305; tor.add(lens);
  box(0.02, 0.006, 0.012, mat('#c0392b'), 0, 0.018, 0, tor, false);
  return tor;
}
/* place a torch so that its lens centre is at L and it points along d */
function placeTorch9b(tor, L, d) { const dv = new THREE.Vector3(...d).normalize(); tor.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dv); tor.position.set(L[0] - dv.x * 0.1305, L[1] - dv.y * 0.1305, L[2] - dv.z * 0.1305); }
/* the right hand holding a torch whose lens is at L and points along d: a grip round the body, the forearm towards the shoulder */
/* gripX: the forearm runs along the torch, as a torch is really held: the rod points from the lens to the tail, so the
   tail and the arm are on the same side and the light goes out the other way (the user's photo, 2026-11-28); the forearm
   is aimed at a point 0.9 m behind the torch along its axis and a little lower */
function torchHand(L, d) { const back = L.map((v, i) => v - d[i] * 0.9 - (i === 1 ? 0.12 : 0)); return { n: 'gripT', at: L.map((v, i) => v - d[i] * 0.15), rod: d.map(v => -v), toward: back }; }

let V9C = null;
const _b9c = buildV3, _f9c = frameV3;
buildV3 = function (k) {
  _b9c(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const rnd = (() => { let a = 11; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  const G = new THREE.Group(); G.position.set(TB.X, 0, 0); scene.add(G); G.visible = false;
  const wallT = base => canvasTex(512, 512, c => { c.fillStyle = base; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 2200; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '120,100,70' : '255,255,245'},${0.03 + rnd() * 0.04})`; c.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 3, 2 + rnd() * 3); } });
  const wm = new THREE.MeshStandardMaterial({ map: wallT('#e4dccb'), roughness: 0.95 });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(3, 2.6), wm); back.position.set(0.6, 1.3, TB.WZ); back.receiveShadow = true; G.add(back);
  const side = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.6), wm); side.position.set(-TB.SX, 1.3, TB.WZ + 0.8); side.rotation.y = Math.PI / 2; side.receiveShadow = true; G.add(side);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(3, 2), mat('#7a5a3c')); fl.rotation.x = -Math.PI / 2; fl.position.set(0.6, 0, 0.5); G.add(fl);
  /* the table: a wooden top with grain, four legs */
  const grain = canvasTex(1024, 512, c => { c.fillStyle = '#8f5f35'; c.fillRect(0, 0, 1024, 512); for (let i = 0; i < 140; i++) { c.strokeStyle = `rgba(${rnd() < 0.5 ? '60,34,14' : '190,140,90'},${0.06 + rnd() * 0.16})`; c.lineWidth = 0.8 + rnd() * 2.2; const y = rnd() * 512; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(340, y + 8 * (rnd() - 0.5), 680, y + 8 * (rnd() - 0.5), 1024, y); c.stroke(); } });
  const tw = 1.4, td = 0.7, tm = new THREE.MeshStandardMaterial({ map: grain, roughness: 0.65 });
  box(tw, 0.035, td, tm, 0.55, TB.TOP - 0.0175, TB.WZ + td / 2 + 0.01, G);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => box(0.05, TB.TOP - 0.035, 0.05, mat('#6e4526'), 0.55 + a * (tw / 2 - 0.05), (TB.TOP - 0.035) / 2, TB.WZ + td / 2 + 0.01 + b * (td / 2 - 0.05), G));
  /* the new steel থালা: a lathe profile (flat bottom to 0.105 m, a sloping wall to a rolled rim at 0.14 m), polished */
  const pts = [[TB.PLATE.flat, 0.002], [0.12, 0.008], [0.135, 0.017], [0.14, 0.02], [0.142, 0.018], [0.137, 0.014], [0.12, 0.005], [0.105, 0.0], [0, 0]];
  const steel = new THREE.MeshStandardMaterial({ color: '#e8ecef', metalness: 0.55, roughness: 0.2, emissive: '#8a9095', emissiveIntensity: 0.55 });
  const plate = new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), 64), steel); plate.position.set(TB.PLATE.x, TB.TOP, TB.PLATE.z); plate.castShadow = true; plate.receiveShadow = false; G.add(plate);   /* no self-shadow: it drew spokes on the polished bottom */
  const disc = new THREE.Mesh(new THREE.CircleGeometry(TB.PLATE.flat + 0.001, 96), steel); disc.rotation.x = -Math.PI / 2; disc.position.set(TB.PLATE.x, TB.TOP + 0.0021, TB.PLATE.z); G.add(disc); plate.userData.disc = disc;   /* the flat bottom: one smooth disc */
  const hl = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.1, 64), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.18 })); hl.rotation.x = -Math.PI / 2; hl.position.set(TB.PLATE.x, TB.TOP + 0.0025, TB.PLATE.z); G.add(hl);
  /* the crumpled paper: the same height field the rays use */
  const Pp = TB.PAPER, pg = new THREE.PlaneGeometry(Pp.w, Pp.d, Pp.n, Pp.n); pg.rotateX(-Math.PI / 2);
  const pos = pg.attributes.position; for (let i = 0; i < pos.count; i++) pos.setY(i, tbPaperH(pos.getX(i), pos.getZ(i))); pg.computeVertexNormals();
  const paper = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: '#f4f1e8', roughness: 1, side: THREE.DoubleSide })); paper.position.set(Pp.x, TB.TOP, Pp.z); paper.castShadow = paper.receiveShadow = true; G.add(paper);
  const tor = mkTorch9b(cyl, box, mat, scene);
  const roomL = new THREE.PointLight('#fff1dc', 0.9, 6, 1.4); roomL.position.set(0.9, 2.0, 1.0); G.add(roomL);
  const spot = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: '#fff6d8', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending })); spot.rotation.x = -Math.PI / 2; scene.add(spot);
  V9C = { scene, G, plate, hl, paper, tor, spot, pool: [], rayGeo: new THREE.CylinderGeometry(1, 1, 1, 12) };
};
/* a pool of light-ray tubes for any part of this video: o.rays9b = [{a, b, r, c}] (world coordinates) */
function _rays9c(list) {
  const Q = V9C; while (Q.pool.length < list.length) { const m = new THREE.Mesh(Q.rayGeo, new THREE.MeshBasicMaterial({ color: '#FFC83D' })); Q.scene.add(m); Q.pool.push(m); }
  Q.pool.forEach((m, i) => { const q = list[i]; if (!q) { m.visible = false; return; } _tube9b(m, q.a, q.b, q.r || 0.0025); m.material.color.set(q.c || '#FFC83D'); });
}
/* o.tb = {thing: 'plate' | 'paper', th, rays 0..1 (the incoming rays drawn so far), out 0..1 (the reflected rays), torch} */
frameV3 = function (o) {
  _f9c(o);
  const Q = V9C, b = o.tb, list = (o.rays9b || []).slice();
  Q.G.visible = !!b; Q.tor.visible = !!(b && b.torch !== false); Q.spot.visible = false;
  if (b && b.thing === 'none') { Q.plate.visible = Q.hl.visible = Q.plate.userData.disc.visible = Q.paper.visible = false; }   /* the table and walls only */
  else if (b) {
    Q.plate.visible = Q.hl.visible = Q.plate.userData.disc.visible = b.thing === 'plate'; Q.paper.visible = b.thing === 'paper';
    const a = b.th * Math.PI / 180, R = tbRays(b.th, b.thing), d = [-Math.sin(a), -Math.cos(a), 0];
    if (Q.tor.visible) placeTorch9b(Q.tor, R[2].L, d);
    const ip = cl(b.rays === undefined ? 1 : b.rays), op = cl(b.out === undefined ? 1 : b.out);
    R.forEach(q => { if (ip > 0) list.push({ a: q.L, b: q.L.map((v, j) => v + (q.M[j] - v) * ip), r: 0.0022 }); if (ip >= 1 && op > 0) list.push({ a: q.M, b: q.M.map((v, j) => v + (q.R[j] - v) * op), r: 0.0022 }); });
    if (ip >= 1) { Q.spot.visible = true; const c = R[2].M; Q.spot.position.set(c[0], c[1] + 0.002, c[2]); Q.spot.scale.set(0.035, 0.035 * Math.cos(a) + 0.02, 1); }
    TB.R = R;
  }
  _rays9c(list);
};
const C9C = {
  side: () => ({ pos: [TB.X + 0.08, TB.TOP + 0.26, 0.95], look: [TB.X + 0.08, TB.TOP + 0.17, -0.12], fov: 44 }),   // torch, hand, rays and the থালা all in view, a little above eye level
};
