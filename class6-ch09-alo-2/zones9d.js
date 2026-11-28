/* Chapter 9, video 2, scene 3 (the law of reflection): a wall and a tennis ball (fig 9.5), a hand mirror in the sun in the
   village yard of world3d.js, and a city flat facing a glass building. Same hooks (buildV3 once, frameV3 every frame).

   WL  x 10300  a plastered wall (face z = 0, normal +z) on a packed-earth lane. A taped tennis ball is thrown at the point I
                from 2.2 m away at 15 m/s (a hard throw), horizontally; gravity g = 9.8 m/s² bends its path. At the wall the speed along the
                normal turns round and the speed along the wall stays (an ideal bounce, as the book says: it comes back at the
                angle it was thrown); it then falls to the ground. Shown 14 times slower than real; the return is shown for the same 2.2 m.
   VY  (world3d village yard, x 840): you hold a small hand mirror in the sun; sunlight (the world's sun direction) is
                reflected to the bamboo wall of the house (face z = -6): r = d - 2 (d.n) n, the spot where r meets the wall.
   CT  x 10500  your room in a city flat (floor 3 m up, window in the wall z = 0) and, across the street, a glass building
                (face z = -12). The sun is behind your building, so your window is in the shade; its light reflects off a
                glass pane 12 m up (n = +z: the height angle stays, the direction along z turns round), comes in through your
                window and lands on your floor at z = (h0 - 3) / tan e, h0 = 12 - 12 tan e = the height at your window. */
const WL = { X: 10300, I: [0, 1.1, 0], D: 2.2, V: 15, G: 9.8, R: 0.033, SLOW: 14 };   // a hard throw: 15 m/s
/* the ball's path for a throw at th degrees from the normal (in the ground plane, from the left for th > 0):
   in: from the throw point to I in T = D / V s; out: from I until it reaches the ground. Returns a function of real time s. */
function wlPath(th) {
  const a = th * Math.PI / 180, T = WL.D / WL.V, ux = Math.sin(a), uz = Math.cos(a);   // horizontal unit vector from I back to the thrower
  const y0 = WL.I[1] + 0.5 * WL.G * T * T, vy1 = -WL.G * T;                            // thrown level from y0; at the wall it falls at vy1
  const tOut = Math.min(T, (vy1 + Math.sqrt(vy1 * vy1 + 2 * WL.G * WL.I[1])) / WL.G);   // back the same distance (or to the ground)
  const S0 = [WL.X + WL.I[0] - ux * WL.D, y0, WL.I[2] + uz * WL.D];
  const at = s => {
    if (s <= T) { const k = s; return [S0[0] + ux * WL.V * k, y0 - 0.5 * WL.G * k * k, S0[2] - uz * WL.V * k]; }
    const k = Math.min(s - T, tOut); return [WL.X + WL.I[0] + ux * WL.V * k, WL.I[1] + vy1 * k - 0.5 * WL.G * k * k, WL.I[2] + uz * WL.V * k];
  };
  return { at, T, tOut, total: T + tOut, S0 };
}
/* the hand mirror in the village yard: where it is, and the sun's direction of travel (world3d's default sun) */
const VY = { M: [840 - 1.6, 1.15, -4.5], WALL_Z: -6.0, SUN: [-22, 38, 30], N0: null };
function vyRay(tilt) {
  const s = VY.SUN, l = Math.hypot(...s), d = s.map(v => -v / l);                       // sunlight travels away from the sun
  const want = [0.08, 0.06, -1], wl = Math.hypot(...want), r0 = want.map(v => v / wl);  // the mirror is held to send the light to the wall
  let n = r0.map((v, i) => v - d[i]); const nl = Math.hypot(...n); n = n.map(v => v / nl);
  const t = tilt * Math.PI / 180, c = Math.cos(t), sn = Math.sin(t);                    // tilt: the hand turns the mirror about the vertical
  n = [n[0] * c + n[2] * sn, n[1], -n[0] * sn + n[2] * c];
  const dn = d[0] * n[0] + d[1] * n[1] + d[2] * n[2], r = d.map((v, i) => v - 2 * dn * n[i]);
  const k = (VY.WALL_Z - VY.M[2]) / r[2], W = VY.M.map((v, i) => v + r[i] * k);
  return { d, n, r, W, dist: k };
}
const CT = { X: 10500, FL: 3.0, WIN: { x0: -0.8, x1: 0.8, y0: 3.9, y1: 5.1 }, DEPTH: 6.0, GLASS: { x: 0.0, y: 12, z: -12 } };
function ctRay(e, dx = 0) {
  const a = e * Math.PI / 180, d = [0, -Math.sin(a), -Math.cos(a)],   /* the sun straight behind your building, so the reflected light comes back through your window */ dl = Math.hypot(...d), dd = d.map(v => v / dl);
  const r = [dd[0], dd[1], -dd[2]];                                                    // glass n = +z
  const G = [CT.X + CT.GLASS.x + dx, CT.GLASS.y, CT.GLASS.z], kW = (0 - G[2]) / r[2], Wp = G.map((v, i) => v + r[i] * kW);
  const kF = (CT.FL - G[1]) / r[1], Fp = G.map((v, i) => v + r[i] * kF);
  return { d: dd, r, G, Wp, Fp, through: Wp[1] > CT.WIN.y0 && Wp[1] < CT.WIN.y1 };
}

