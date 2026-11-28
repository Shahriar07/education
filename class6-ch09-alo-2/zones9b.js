/* Chapter 9, video 2 (reflection): places and objects added to the 3D world through the same hooks as zones9.js
   (buildV3 once, frameV3 every frame). Units: metres. Every place is hidden unless a frame asks for it.

   FM    x 9900  fig 9.6: a room (floor, three walls, ceiling 2.8 m) with a mirror lying face up on the floor; a torch
                 held in your right hand (3D grip hand) shines on the mirror; the reflected light makes a spot on the ceiling.

   The law of reflection everywhere: incoming direction d, surface normal n, outgoing r = d - 2 (d.n) n. For the floor
   mirror n = (0, 1, 0): a ray coming in at angle th from the normal (in the x-y plane, from -x) goes out at th on the
   other side, and meets the ceiling H above the mirror at H tan th from the point below it. */

const FM = {
  X: 9900, W: 5.6, D: 5.2, H: 2.8, Z0: -3.0,           // room: x -W/2..W/2 (local), back wall at z = Z0, front open at z = Z0 + D
  MIR: { x: -0.7, z: -1.0, w: 0.40, d: 0.30, t: 0.012 }, // the mirror lies on the floor, its glass facing up; w along x
  TORCH_L: 1.0,                                         // the lens is 1.0 m from the mirror point along the beam
  HALF: 7,                                              // half-angle of the torch beam (degrees), as in video 1
  SHOULDER: [-1.62, 1.30, -0.62],                       // your right shoulder (you stand to the left of the mirror, a little in front)
  EYE: [-1.70, 1.58, -0.70],
};
const fmPt = (x, y, z) => [FM.X + x, y, z];
/* the geometry of fig 9.6 for an angle of incidence th (degrees): mirror point M, lens L, ceiling hit C, spot radius */
function fmRay(th) {
  const a = th * Math.PI / 180, M = fmPt(FM.MIR.x, FM.MIR.t, FM.MIR.z);
  const d = [Math.sin(a), -Math.cos(a), 0];                         // incoming: from the upper left, down to the mirror
  const r = [d[0], -d[1], d[2]];                                    // r = d - 2 (d.n) n with n = (0, 1, 0)
  const L = [M[0] - d[0] * FM.TORCH_L, M[1] - d[1] * FM.TORCH_L, M[2]];
  const up = FM.H - M[1], k = up / r[1], C = [M[0] + r[0] * k, FM.H, M[2]];
  const path = FM.TORCH_L + k, rad = path * Math.tan(FM.HALF * Math.PI / 180);
  return { a, d, r, M, L, C, rad, spotX: C[0] - M[0] };
}

