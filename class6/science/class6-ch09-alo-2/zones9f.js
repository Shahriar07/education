/* Chapter 9, video 2, scene 5: the five surfaces (the activity of lessons 4-5) and fig 9.8 (a glass sheet and two candles).
   Same hooks (buildV3 once, frameV3 every frame). Units: metres.

   FS  (on the TB table of zones9c.js) a torch lies on the table pointing -x at an upright surface on a small stand; the
       surface's normal is (1, 0, -1)/√2, so a smooth surface turns the beam to -z, onto the white back wall 0.4 m away
       (r = d - 2 (d.n) n). The brightness of the spot on the wall (shown, never spoken): mirror 0.9, steel plate 0.7,
       plastic plate 0.25, wood 0.1, paper 0.1; a rough surface also sends light off in other directions (short rays).
   GL  x 10900  fig 9.8: a table, a large clear glass sheet standing upright in a wooden holder (its plane x = 0), a lit
       candle 15 cm in front of it (x = +0.15) and an unlit one behind it. A plane surface makes the image of the flame as far
       behind it as the flame is in front (x -> -x); glass reflects only a little, so the image is a faint flame. */
const FS = { X: TB.X + 0.15, Z: -0.05, Y: TB.TOP + 0.08, LENS: [TB.X + 0.6, TB.TOP + 0.08, -0.05], WALL: TB.WZ + 0.002,
  KINDS: { mirror: { b: 0.9, r: 0.05, name: 'আয়না' }, steel: { b: 0.7, r: 0.07, name: 'স্টিলের থালা' }, plastic: { b: 0.25, r: 0.14, name: 'প্লাস্টিকের থালা' }, wood: { b: 0.1, r: 0.2, name: 'কাঠ' }, paper: { b: 0.1, r: 0.2, name: 'কাগজ' } } };