let V9D = null;
const _b9d = buildV3, _f9d = frameV3;
buildV3 = function (k) {
  _b9d(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const rnd = (() => { let a = 23; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  /* ---- WL: the wall and the ball ---- */
  const W = new THREE.Group(); W.position.set(WL.X, 0, 0); scene.add(W); W.visible = false;
  const plaster = canvasTex(1024, 512, c => { c.fillStyle = '#d9cfbd'; c.fillRect(0, 0, 1024, 512); for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '110,95,70' : '255,255,248'},${0.03 + rnd() * 0.06})`; c.fillRect(rnd() * 1024, rnd() * 512, 2 + rnd() * 4, 2 + rnd() * 4); }
    c.fillStyle = 'rgba(120,100,70,.25)'; c.fillRect(0, 470, 1024, 42); });
  box(4.2, 2.4, 0.25, new THREE.MeshStandardMaterial({ map: plaster, roughness: 0.95 }), 0, 1.2, -0.125, W);
  box(4.3, 0.08, 0.3, mat('#b9ad98'), 0, 2.44, -0.125, W);
  box(9, 0.1, 7, mat('#b99a6a', { roughness: 1 }), 0, -0.05, 2.5, W, false);
  const ballT = canvasTex(256, 128, c => { c.fillStyle = '#d7e84a'; c.fillRect(0, 0, 256, 128); c.fillStyle = '#c62828'; for (let i = 0; i < 5; i++) c.fillRect(0, 10 + i * 24, 256, 11); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(0, 10 + i * 24); c.lineTo(256, 10 + i * 24); c.stroke(); } });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(WL.R, 32, 20), new THREE.MeshStandardMaterial({ map: ballT, roughness: 0.6 })); ball.castShadow = true; scene.add(ball); ball.visible = false;
  /* ---- VY: a small hand mirror (round glass in a red plastic frame, a handle) ---- */
  const HM = new THREE.Group(); scene.add(HM); HM.visible = false;
  { const fr = mat('#c62f3e', { roughness: 0.45 }); const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.012, 40), fr); ring.rotation.x = Math.PI / 2; HM.add(ring);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(0.06, 40), new THREE.MeshStandardMaterial({ color: '#e8f0f4', metalness: 0.6, roughness: 0.05, emissive: '#aab8c0', emissiveIntensity: 0.6 })); gl.position.z = 0.0065; HM.add(gl);
    const hd = cyl(0.012, 0.014, 0.11, fr, 0, -0.12, 0, HM, 16); }
  const sunSpot = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: '#fff7d6', transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(sunSpot); sunSpot.visible = false;
  /* ---- CT: your room and the glass building across the street ---- */
  const C = new THREE.Group(); C.position.set(CT.X, 0, 0); scene.add(C); C.visible = false;
  const wallT = canvasTex(512, 512, c => { c.fillStyle = '#cfe0d2'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '90,120,100' : '255,255,250'},${0.03 + rnd() * 0.05})`; c.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 3, 2 + rnd() * 3); } });
  const wallM = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.95 }), Wn = CT.WIN;   /* pale green painted walls */
  const tileT = canvasTex(512, 512, c => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#d8cbb4' : '#a9876a'; c.fillRect(i * 128, j * 128, 128, 128); } c.strokeStyle = '#6e5a46'; c.lineWidth = 3; for (let k = 0; k <= 512; k += 128) { c.beginPath(); c.moveTo(k, 0); c.lineTo(k, 512); c.stroke(); c.beginPath(); c.moveTo(0, k); c.lineTo(512, k); c.stroke(); } });
  tileT.wrapS = tileT.wrapT = THREE.RepeatWrapping; tileT.repeat.set(6, 4);   /* the floor: 25 cm tiles in two colours, unlike the walls */
  box(6, 0.12, CT.DEPTH, new THREE.MeshStandardMaterial({ map: tileT, roughness: 0.7 }), 0, CT.FL - 0.06, CT.DEPTH / 2, C);          // floor (tiles)
  box(6, 0.12, CT.DEPTH, new THREE.MeshStandardMaterial({ color: '#f2efe8' }), 0, CT.FL + 2.9, CT.DEPTH / 2, C);                       // ceiling
  box(6, Wn.y0 - CT.FL, 0.2, wallM, 0, (Wn.y0 + CT.FL) / 2, -0.1, C);                                                                    // the window wall, below,
  box(6, CT.FL + 2.9 - Wn.y1, 0.2, wallM, 0, (Wn.y1 + CT.FL + 2.9) / 2, -0.1, C);                                                       // above,
  box(3 + Wn.x0, Wn.y1 - Wn.y0, 0.2, wallM, (-3 + Wn.x0) / 2, (Wn.y0 + Wn.y1) / 2, -0.1, C); box(3 - Wn.x1, Wn.y1 - Wn.y0, 0.2, wallM, (3 + Wn.x1) / 2, (Wn.y0 + Wn.y1) / 2, -0.1, C);   // and beside the opening
  box(0.2, 2.9, CT.DEPTH, wallM, -3, CT.FL + 1.45, CT.DEPTH / 2, C); box(0.2, 2.9, CT.DEPTH, wallM, 3, CT.FL + 1.45, CT.DEPTH / 2, C); box(6, 2.9, 0.2, wallM, 0, CT.FL + 1.45, CT.DEPTH, C);
  [[Wn.x0, Wn.x1, Wn.y0, 'h'], [Wn.x0, Wn.x1, Wn.y1, 'h']].forEach(([a, b, y]) => box(b - a + 0.1, 0.06, 0.24, mat('#5a4632'), (a + b) / 2, y, -0.1, C));
  [Wn.x0, 0, Wn.x1].forEach(x => box(0.06, Wn.y1 - Wn.y0, 0.24, mat('#5a4632'), x, (Wn.y0 + Wn.y1) / 2, -0.1, C));                     // window frame and middle bar
  for (let i = 0; i < 6; i++) box(0.018, Wn.y1 - Wn.y0, 0.018, mat('#3b3b3b', { metalness: 0.6 }), Wn.x0 + 0.25 + i * 0.26, (Wn.y0 + Wn.y1) / 2, -0.15, C, false);   // grill
  box(1.0, 0.04, 0.6, mat('#7a4f2a'), 1.6, CT.FL + 0.74, 1.2, C); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => box(0.04, 0.72, 0.04, mat('#6b4324'), 1.6 + a * 0.46, CT.FL + 0.36, 1.2 + b * 0.26, C));   // a study table
  const roomL = new THREE.PointLight('#ffe9cf', 0.6, 7, 1.4); roomL.position.set(0.5, CT.FL + 2.4, 2.2); C.add(roomL);
  /* the street and the glass building: concrete bands and rows of blue glass panes */
  box(30, 0.1, 14, mat('#4a4d52'), 0, -0.05, -6, C);
  box(14, 16, 0.6, mat('#bfc2c5', { roughness: 0.8 }), 0, 8, -12.3, C);
  const glassM = new THREE.MeshStandardMaterial({ color: '#5d86a8', metalness: 0.7, roughness: 0.1, emissive: '#26445e', emissiveIntensity: 0.5 });
  for (let r = 0; r < 5; r++) for (let q = -3; q <= 3; q++) box(1.5, 2.0, 0.05, glassM, q * 1.9, 2.4 + r * 3.0 + (r >= 3 ? 0.6 : 0), -11.98, C, false);
  const glare = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: '#fffbe8', transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending })); glare.position.set(CT.GLASS.x, CT.GLASS.y, -11.94); glare.scale.setScalar(0.55); C.add(glare);
  const fspot = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: '#fff4cf', transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending })); fspot.rotation.x = -Math.PI / 2; scene.add(fspot); fspot.visible = false;
  V9D = { W, ball, HM, sunSpot, C, fspot, glare };
};
/* o.wl = {ball: [x, y, z] or null, spin}; o.vy = {tilt (deg), on 0..1, hand}; o.ct = {e (deg)} */
frameV3 = function (o) {
  _f9d(o);
  const Q = V9D;
  Q.W.visible = !!o.wl; Q.ball.visible = !!(o.wl && o.wl.ball);
  if (Q.ball.visible) { Q.ball.position.set(...o.wl.ball); Q.ball.rotation.set(o.wl.spin || 0, (o.wl.spin || 0) * 0.6, 0); }
  Q.HM.visible = !!o.vy; Q.sunSpot.visible = false;
  if (o.vy) { const R = vyRay(o.vy.tilt || 0); Q.HM.position.set(...VY.M); Q.HM.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...R.n));
    const on = cl(o.vy.on === undefined ? 1 : o.vy.on); Q.sunSpot.visible = on > 0; Q.sunSpot.position.set(R.W[0], R.W[1], VY.WALL_Z + 0.02); Q.sunSpot.scale.set(0.09, 0.09, 1); Q.sunSpot.material.opacity = 0.95 * on; VY.R = R; }
  Q.C.visible = !!o.ct; Q.fspot.visible = false;
  if (o.ct) { const R = ctRay(o.ct.e); CT.R = R; if (R.through) { Q.fspot.visible = true; Q.fspot.position.set(R.Fp[0], CT.FL + 0.003, R.Fp[2]); Q.fspot.scale.set(0.42, 0.42 / Math.max(0.3, Math.sin(o.ct.e * Math.PI / 180)) * 0.55, 1); } }
};
const C9D = {
  wall: () => ({ pos: [WL.X - 1.1, 3.1, 2.9], look: [WL.X + 0.25, 0.75, 0.75], fov: 46 }),                  // raised three-quarter view from the front left, as fig 9.5; high enough for the angles on the ground to read
  yard: () => ({ pos: [840 - 0.5, 1.6, -3.55], look: [840 - 1.75, 1.25, -6.0], fov: 58 }),                    // behind your shoulder, past the clothesline: the mirror and the house wall
  room: () => ({ pos: [CT.X + 0.25, CT.FL + 2.3, 5.8], look: [CT.X, CT.FL + 0.6, 0.6], fov: 58 }),   // from the middle of the back: the whole window wall, the rays and the floor
  street: () => ({ pos: [CT.X + 4.5, 1.7, -4.2], look: [CT.X - 0.3, 9.5, -12], fov: 58 }),                  // on the street, looking up at the glass building
};
