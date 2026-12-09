/* Chapter 9, video 2, scene 7 (around us). Same hooks (buildV3 once, frameV3 every frame). Units: metres.

   PD  x 11100  a village pond in front of a tin-roofed house. Still water is a plane mirror lying flat: what it shows is the
                world reflected in the water's plane (y -> -y). The ground here has a hole the shape of the pond, and under it
                stands an upside-down copy of the house (scale y = -1); the water itself is a thin tinted layer over the hole.
   SM  x 11400  the sea: a submarine under the water (seen faintly through it), its periscope standing 1.2 m above the
                surface; a ship far away.
   AM  x 11700  a road: a car ahead, an ambulance (a white microbus) behind it, "AMBULANCE" written backwards on its front.
                The car's inner rear-view mirror shows the road behind it reflected left to right, so the writing reads
                the right way (the part renders that view and flips it). */
const PD = { X: 11100, HOUSE_Z: -9, POND: { x: 0, z: -3.2, rx: 4.2, rz: 2.4 } };
const SM = { X: 11400 };
const AM = { X: 11700, CAR_X: 3.0, AMB_X: -3.4, Z: -1.0 };
let V9G = null;
const _b9g = buildV3, _f9g = frameV3;
buildV3 = function (k) {
  _b9g(k);
  const { scene, box, cyl, mat, canvasTex, mkCar } = k;
  const rnd = (() => { let a = 71; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  /* ---------- PD: the pond ---------- */
  const PG = new THREE.Group(); PG.position.set(PD.X, 0, 0); scene.add(PG); PG.visible = false;
  const mt = canvasTex(512, 256, c => { c.fillStyle = '#c9a66b'; c.fillRect(0, 0, 512, 256); c.strokeStyle = 'rgba(90,60,25,.35)'; c.lineWidth = 3; for (let i = 0; i < 512; i += 12) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 256); c.stroke(); } for (let j = 0; j < 256; j += 12) { c.beginPath(); c.moveTo(0, j); c.lineTo(512, j); c.stroke(); } });
  mt.wrapS = mt.wrapT = THREE.RepeatWrapping; mt.repeat.set(3, 1.5);
  const tinT = canvasTex(256, 64, c => { for (let i = 0; i < 256; i++) { const q = 0.5 + 0.5 * Math.sin(i / 256 * Math.PI * 24); c.fillStyle = `rgb(${120 + 60 * q},${130 + 60 * q},${138 + 60 * q})`; c.fillRect(i, 0, 1, 64); } });
  tinT.wrapS = tinT.wrapT = THREE.RepeatWrapping; tinT.repeat.set(4, 1);
  function house(parent) {
    const H = new THREE.Group(); H.position.set(0, 0, PD.HOUSE_Z); parent.add(H);
    box(10, 3.0, 6, new THREE.MeshStandardMaterial({ map: mt, roughness: 1 }), 0, 1.5, 0, H);
    box(10.2, 0.4, 6.2, mat('#8a6a45'), 0, 0.2, 0, H);
    box(1.2, 2.1, 0.06, mat('#6b4324'), -1.5, 1.45, 3.01, H, false); box(1.0, 0.8, 0.06, mat('#3d2a18'), 2.5, 1.9, 3.01, H, false);
    for (let i = 0; i < 4; i++) box(0.06, 0.8, 0.07, mat('#6b4324'), 2.1 + i * 0.27, 1.9, 3.03, H, false);
    const tm = new THREE.MeshStandardMaterial({ map: tinT, roughness: 0.45, metalness: 0.5, side: THREE.DoubleSide });
    [-1, 1].forEach(s => { const r = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 4.1), tm); r.position.set(0, 3.95, s * 1.75); r.rotation.x = -Math.PI / 2 + s * -0.52; r.rotation.order = 'YXZ'; H.add(r); });
    const kp = [[0, 0], [0.16, 0.02], [0.27, 0.12], [0.3, 0.26], [0.27, 0.4], [0.16, 0.5], [0.09, 0.54], [0.09, 0.6], [0.13, 0.63]].map(p => new THREE.Vector2(p[0], p[1]));
    const kol = new THREE.Mesh(new THREE.LatheGeometry(kp, 32), mat('#a65a22', { roughness: 0.8 })); kol.position.set(3.6, 0, 3.6); H.add(kol);
    return H;
  }
  house(PG);
  const MIR = new THREE.Group(); MIR.scale.set(1, -1, 1); PG.add(MIR); house(MIR);   // the upside-down copy, seen only through the water
  /* the ground with a hole for the pond, and the banks */
  const Pd = PD.POND, sh = new THREE.Shape(); sh.moveTo(-30, -30); sh.lineTo(30, -30); sh.lineTo(30, 30); sh.lineTo(-30, 30); sh.lineTo(-30, -30);
  const hole = new THREE.Path(); for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2, w = 1 + 0.06 * Math.sin(3 * a) + 0.04 * Math.cos(5 * a); const x = Pd.x + Pd.rx * w * Math.cos(a), z = Pd.z + Pd.rz * w * Math.sin(a); i ? hole.lineTo(x, -z) : hole.moveTo(x, -z); }
  sh.holes.push(hole);
  const earth = canvasTex(512, 512, c => { c.fillStyle = '#b99a6a'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? '120,90,55' : '215,190,150'},${0.05 + rnd() * 0.1})`; c.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 3, 2 + rnd() * 3); } });
  earth.wrapS = earth.wrapT = THREE.RepeatWrapping; earth.repeat.set(20, 20);
  const gnd = new THREE.Mesh(new THREE.ShapeGeometry(sh, 64), new THREE.MeshStandardMaterial({ map: earth, roughness: 1 })); gnd.rotation.x = -Math.PI / 2; gnd.position.y = 0.0; gnd.receiveShadow = true; PG.add(gnd);
  /* the water: a thin, slightly green tint over the hole (a pond reflects well at a low angle, so the tint is light) */
  const ws = new THREE.Shape(); hole.getPoints(64).forEach((p, i) => i ? ws.lineTo(p.x, p.y) : ws.moveTo(p.x, p.y));
  const water = new THREE.Mesh(new THREE.ShapeGeometry(ws, 64), new THREE.MeshBasicMaterial({ color: '#2f5a4e', transparent: true, opacity: 0.32, depthWrite: false })); water.rotation.x = -Math.PI / 2; water.position.y = -0.02; PG.add(water);
  const bank = new THREE.Mesh(new THREE.TorusGeometry(1, 0.025, 6, 64), mat('#7a5c3a')); bank.rotation.x = Math.PI / 2; bank.scale.set(Pd.rx * 1.02, Pd.rz * 1.02, 1); bank.position.set(Pd.x, 0.0, Pd.z); PG.add(bank);
  /* ---------- SM: the sea ---------- */
  const SG = new THREE.Group(); SG.position.set(SM.X, 0, 0); scene.add(SG); SG.visible = false;
  const seaT = canvasTex(1024, 1024, c => { c.fillStyle = '#1f5f86'; c.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 900; i++) { const x = rnd() * 1024, y = rnd() * 1024, w = 20 + rnd() * 60; c.strokeStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '10,40,70'},${0.08 + rnd() * 0.12})`; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 4, x + w, y); c.stroke(); } });
  seaT.wrapS = seaT.wrapT = THREE.RepeatWrapping; seaT.repeat.set(30, 30);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ map: seaT, color: '#ffffff', roughness: 0.3, metalness: 0.1, transparent: true, opacity: 0.8 })); sea.rotation.x = -Math.PI / 2; SG.add(sea);
  const deep = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), mat('#0b2a3d')); deep.rotation.x = -Math.PI / 2; deep.position.y = -6; SG.add(deep);
  /* the submarine: a long dark hull with a tower (sail), 2.5 m under the surface; the periscope rises from the sail */
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(1.1, 14, 8, 24) : new THREE.CylinderGeometry(1.1, 1.1, 16, 24), mat('#2b3138', { roughness: 0.6 })); hull.rotation.z = Math.PI / 2; hull.position.set(0, -3.2, -6); SG.add(hull);
  box(3.0, 1.6, 1.0, mat('#2b3138'), 1.5, -1.8, -6, SG);
  cyl(0.07, 0.07, 3.4, mat('#55606a', { metalness: 0.6, roughness: 0.35 }), 1.6, -0.5, -6, SG, 16);
  box(0.16, 0.24, 0.2, mat('#55606a', { metalness: 0.6, roughness: 0.35 }), 1.6, 1.3, -6, SG); box(0.02, 0.1, 0.14, mat('#9fc8e0', { metalness: 0.9, roughness: 0.05 }), 1.69, 1.32, -6, SG, false);
  const wake = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.5, 40), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.45, depthWrite: false })); wake.rotation.x = -Math.PI / 2; wake.position.set(1.6, 0.02, -6); SG.add(wake);
  const ship = new THREE.Group(); ship.position.set(-40, 0, -120); SG.add(ship); box(22, 3, 4, mat('#7a2e2e'), 0, 1.5, 0, ship); box(6, 4, 3.6, mat('#e8e2d6'), 6, 5, 0, ship); cyl(0.6, 0.6, 3, mat('#333'), 7, 8.4, 0, ship, 12);
  /* ---------- AM: the road, a car, the ambulance ---------- */
  const AG = new THREE.Group(); AG.position.set(AM.X, 0, 0); scene.add(AG); AG.visible = false;
  box(80, 0.1, 9, mat('#3c3f44', { roughness: 0.9 }), 0, -0.05, 0, AG, false);
  for (let x = -40; x < 40; x += 6) box(3, 0.012, 0.15, mat('#f2f2ee'), x + 1.5, 0.006, 1.0, AG, false);
  box(80, 0.3, 1.2, mat('#a39a8a'), 0, 0.15, -5.0, AG); box(80, 0.3, 1.2, mat('#a39a8a'), 0, 0.15, 5.0, AG);
  for (let i = 0; i < 8; i++) box(6 + rnd() * 6, 6 + rnd() * 10, 6, mat(['#c9b79c', '#b8c4cc', '#d6c2a8', '#a9b9a0'][i % 4]), -36 + i * 10, 6, -10, AG);
  const car = mkCar('#c0392b'); AG.add(car); car.position.set(AM.CAR_X, 0, AM.Z);
  const amb = new THREE.Group(); AG.add(amb); amb.position.set(AM.AMB_X, 0, AM.Z);
  { const white = mat('#f4f4f1', { roughness: 0.45 }), glass = mat('#2c3a44', { roughness: 0.15, metalness: 0.3 });
    box(4.6, 1.75, 1.8, white, 0, 1.25, 0, amb); box(0.5, 0.9, 1.8, white, 2.45, 0.8, 0, amb);             // body and the short bonnet in front (+x)
    box(0.04, 0.8, 1.6, glass, 2.33, 1.55, 0, amb, false); [-1, 1].forEach(s => box(3.2, 0.6, 0.04, glass, -0.4, 1.6, s * 0.91, amb, false));
    box(4.62, 0.16, 1.82, mat('#c62828'), 0, 1.05, 0, amb, false);                                         // the red stripe
    box(0.5, 0.12, 0.9, mat('#d32f2f', { emissive: '#d32f2f', emissiveIntensity: 0.6 }), 1.6, 2.19, 0, amb); box(0.5, 0.12, 0.3, mat('#1e5fd8', { emissive: '#1e5fd8', emissiveIntensity: 0.6 }), 1.6, 2.19, 0.6, amb);
    [-1.5, 1.6].forEach(x => [-1, 1].forEach(s => { const w = cyl(0.33, 0.33, 0.22, mat('#1c1c1c'), x, 0.33, s * 0.86, amb, 20); w.rotation.x = Math.PI / 2; }));
    [-0.6, 0.6].forEach(z => box(0.04, 0.12, 0.28, mat('#fff9e0', { emissive: '#fff4c8', emissiveIntensity: 0.8 }), 2.72, 0.85, z, amb, false));
    /* the front panel above the windscreen: AMBULANCE written backwards (mirror writing), red on white */
    const tt = canvasTex(1024, 160, c => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, 1024, 160); c.save(); c.translate(1024, 0); c.scale(-1, 1); c.fillStyle = '#c62828'; c.font = '900 120px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('AMBULANCE', 512, 86); c.restore(); });
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.25), new THREE.MeshBasicMaterial({ map: tt })); panel.rotation.y = Math.PI / 2; panel.position.set(2.36, 2.0, 0); amb.add(panel);
    const pt = canvasTex(1024, 160, c => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, 1024, 160); c.save(); c.translate(1024, 0); c.scale(-1, 1); c.fillStyle = '#c62828'; c.font = '900 110px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('AMBULANCE', 512, 86); c.restore(); });
    const hood = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.22), new THREE.MeshBasicMaterial({ map: pt })); hood.rotation.y = Math.PI / 2; hood.position.set(2.71, 0.95, 0); amb.add(hood); }
  V9G = { PG, SG, AG, wake };
};
/* o.pd = {}; o.sm = {}; o.am = {} : which place to show */
frameV3 = function (o) {
  _f9g(o);
  const Q = V9G; Q.PG.visible = !!o.pd; Q.SG.visible = !!o.sm; Q.AG.visible = !!o.am;
  if (o.sm) { const s = 1 + 0.15 * Math.sin((o.t || 0) * 2); Q.wake.scale.set(s, s, 1); }
};
const C9G = {
  pond: () => ({ pos: [PD.X - 0.6, 1.6, 6.2], look: [PD.X + 0.1, 0.9, -5], fov: 50 }),             // from the near bank: the house across the water and its image in it
  sea: () => ({ pos: [SM.X + 5.2, 1.3, 0.6], look: [SM.X + 1.0, 0.0, -6], fov: 46 }),
  road: () => ({ pos: [AM.X - 0.2, 4.2, 11], look: [AM.X - 0.2, 0.9, -1], fov: 46 }),
  /* the driver's wing mirror (the driver sits on the right in Bangladesh: the -z side when heading +x), outside the door,
     looking back (-x) along the road at the ambulance */
  mirror: () => ({ pos: [AM.X + AM.CAR_X + 0.9, 1.25, AM.Z - 2.3], look: [AM.X + AM.AMB_X + 2.5, 1.45, AM.Z], fov: 30 }),   // drawn a little outside the door so the car's own body does not fill it
};