const GL = { X: 10900, TOP: 0.76, D: 0.15, FLAME: 0.1, H: 0.3 };   // the flame's centre 10 cm above the table top; the glass 30 cm tall
let V9F = null;
const _b9f = buildV3, _f9f = frameV3;
buildV3 = function (k) {
  _b9f(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const rnd = (() => { let a = 59; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  /* ---- FS: the five surfaces, each on the same small stand, turned 45° ---- */
  const S = new THREE.Group(); S.position.set(FS.X, TB.TOP, FS.Z); S.rotation.y = 3 * Math.PI / 4; /* its face's normal (sin 135°, 0, cos 135°) = (1, 0, -1)/√2 */ scene.add(S); S.visible = false;
  box(0.12, 0.012, 0.05, mat('#5d4a32'), 0, 0.006, 0, S);
  const surf = {};
  const face = (m, w = 0.15, h = 0.13) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(0, FS.Y - TB.TOP, 0.004); const G = new THREE.Group(); G.add(q); box(w + 0.01, h + 0.01, 0.006, mat('#4a3b2a'), 0, FS.Y - TB.TOP, 0, G); S.add(G); return G; };
  surf.mirror = face(new THREE.MeshStandardMaterial({ color: '#e3ecf0', metalness: 0.8, roughness: 0.05, emissive: '#7d9099', emissiveIntensity: 0.55 }));
  { const G = new THREE.Group(); const d = new THREE.Mesh(new THREE.CircleGeometry(0.08, 48), new THREE.MeshStandardMaterial({ color: '#e8ecef', metalness: 0.6, roughness: 0.18, emissive: '#7d8489', emissiveIntensity: 0.5 })); d.position.set(0, FS.Y - TB.TOP, 0.004); G.add(d);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.005, 8, 48), new THREE.MeshStandardMaterial({ color: '#cfd4d8', metalness: 0.7, roughness: 0.2 })); rim.position.copy(d.position); G.add(rim); S.add(G); surf.steel = G; }
  { const G = new THREE.Group(); const d = new THREE.Mesh(new THREE.CircleGeometry(0.08, 48), new THREE.MeshStandardMaterial({ color: '#3f7fc0', roughness: 0.45 })); d.position.set(0, FS.Y - TB.TOP, 0.004); G.add(d);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.006, 8, 48), new THREE.MeshStandardMaterial({ color: '#346aa1', roughness: 0.45 })); rim.position.copy(d.position); G.add(rim); S.add(G); surf.plastic = G; }
  const woodT = canvasTex(256, 256, c => { c.fillStyle = '#a0703f'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 50; i++) { c.strokeStyle = `rgba(${rnd() < 0.5 ? '70,40,15' : '205,150,95'},${0.1 + rnd() * 0.25})`; c.lineWidth = 1 + rnd() * 2; const y = rnd() * 256; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(90, y + 8 * (rnd() - 0.5), 170, y + 8 * (rnd() - 0.5), 256, y); c.stroke(); } });
  surf.wood = face(new THREE.MeshStandardMaterial({ map: woodT, roughness: 0.85 }));
  surf.paper = face(new THREE.MeshStandardMaterial({ color: '#f6f3ea', roughness: 1 }));
  const tor = mkTorch9b(cyl, box, mat, scene); tor.visible = false;
  const wspot = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: '#fff6d8', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(wspot); wspot.visible = false;
  /* ---- GL: fig 9.8 ---- */
  const G = new THREE.Group(); G.position.set(GL.X, 0, 0); scene.add(G); G.visible = false;
  const tt = canvasTex(1024, 512, c => { c.fillStyle = '#9a6a3c'; c.fillRect(0, 0, 1024, 512); for (let i = 0; i < 120; i++) { c.strokeStyle = `rgba(${rnd() < 0.5 ? '60,34,14' : '200,150,100'},${0.06 + rnd() * 0.15})`; c.lineWidth = 0.8 + rnd() * 2; const y = rnd() * 512; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(340, y + 8 * (rnd() - 0.5), 680, y + 8 * (rnd() - 0.5), 1024, y); c.stroke(); } });
  box(1.2, 0.035, 0.7, new THREE.MeshStandardMaterial({ map: tt, roughness: 0.6 }), 0, GL.TOP - 0.0175, 0, G);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => box(0.045, GL.TOP - 0.035, 0.045, mat('#6e4526'), a * 0.55, (GL.TOP - 0.035) / 2, b * 0.3, G));
  box(4, 0.02, 3, mat('#6b5a48'), 0, -0.01, 0, G);
  box(3, 2.2, 0.05, mat('#d8cfbf', { roughness: 0.95 }), 0, 1.1, -1.4, G);
  /* the glass: a faint blue-green edge, a light tint and a highlight; its holder is a block of wood with a slot */
  box(0.06, 0.035, 0.24, mat('#7a5230'), 0, GL.TOP + 0.0175, 0, G);
  const gm = new THREE.MeshPhysicalMaterial({ color: '#d9eef0', transparent: true, opacity: 0.14, roughness: 0.02, metalness: 0, depthWrite: false, side: THREE.DoubleSide });
  const pane = new THREE.Mesh(new THREE.BoxGeometry(0.006, GL.H, 0.42), gm); pane.position.set(0, GL.TOP + GL.H / 2 + 0.01, 0); G.add(pane);
  const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.007, GL.H, 0.42)), new THREE.LineBasicMaterial({ color: '#8fc4bf', transparent: true, opacity: 0.6 })); edge.position.copy(pane.position); G.add(edge);   /* the glass's green-blue edges only */
  const hl = new THREE.Mesh(new THREE.PlaneGeometry(0.03, GL.H * 0.95), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide })); hl.position.set(0.004, GL.TOP + GL.H / 2 + 0.01, 0.12); hl.rotation.y = Math.PI / 2; hl.rotation.x = 0.25; G.add(hl);
  /* two candles: wax, wick, and (for the lit one) a flame, a glow and a warm light */
  const glowT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,220,140,0.9)'); g.addColorStop(0.3, 'rgba(255,170,70,0.35)'); g.addColorStop(1, 'rgba(255,140,40,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const candle = (lit) => { const C = new THREE.Group(); G.add(C);
    cyl(0.011, 0.011, 0.085, mat('#f4efe2', { roughness: 0.6 }), 0, 0.0425, 0, C, 24); cyl(0.0012, 0.0012, 0.012, mat('#222'), 0, 0.091, 0, C, 6);
    cyl(0.024, 0.028, 0.006, mat('#b8892f', { metalness: 0.7, roughness: 0.35 }), 0, 0.003, 0, C, 24);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffd36b', transparent: true })); fl.scale.set(1, 2.3, 1); fl.position.y = GL.FLAME; C.add(fl);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.0035, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff8e0', transparent: true })); core.scale.set(1, 2, 1); core.position.y = GL.FLAME - 0.002; C.add(core);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); gl.scale.set(0.09, 0.09, 1); gl.position.y = GL.FLAME; C.add(gl);
    [fl, core, gl].forEach(q => q.visible = lit); C.userData = { fl, core, gl }; return C; };
  const A = candle(true), B = candle(false);
  const L = new THREE.PointLight('#ffb35c', 0.9, 2.5, 2); G.add(L);
  /* the image of the flame behind the glass: the same flame, faint (glass reflects only a few per cent) */
  const img = new THREE.Group(); G.add(img);
  { const fl = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffd36b', transparent: true, opacity: 0.55, depthWrite: false })); fl.scale.set(1, 2.3, 1); img.add(fl);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending })); gl.scale.set(0.07, 0.07, 1); img.add(gl); }
  const roomL = new THREE.PointLight('#ffe9cf', 0.35, 5, 1.5); roomL.position.set(0.4, 2, 1.2); G.add(roomL);
  /* a 30 cm ruler lying on the table (cm marks), for 5চ */
  const rt = canvasTex(1024, 96, c => { c.fillStyle = '#f2d16b'; c.fillRect(0, 0, 1024, 96); c.fillStyle = '#1a1a2e'; for (let i = 0; i <= 300; i++) { const x = 12 + i * 3.333; c.fillRect(x, 0, 2, i % 10 ? (i % 5 ? 18 : 28) : 40); } c.font = '700 26px Arial'; c.textAlign = 'center'; for (let i = 0; i <= 30; i += 5) c.fillText(String(i), 12 + i * 33.33, 72); });
  const ruler = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.003, 0.03), [mat('#e2c055'), mat('#e2c055'), new THREE.MeshStandardMaterial({ map: rt, roughness: 0.5 }), mat('#e2c055'), mat('#e2c055'), mat('#e2c055')]); G.add(ruler); ruler.visible = false;
  V9F = { S, surf, tor, wspot, G, A, B, L, img, ruler };
};
/* o.fs = {kind, on 0..1};  o.gl = {a: [x, z] lit candle, b: [x, z] | null unlit candle, img 0..1, ruler: [x0] | null} */
frameV3 = function (o) {
  _f9f(o);
  const Q = V9F, f = o.fs; Q.S.visible = !!f; Q.tor.visible = !!f; Q.wspot.visible = false;
  if (f) {
    Object.keys(Q.surf).forEach(k => Q.surf[k].visible = k === f.kind);
    placeTorch9b(Q.tor, FS.LENS, [-1, 0, 0]);
    const K = FS.KINDS[f.kind], on = cl(f.on === undefined ? 1 : f.on);
    /* the torch lights the surface it shines on (the light that reaches it is what each surface sends back or keeps) */
    const fm = Q.surf[f.kind].children[0].material, glow = { mirror: ['#8fa3ad', 0.55], steel: ['#9aa1a6', 0.6], plastic: ['#2f6cab', 0.55], wood: ['#5a3a1c', 0.5], paper: ['#fff3d6', 0.75] }[f.kind];
    fm.emissive.set(glow[0]); fm.emissiveIntensity = 0.35 + glow[1] * on;
    Q.wspot.visible = on > 0; Q.wspot.position.set(FS.X, FS.Y, FS.WALL); Q.wspot.scale.set(K.r, K.r, 1); Q.wspot.material.opacity = K.b * on;
  }
  const g = o.gl; Q.G.visible = !!g; Q.L.visible = !!g;
  if (g) {
    Q.A.position.set(g.a[0], GL.TOP, g.a[1]); Q.L.position.set(g.a[0], GL.TOP + GL.FLAME + 0.02, g.a[1]);
    const fk = 1 + 0.06 * Math.sin((o.t || 0) * 17) + 0.04 * Math.sin((o.t || 0) * 29 + 1);
    Q.A.userData.fl.scale.set(1, 2.3 * fk, 1);
    Q.B.visible = !!g.b; if (g.b) Q.B.position.set(g.b[0], GL.TOP, g.b[1]);
    Q.img.visible = (g.img || 0) > 0; Q.img.position.set(-g.a[0], GL.TOP + GL.FLAME, g.a[1]); Q.img.children[0].scale.set(1, 2.3 * fk, 1);
    Q.img.children[0].material.opacity = 0.55 * cl(g.img || 0); Q.img.children[1].material.opacity = 0.5 * cl(g.img || 0);
    Q.ruler.visible = !!g.ruler; if (g.ruler) Q.ruler.position.set(g.ruler[0], GL.TOP + 0.0015, g.ruler[1]);
  }
};
/* the light rays of the five-surface activity: the beam to the surface, then a smooth surface's reflected ray to the wall,
   and for a rough one a few short rays scattered from the same point (fixed directions, never random per frame) */