let V9B = null;
const _b9b = buildV3, _f9b = frameV3;
buildV3 = function (k) {
  _b9b(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const rnd = (() => { let a = 7; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  const G = new THREE.Group(); G.position.set(FM.X, 0, 0); scene.add(G); G.visible = false;
  /* room: wooden floor, plastered walls, a white ceiling */
  const floorT = canvasTex(1024, 1024, c => { for (let i = 0; i < 16; i++) { const v = 150 + Math.floor(rnd() * 26); c.fillStyle = `rgb(${v},${Math.round(v * 0.7)},${Math.round(v * 0.46)})`; c.fillRect(0, i * 64, 1024, 64);
    for (let j = 0; j < 30; j++) { c.strokeStyle = `rgba(70,40,15,${0.06 + rnd() * 0.1})`; c.lineWidth = 1; const y = i * 64 + rnd() * 64; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(300, y + 3, 700, y - 3, 1024, y); c.stroke(); }
    c.fillStyle = 'rgba(40,22,8,.5)'; c.fillRect(0, i * 64, 1024, 2); } });
  floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(2, 2);
  const wallT = (base) => canvasTex(512, 512, c => { c.fillStyle = base; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 2200; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '120,100,70' : '255,255,245'},${0.03 + rnd() * 0.04})`; c.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 3, 2 + rnd() * 3); } });
  const zc = FM.Z0 + FM.D / 2;
  const plane = (w, h, m, pos, rot) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(...pos); q.rotation.set(...rot); q.receiveShadow = true; G.add(q); return q; };
  plane(FM.W, FM.D, new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.8 }), [0, 0, zc], [-Math.PI / 2, 0, 0]);
  plane(FM.W, FM.D, new THREE.MeshStandardMaterial({ color: '#f4f1ea', roughness: 0.95 }), [0, FM.H, zc], [Math.PI / 2, 0, 0]);
  plane(FM.W, FM.H, new THREE.MeshStandardMaterial({ map: wallT('#e6dcc6'), roughness: 0.95 }), [0, FM.H / 2, FM.Z0], [0, 0, 0]);
  plane(FM.D, FM.H, new THREE.MeshStandardMaterial({ map: wallT('#dcd0b6'), roughness: 0.95 }), [-FM.W / 2, FM.H / 2, zc], [0, Math.PI / 2, 0]);
  plane(FM.D, FM.H, new THREE.MeshStandardMaterial({ map: wallT('#dcd0b6'), roughness: 0.95 }), [FM.W / 2, FM.H / 2, zc], [0, -Math.PI / 2, 0]);
  /* skirting and the cornice lines that make the room's corners read, as in the textbook drawing */
  const trim = mat('#8a6a48', { roughness: 0.7 });
  box(FM.W, 0.08, 0.015, trim, 0, 0.04, FM.Z0 + 0.008, G); box(0.015, 0.08, FM.D, trim, -FM.W / 2 + 0.008, 0.04, zc, G); box(0.015, 0.08, FM.D, trim, FM.W / 2 - 0.008, 0.04, zc, G);
  const cor = mat('#d8d2c4', { roughness: 0.9 });
  box(FM.W, 0.05, 0.04, cor, 0, FM.H - 0.025, FM.Z0 + 0.02, G); box(0.04, 0.05, FM.D, cor, -FM.W / 2 + 0.02, FM.H - 0.025, zc, G); box(0.04, 0.05, FM.D, cor, FM.W / 2 - 0.02, FM.H - 0.025, zc, G);
  /* the mirror: a plain glass mirror in a thin wooden frame, lying face up; the glass shows a pale reflection of the ceiling */
  const mirG = new THREE.Group(); mirG.position.set(FM.MIR.x, 0, FM.MIR.z); G.add(mirG);
  const fr = mat('#6b4a2c', { roughness: 0.6 }), m = FM.MIR;
  box(m.w + 0.03, m.t, m.d + 0.03, fr, 0, m.t / 2, 0, mirG);
  const glassT = canvasTex(512, 384, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#eef3f6'); g.addColorStop(0.5, '#c9d6de'); g.addColorStop(1, '#e3ebef'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(w * 0.15, 0); c.lineTo(w * 0.32, 0); c.lineTo(w * 0.12, h); c.lineTo(0, h); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(w * 0.42, 0); c.lineTo(w * 0.48, 0); c.lineTo(w * 0.28, h); c.lineTo(w * 0.22, h); c.closePath(); c.fill(); });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(m.w, m.d), new THREE.MeshStandardMaterial({ map: glassT, roughness: 0.08, metalness: 0.25, emissive: '#9fb2bd', emissiveIntensity: 0.35 }));
  glass.rotation.x = -Math.PI / 2; glass.position.y = m.t + 0.0015; mirG.add(glass);
  /* the torch (axis = its local +x, lens at +0.1305), as in video 1 */
  const tor = new THREE.Group(); G.add(tor);
  { const body = cyl(0.017, 0.017, 0.16, mat('#2b2f36', { roughness: 0.4, metalness: 0.3 }), 0, 0, 0, tor, 20); body.rotation.z = Math.PI / 2; const hd2 = cyl(0.027, 0.018, 0.05, mat('#c9ced2', { metalness: 0.8, roughness: 0.25 }), 0.105, 0, 0, tor, 24); hd2.rotation.z = -Math.PI / 2;
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.025, 24), new THREE.MeshBasicMaterial({ color: '#fffbe6' })); lens.rotation.y = Math.PI / 2; lens.position.x = 0.1305; tor.add(lens); box(0.02, 0.006, 0.012, mat('#c0392b'), 0, 0.018, 0, tor, false); }
  /* light: two tubes (in, out) as rays, a soft beam cone, a bright point on the mirror, a spot on the ceiling */
  const rayM = () => new THREE.MeshBasicMaterial({ color: '#FFC83D' });
  const tubes = [0, 1].map(() => { const q = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 16), rayM()); q.visible = false; scene.add(q); return q; });
  const glowT = canvasTex(256, 256, (c, w, h) => { const gr = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,250,225,0.95)'); gr.addColorStop(0.35, 'rgba(255,238,190,0.6)'); gr.addColorStop(1, 'rgba(255,230,170,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  const spot = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); spot.rotation.x = Math.PI / 2; scene.add(spot);
  const mspot = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshBasicMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); mspot.rotation.x = -Math.PI / 2; scene.add(mspot);
  /* a soft light in the room so the walls read at night (rule 06: a soft light inside closed spaces) */
  const roomL = new THREE.PointLight('#fff1dc', 1.1, 10, 1.2); roomL.position.set(0.9, 2.4, 0.4); G.add(roomL);
  const ceilL = new THREE.PointLight('#fff4d6', 0, 3.5, 2); scene.add(ceilL);
  V9B = { scene, G, tor, tubes, spot, mspot, roomL, ceilL };
};

function _tube9b(m, a, b, r) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length();
  if (len < 1e-4) { m.visible = false; return; }
  m.visible = true; m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.scale.set(r, len, r);
}

/* o.fm = {th (deg), inP 0..1 (the incoming ray drawn so far), outP 0..1 (the reflected ray), spot 0..1, torch (default true)}
   o.hands = 3D hands placed by coordinates (science-video-template/hand/hands3d.js) */
frameV3 = function (o) {
  _f9b(o);
  HANDS3D.place(V9B.scene, o.hands || []);
  const f = o.fm, Q = V9B; Q.G.visible = !!f; Q.tor.visible = !!f && f.torch !== false;
  Q.tubes.forEach(m => m.visible = false); Q.spot.visible = Q.mspot.visible = false; Q.ceilL.intensity = 0;
  if (!f) return;
  const R = fmRay(f.th), inP = cl(f.inP === undefined ? 1 : f.inP), outP = cl(f.outP === undefined ? 1 : f.outP), rr = f.rayR || 0.011;
  /* the torch: its local +x along d, the lens at L */
  const dv = new THREE.Vector3(...R.d); Q.tor.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dv);
  const lensOff = dv.clone().multiplyScalar(0.1305); Q.tor.position.set(R.L[0] - FM.X - lensOff.x, R.L[1] - lensOff.y, R.L[2] - lensOff.z);
  if (inP > 0) _tube9b(Q.tubes[0], R.L, R.L.map((v, i) => v + (R.M[i] - v) * inP), rr);
  if (inP >= 1 && outP > 0) _tube9b(Q.tubes[1], R.M, R.M.map((v, i) => v + (R.C[i] - v) * outP), rr);
  Q.mspot.visible = inP >= 1; if (Q.mspot.visible) { Q.mspot.position.set(R.M[0], R.M[1] + 0.003, R.M[2]); Q.mspot.scale.setScalar(0.05); }
  const sp = cl(f.spot === undefined ? (outP >= 1 ? 1 : 0) : f.spot);
  Q.spot.visible = sp > 0; if (sp > 0) { Q.spot.position.set(R.C[0], FM.H - 0.004, R.C[2]); Q.spot.scale.set(R.rad / Math.cos(R.a), R.rad, 1); Q.spot.material.opacity = sp; Q.ceilL.position.set(R.C[0], FM.H - 0.35, R.C[2]); Q.ceilL.intensity = 0.35 * sp; }
  FM.R = R;
};

/* your right hand holding the torch: a power grip round the body, 4 cm behind its middle, the forearm towards your shoulder */
function fmHand(th) {
  const R = fmRay(th), at = R.L.map((v, i) => v - R.d[i] * 0.125);
  return { n: 'grip', at, rod: R.d, toward: fmPt(...FM.SHOULDER) };
}
const C9B = {
  /* fig 9.6: the room seen from its open front, a little raised, the mirror, your hand and the ceiling spot in the left part
     of the picture (the right part holds the fig 9.7 diagram) */
  fmSide: () => ({ pos: [FM.X + 1.38, 1.26, 1.85], look: [FM.X + 1.38, 1.26, -1.0], fov: 68 }),   // 2.8 m of room height in about 785 px, the scene centred at x ≈ 520 px
  fmCenter: () => ({ pos: [FM.X - 0.1, 1.4, 2.15], look: [FM.X - 0.2, 1.35, -1.0], fov: 66 }),   // the mirror, your hand and the ceiling, centred
  fmMid: () => ({ pos: [FM.X - 0.45, 1.35, 1.75], look: [FM.X - 0.3, 1.3, -1.0], fov: 60 }),   // the room alone, the mirror a little left of centre
  fmWide: () => ({ pos: [FM.X + 0.2, 1.6, 2.6], look: [FM.X - 0.1, 1.3, -1.0], fov: 60 }),
};

/* ---------------- 2D: fig 9.7 (the angles), drawn beside the 3D room and driven by the same angle ----------------
   Colours (plan): light yellow, normal white dashed, angle of incidence sky blue, angle of reflection pink.
   Phone rule (07): every word at least 56 px, every line at least 6 px. */
const COL9B = { inc: '#4FC3F7', ref: '#FF6FAE', light: '#FFC83D', normal: '#ffffff', mirror: '#dfe9ee' };
/* big diagram text (centred on x, y), optionally on two lines */
function t9b(x, y, s, c = '#fff', o = 1, size = 56, w = 700) {
  if (o <= 0) return '';
  return `<div class="abs" style="left:${F(x - 300)}px;width:600px;top:${F(y)}px;transform:translateY(-50%);text-align:center;opacity:${cl(o).toFixed(2)};color:${c};font-weight:${w};font-size:${size}px;line-height:1.15;text-shadow:0 3px 0 rgba(0,0,0,.45)">${s}</div>`;
}
/* a ray with an arrow head half way (screen points), drawn up to fraction p */
function ray9b(x1, y1, x2, y2, p, c = COL9B.light, w = 9, o = 1) {
  if (p <= 0 || o <= 0) return '';
  const ex = x1 + (x2 - x1) * cl(p), ey = y1 + (y2 - y1) * cl(p), a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1) * cl(p);
  let s = `<g opacity="${cl(o).toFixed(2)}"><line x1="${F(x1)}" y1="${F(y1)}" x2="${F(ex)}" y2="${F(ey)}" stroke="#0f1b3d" stroke-width="${w + 8}" stroke-linecap="round"/><line x1="${F(x1)}" y1="${F(y1)}" x2="${F(ex)}" y2="${F(ey)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  if (L > 120) { const mx = x1 + Math.cos(a) * L * 0.55, my = y1 + Math.sin(a) * L * 0.55; s += `<g transform="translate(${F(mx)},${F(my)}) rotate(${F(a * 180 / Math.PI)})"><polygon points="22,0 -18,-20 -18,20" fill="${c}" stroke="#0f1b3d" stroke-width="4"/></g>`; }
  return s + '</g>';
}
/* an angle wedge at (x, y) from the normal (straight up) to a direction a0 (radians from up, + = to the right) */
function arc9b(x, y, r, a0, c, o = 1) {
  if (o <= 0 || Math.abs(a0) < 0.01) return '';
  const ex = x + r * Math.sin(a0), ey = y - r * Math.cos(a0), sw = a0 > 0 ? 1 : 0;
  return `<path d="M${F(x)} ${F(y)} L${F(x)} ${F(y - r)} A${r} ${r} 0 0 ${sw} ${F(ex)} ${F(ey)} Z" fill="${c}" fill-opacity="${(0.3 * cl(o)).toFixed(2)}" stroke="${c}" stroke-width="8" stroke-linejoin="round" opacity="${cl(o).toFixed(2)}"/>`;
}
/* fig 9.7 in a navy panel on the right. q = {th (deg), panel, inP, outP, normal, angI (0..1 sweep), angR, valI, valR (shown
   values, deg), labN, labI, labR (opacities), ask (0..1: "?" at the reflected angle), eq: [term1, eq, term2] opacities, dim} */
function fig97(q) {
  const X0 = 1080, Y0 = 160, W = 790, H = 690, O = [1475, 760], Lr = 400, R = 130, th = q.th * Math.PI / 180, dim = q.dim || 0;
  let s = '', u = '';
  if (!(q.panel > 0)) return { svg: s, ui: u };
  const op = cl(q.panel), k = v => v * (1 - 0.55 * dim);
  s += `<g opacity="${op.toFixed(2)}"><rect x="${X0}" y="${Y0}" width="${W}" height="${H}" rx="36" fill="rgba(15,27,61,.94)" stroke="#33488c" stroke-width="4"/>`;
  /* the mirror: a silver line with hatching behind it, as in the book */
  s += `<line x1="${O[0] - 330}" y1="${O[1]}" x2="${O[0] + 330}" y2="${O[1]}" stroke="${COL9B.mirror}" stroke-width="10" stroke-linecap="round"/>`;
  for (let x = O[0] - 320; x <= O[0] + 320; x += 32) s += `<line x1="${x}" y1="${O[1] + 8}" x2="${x - 24}" y2="${O[1] + 40}" stroke="#9fb2bd" stroke-width="6" stroke-linecap="round"/>`;
  s += '</g>';
  /* the normal */
  if (q.normal > 0) { const n = cl(q.normal); s += `<line x1="${O[0]}" y1="${O[1]}" x2="${O[0]}" y2="${F(O[1] - 430 * n)}" stroke="${COL9B.normal}" stroke-width="7" stroke-dasharray="20 14" stroke-linecap="round" opacity="${k(op).toFixed(2)}"/>`; }
  /* the angles under the rays */
  s += arc9b(O[0], O[1], R, -th * cl(q.angI || 0), COL9B.inc, k(op) * cl((q.angI || 0) * 4));
  s += arc9b(O[0], O[1], R, th * cl(q.angR || 0), COL9B.ref, k(op) * cl((q.angR || 0) * 4));
  /* the rays: in from the upper left, out to the upper right */
  const inP = q.inP === undefined ? 1 : q.inP, outP = q.outP === undefined ? 1 : q.outP;
  const Si = [O[0] - Lr * Math.sin(th), O[1] - Lr * Math.cos(th)], So = [O[0] + Lr * Math.sin(th), O[1] - Lr * Math.cos(th)];
  s += ray9b(Si[0], Si[1], O[0], O[1], inP, COL9B.light, 10, op);
  if (inP >= 1) s += ray9b(O[0], O[1], So[0], So[1], outP, COL9B.light, 10, op);
  s += `<circle cx="${O[0]}" cy="${O[1]}" r="9" fill="#fff" opacity="${op.toFixed(2)}"/>`;
  /* labels: at least 56 px */
  u += t9b(O[0], O[1] - 475, 'অভিলম্ব', '#fff', k(cl(q.labN || 0)) * op);
  const big = v => `<br><span style="font-size:68px">${BN(Math.round(v))}°</span>`;
  const vI = q.valI === undefined ? '' : big(q.valI);
  const vR = q.valR !== undefined ? big(q.valR) : q.ask > 0 ? `<br><span style="font-size:80px;opacity:${cl(q.ask).toFixed(2)}">?</span>` : '';
  u += t9b(O[0] - 265, O[1] - 175, 'আপতন<br>কোণ' + vI, COL9B.inc, k(cl(q.labI || 0)) * op);
  u += t9b(O[0] + 262, O[1] - 175, 'প্রতিফলন<br>কোণ' + vR, COL9B.ref, k(cl(q.labR || 0)) * op);
  /* the rule, built term by term at the top of the panel */
  const eq = q.eq || [0, 0, 0];
  if (eq[0] > 0) u += `<div class="abs" style="left:${X0}px;width:${W}px;top:${Y0 + 22}px;text-align:center;font-weight:700;font-size:58px;line-height:1.2;text-shadow:0 3px 0 rgba(0,0,0,.45)"><span style="color:${COL9B.inc};opacity:${cl(eq[0]).toFixed(2)}">আপতন কোণ</span> <span style="color:#fff;opacity:${cl(eq[1]).toFixed(2)}">=</span> <span style="color:${COL9B.ref};opacity:${cl(eq[2]).toFixed(2)}">প্রতিফলন কোণ</span></div>`;
  return { svg: s, ui: u };
}
