/* Chapter 9, video 2, scene 4 (the image in a plane mirror). Same hooks (buildV3 once, frameV3 every frame).

   MR  x 10700  a bedroom with a dressing table against the wall z = 0; the mirror is an opening in that wall. Behind the
                wall stands an exact copy of the room and everything in it, reflected in the plane z = 0 (z -> -z): that is
                what a plane mirror shows. So the image is as far behind the glass as the object is in front of it, the same
                size, and its left and right are exchanged (the clock's numbers read backwards). The wall hides the copy
                except through the mirror. The copy is lit by a mirrored copy of the room's light.
   A table clock stands on the dressing table facing the mirror (so you see its back, and its face in the mirror). */
const MR = { X: 10700, TOP: 0.78, MIRROR: { x0: -0.34, x1: 0.34, y0: 0.81, y1: 1.75 }, ROOM: { w: 4.0, d: 3.4, h: 2.9 }, CLOCK: { x: -0.08, r: 0.075 } };
let V9E = null;
const _b9e = buildV3, _f9e = frameV3;
buildV3 = function (k) {
  _b9e(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const rnd = (() => { let a = 41; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  const G = new THREE.Group(); G.position.set(MR.X, 0, 0); scene.add(G); G.visible = false;
  const Rm = MR.ROOM, Mi = MR.MIRROR;
  /* the room's contents, built twice: once as it is, once reflected in z = 0 */
  const paint = canvasTex(512, 512, c => { c.fillStyle = '#dcd3e6'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 2200; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '110,100,120' : '255,255,255'},${0.03 + rnd() * 0.04})`; c.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 3, 2 + rnd() * 3); } });
  const tiles = canvasTex(512, 512, c => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 205 + Math.floor(rnd() * 14); c.fillStyle = `rgb(${v},${v - 8},${v - 20})`; c.fillRect(i * 128, j * 128, 128, 128); c.strokeStyle = '#9d9283'; c.lineWidth = 3; c.strokeRect(i * 128, j * 128, 128, 128); } });
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(5, 4);
  const clockFace = canvasTex(256, 256, c => { c.fillStyle = '#fffdf6'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.fillStyle = '#1a1a2e'; c.font = '700 44px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
    [[12, 0], [3, 90], [6, 180], [9, 270]].forEach(([n, a]) => { const r = a * Math.PI / 180; c.fillText(String(n), 128 + 92 * Math.sin(r), 128 - 92 * Math.cos(r)); });
    c.strokeStyle = '#1a1a2e'; for (let i = 0; i < 60; i++) { if (i % 15 === 0) continue; const a = i * Math.PI / 30; c.lineWidth = i % 5 ? 2 : 5; c.beginPath(); c.moveTo(128 + 112 * Math.sin(a), 128 - 112 * Math.cos(a)); c.lineTo(128 + (i % 5 ? 105 : 98) * Math.sin(a), 128 - (i % 5 ? 105 : 98) * Math.cos(a)); c.stroke(); } });
  function contents(parent) {
    const R = new THREE.Group(); parent.add(R);
    const plane = (w, h, m, pos, rot) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(...pos); q.rotation.set(...rot); R.add(q); return q; };
    const wm = new THREE.MeshStandardMaterial({ map: paint, roughness: 0.95 });
    plane(Rm.w, Rm.d, new THREE.MeshStandardMaterial({ map: tiles, roughness: 0.6 }), [0, 0, Rm.d / 2], [-Math.PI / 2, 0, 0]);
    plane(Rm.w, Rm.d, new THREE.MeshStandardMaterial({ color: '#f3f0ea' }), [0, Rm.h, Rm.d / 2], [Math.PI / 2, 0, 0]);
    plane(Rm.d, Rm.h, wm, [-Rm.w / 2, Rm.h / 2, Rm.d / 2], [0, Math.PI / 2, 0]); plane(Rm.d, Rm.h, wm, [Rm.w / 2, Rm.h / 2, Rm.d / 2], [0, -Math.PI / 2, 0]);
    plane(Rm.w, Rm.h, wm, [0, Rm.h / 2, Rm.d], [0, Math.PI, 0]);
    /* the far wall (behind you): a door and a calendar, so the reflected room reads as a room */
    box(0.9, 2.05, 0.04, mat('#7b4a26', { roughness: 0.6 }), 1.1, 1.025, Rm.d - 0.03, R); box(0.06, 0.06, 0.05, mat('#c9a43c', { metalness: 0.8 }), 0.75, 1.0, Rm.d - 0.07, R);
    const cal = canvasTex(256, 360, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 360); c.fillStyle = '#c0392b'; c.fillRect(0, 0, 256, 110); c.fillStyle = '#333'; for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) c.fillRect(18 + j * 33, 140 + i * 40, 22, 22); });
    const cq = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.56), new THREE.MeshStandardMaterial({ map: cal })); cq.position.set(-0.9, 1.6, Rm.d - 0.02); cq.rotation.y = Math.PI; R.add(cq);
    /* the dressing table: a wooden top, two drawers, legs; a comb and a small jar on it */
    const wood = mat('#8a5530', { roughness: 0.55 });
    box(1.1, 0.04, 0.45, wood, 0, MR.TOP - 0.02, 0.225, R); box(1.1, 0.16, 0.42, wood, 0, MR.TOP - 0.12, 0.21, R);
    [-0.27, 0.27].forEach(x => { box(0.5, 0.12, 0.01, mat('#734424'), x, MR.TOP - 0.12, 0.425, R); box(0.08, 0.02, 0.02, mat('#c9a43c', { metalness: 0.8 }), x, MR.TOP - 0.12, 0.435, R); });
    [[-0.5, 0.05], [0.5, 0.05], [-0.5, 0.4], [0.5, 0.4]].forEach(([x, z]) => box(0.05, MR.TOP - 0.2, 0.05, wood, x, (MR.TOP - 0.2) / 2, z, R));
    cyl(0.03, 0.035, 0.09, mat('#3f8fb5', { roughness: 0.3 }), 0.33, MR.TOP + 0.045, 0.22, R, 20); box(0.16, 0.012, 0.035, mat('#222'), 0.2, MR.TOP + 0.006, 0.33, R);
    /* the table clock: body, a bezel, the face (towards -z, the mirror), hands, two feet */
    const CL = new THREE.Group(); R.add(CL);
    const body = cyl(MR.CLOCK.r, MR.CLOCK.r, 0.045, mat('#1f6f8b', { roughness: 0.35 }), 0, 0, 0, CL, 40); body.rotation.x = Math.PI / 2;
    const face = new THREE.Mesh(new THREE.CircleGeometry(MR.CLOCK.r - 0.008, 48), new THREE.MeshStandardMaterial({ map: clockFace, roughness: 0.5 })); face.position.z = -0.0235; face.rotation.y = Math.PI; CL.add(face);
    const hand = (L, w, a) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, L, 0.002), mat('#1a1a2e')); q.geometry.translate(0, L / 2, 0); q.position.z = -0.026; q.rotation.z = a; CL.add(q); };
    hand(0.04, 0.006, -Math.PI / 6 * 4); hand(0.058, 0.004, -Math.PI / 6 * 0.6);   // the time, 10 past 4, as seen from the face side
    [-1, 1].forEach(sg => { const f = cyl(0.012, 0.016, 0.03, mat('#1f6f8b'), sg * 0.045, -MR.CLOCK.r - 0.008, 0, CL, 16); });
    const L = new THREE.PointLight('#fff2df', 0.85, 8, 1.3); L.position.set(0.3, Rm.h - 0.3, 1.6); R.add(L);
    return { R, CL };
  }
  const real = contents(G);
  const MG = new THREE.Group(); MG.scale.set(1, 1, -1); G.add(MG);   // the reflected copy (z -> -z)
  const copy = contents(MG);
  /* the mirror wall: everything at z = 0 except the mirror opening; it hides the copy except through the mirror */
  const wm = new THREE.MeshStandardMaterial({ map: paint, roughness: 0.95, side: THREE.DoubleSide });
  const W2 = Rm.w / 2, H = Rm.h;
  const wb = (x0, x1, y0, y1) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), wm); q.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); G.add(q); };
  wb(-W2, Mi.x0, 0, H); wb(Mi.x1, W2, 0, H); wb(Mi.x0, Mi.x1, 0, Mi.y0); wb(Mi.x0, Mi.x1, Mi.y1, H);
  /* the mirror's wooden frame and the glass: a light tint and a diagonal highlight (rule 06: glass is seen) */
  const fr = mat('#6b3d1e', { roughness: 0.5 }), fw = 0.05;
  box(Mi.x1 - Mi.x0 + 2 * fw, fw, 0.03, fr, 0, Mi.y1 + fw / 2, 0.012, G); box(Mi.x1 - Mi.x0 + 2 * fw, fw, 0.03, fr, 0, Mi.y0 - fw / 2, 0.012, G);
  box(fw, Mi.y1 - Mi.y0, 0.03, fr, Mi.x0 - fw / 2, (Mi.y0 + Mi.y1) / 2, 0.012, G); box(fw, Mi.y1 - Mi.y0, 0.03, fr, Mi.x1 + fw / 2, (Mi.y0 + Mi.y1) / 2, 0.012, G);
  const hlT = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.moveTo(w * 0.1, 0); c.lineTo(w * 0.3, 0); c.lineTo(w * 0.05, h); c.lineTo(0, h); c.lineTo(0, h * 0.6); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.09)'; c.beginPath(); c.moveTo(w * 0.42, 0); c.lineTo(w * 0.48, 0); c.lineTo(w * 0.22, h); c.lineTo(w * 0.16, h); c.closePath(); c.fill(); });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(Mi.x1 - Mi.x0, Mi.y1 - Mi.y0), new THREE.MeshBasicMaterial({ map: hlT, color: '#dfeef5', transparent: true, opacity: 1, depthWrite: false }));
  glass.position.set(0, (Mi.y0 + Mi.y1) / 2, 0.002); G.add(glass);
  const tint = new THREE.Mesh(new THREE.PlaneGeometry(Mi.x1 - Mi.x0, Mi.y1 - Mi.y0), new THREE.MeshBasicMaterial({ color: '#bcd6e2', transparent: true, opacity: 0.12, depthWrite: false }));
  tint.position.set(0, (Mi.y0 + Mi.y1) / 2, 0.001); G.add(tint);
  /* the wrong idea of 4ক: a flat picture of the clock stuck on the glass */
  const decalT = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#1f6f8b'; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.drawImage(clockFace.image, 12, 12, 232, 232); });
  const decal = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ map: decalT, transparent: true, opacity: 0.92, depthWrite: false })); decal.scale.set(-1, 1, 1); decal.position.z = 0.004; G.add(decal); decal.visible = false;
  V9E = { G, real, copy, decal };
};
/* o.mr = {clockZ (m in front of the glass), decal: {x, y, r} (world, on the glass) | null} */
frameV3 = function (o) {
  _f9e(o);
  const Q = V9E, m = o.mr; Q.G.visible = !!m;
  if (!m) return;
  const cz = m.clockZ === undefined ? 0.4 : m.clockZ;
  [Q.real, Q.copy].forEach(c => { c.CL.position.set(MR.CLOCK.x, MR.TOP + MR.CLOCK.r + 0.022, cz); c.CL.visible = m.clock !== false; });
  Q.decal.visible = !!m.decal; if (m.decal) { Q.decal.position.set(m.decal.x - MR.X, m.decal.y, 0.004); Q.decal.scale.set(-m.decal.r, m.decal.r, 1); Q.decal.material.opacity = 0.92 * (m.decal.o === undefined ? 1 : m.decal.o); }
};
/* your eyes in front of the dressing table, a little to the right, so the clock does not hide its own image */
const C9E = {
  eye: () => ({ pos: [MR.X + 0.42, 1.32, 1.25], look: [MR.X - 0.05, 1.12, 0], fov: 44 }),
  left: () => ({ pos: [MR.X + 0.42, 1.32, 1.25], look: [MR.X + 0.42, 1.12, 0], fov: 50 }),   // the mirror in the left half; the right half holds the top view
};
/* where a point in front of the mirror appears: its image behind the glass */
const mrImg = p => [p[0], p[1], -p[2]];