function fsRays(kind, inP, outP) {
  const M = [FS.X, FS.Y, FS.Z], list = [];
  if (inP > 0) list.push({ a: FS.LENS, b: FS.LENS.map((v, i) => v + (M[i] - v) * inP), r: 0.003 });
  if (inP < 1 || outP <= 0) return list;
  const K = FS.KINDS[kind], W = [FS.X, FS.Y, FS.WALL];
  if (K.b >= 0.5) list.push({ a: M, b: M.map((v, i) => v + (W[i] - v) * outP), r: 0.003 });
  if (K.b < 0.8) [[0.5, 0.3, -0.8], [-0.6, 0.2, -0.75], [0.2, -0.5, -0.85], [0.9, 0.35, -0.2], [-0.3, 0.75, -0.6]].forEach(d => { const l = Math.hypot(...d), L = 0.16 * outP; list.push({ a: M, b: M.map((v, i) => v + d[i] / l * L), r: 0.0018, c: '#f4d27a' }); });
  return list;
}
const C9F = {
  fs: () => ({ pos: [TB.X + 0.74, TB.TOP + 0.42, -0.12], look: [TB.X + 0.02, TB.TOP + 0.06, -0.32], fov: 56 }),   // from the torch's side: the face of each surface and the wall spot in view
  gl: () => ({ pos: [GL.X + 0.42, GL.TOP + 0.3, 0.62], look: [GL.X - 0.02, GL.TOP + 0.09, 0], fov: 38 }),
};
