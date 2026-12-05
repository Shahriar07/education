/* Class 7 chapter 1 video 1 (অণুজীব জগৎ, ভাইরাস ও ব্যাকটেরিয়া): new places and things, through the same hooks
   (buildV3 / frameV3) as the zone files before it. Metres. Every place is shown only when its key is given in o.v71.
   M1 (x 11000) kitchen at night and at dawn: table, steel bowl of milk that sets into দই, lid, small clay bowl of দই, spoon, wall clock, window.
   M2 (x 11100) school science lab: bench, a school microscope (straight tube, mirror under the stage), slide, dropper, bottle of pond water.
   M3 (x 11200) city flat: fridge, small table, clay pot of দই, window onto buildings.
   M4 (x 11300) village ডোবা: earth banks, green-tinted water, brick ghat, jute bundles held under water by bamboo, a bamboo rack of
       washed jute fibre, a tin house behind. No trees or plants are drawn; jute is shown only as cut stalks and fibre (rule 04).
   M5 (x 11400) a medicine shelf: antibiotic boxes and vaccine vials (no brand names).
   M6 (x 11500) a table of everyday things: stale rice, rotten tomato, a paddy leaf with টুংরো, a tomato with ক্যাংকার spots,
       okra and papaya leaves (healthy and curled), wet bread with mould (next video), khata and pen.
   M7 (x 11600) a cream studio with a picture frame, and the 3D bacteriophage of চিত্র ১.১ (head 30 cm tall, not to scale). */
const M1 = { X: 11000, W: 3.6, D: 3.0, H: 2.8, TY: 0.76, TZ: -0.85 };
const M2 = { X: 11100, W: 4.0, D: 3.2, H: 2.9, TY: 0.86, TZ: -1.0 };
M2.MX = 0; M2.MZ = M2.TZ + 0.02;          /* microscope foot centre, bench-local x and world z */
M2.STAGE = 0.13; M2.EYEA = 0.3; M2.SEYE = 0.2;   /* stage top above the bench; tilt of the whole limb (17 deg toward the student); eyepiece top along the axis */
M2.EYE = M2.STAGE + M2.SEYE * Math.cos(M2.EYEA); M2.EYEZ = M2.SEYE * Math.sin(M2.EYEA);   /* eyepiece top above the bench, and its z from the foot centre */
const M3 = { X: 11200, W: 3.6, D: 3.0, H: 2.8, TY: 0.74, TZ: -0.9 };
const M4 = { X: 11300, PR: 4.2, WY: -0.32 };   /* pond radius, water level below the yard */
const M5 = { X: 11400, SY: 1.05 };
const M6 = { X: 11500, TY: 0.76, TZ: -0.4 };
const M7 = { X: 11600, Y: 1.4, Z: -0.6 };

let V71 = null;
const _b71 = buildV3, _f71 = frameV3;
buildV3 = function (k) {
  _b71(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const V = V71 = {};
  const lathe = (pts, m, seg = 48) => { const g = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); g.castShadow = true; g.receiveShadow = true; return g; };
  const steel = mat('#c9ced4', { metalness: 0.85, roughness: 0.25, side: THREE.DoubleSide });
  const clay = mat('#b5562f', { roughness: 0.9, side: THREE.DoubleSide });
  const wood = mat('#8a5a33', { roughness: 0.6 }), woodD = mat('#6b4426', { roughness: 0.6 });
  const label = (w, h, draw) => new THREE.MeshStandardMaterial({ map: canvasTex(w, h, draw), roughness: 0.6 });
  const plane = (w, h, m, parent, x, y, z, rx = 0, ry = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); p.receiveShadow = true; parent.add(p); return p; };
  /* a room: tiled floor, back and side walls of another colour (rule 04: floor and walls read apart) */
  function room(X, W, D, H, floorC, lineC, wallC, tile = 0.5) {
    const G = new THREE.Group(); G.position.x = X; scene.add(G);
    const ft = canvasTex(256, 256, (g, w, h) => { g.fillStyle = floorC; g.fillRect(0, 0, w, h); g.strokeStyle = lineC; g.lineWidth = 6; g.strokeRect(3, 3, 250, 250);
      for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.06})`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); } });
    ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(W / tile, D / tile);
    plane(W, D, new THREE.MeshStandardMaterial({ map: ft, roughness: 0.55 }), G, 0, 0, 0, -Math.PI / 2);
    const wm = mat(wallC, { roughness: 0.95 });
    box(W, H, 0.1, wm, 0, H / 2, -D / 2 - 0.05, G); box(0.1, H, D, wm, -W / 2 - 0.05, H / 2, 0, G); box(0.1, H, D, wm, W / 2 + 0.05, H / 2, 0, G);
    box(W, 0.1, 0.02, mat('#f4efe4'), 0, 0.05, -D / 2 + 0.01, G);   /* skirting */
    return G;
  }
  /* a window in a back wall: frame and a glass picture that can be changed (night, dawn, city) */
  function windowOn(G, x, y, w, h, z, picM) {
    plane(w, h, picM, G, x, y, z + 0.005);
    const fm = mat('#f4f1ea');
    [[w + 0.08, 0.06, 0, h / 2], [w + 0.08, 0.06, 0, -h / 2], [0.06, h, -w / 2, 0], [0.06, h, w / 2, 0], [0.04, h, 0, 0]].forEach(([a, b, dx, dy]) => box(a, b, 0.06, fm, x + dx, y + dy, z + 0.03, G));
  }

  /* ---------- M1 kitchen ---------- */
  {
    const G = V.kit = room(M1.X, M1.W, M1.D, M1.H, '#c98a6b', '#9c6248', '#f1e2b8');
    /* the window picture: night (deep blue, a few lit windows far away) mixed towards dawn by the material colour in frameV3 */
    const winT = canvasTex(400, 440, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#f3f3f3'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#d9d9d9'; [[20, 250, 110, 190], [150, 300, 90, 140], [260, 220, 120, 220]].forEach(([x, y, a, b]) => g.fillRect(x, y, a, b)); });
    V.winM = new THREE.MeshBasicMaterial({ map: winT, color: '#1b2a55' });
    windowOn(G, -1.0, 1.6, 0.9, 1.0, -M1.D / 2, V.winM);
    /* table */
    box(1.2, 0.04, 0.7, wood, 0, M1.TY - 0.02, M1.TZ, G);
    [[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]].forEach(([dx, dz]) => box(0.05, M1.TY - 0.04, 0.05, woodD, dx, (M1.TY - 0.04) / 2, M1.TZ + dz, G));
    /* wall clock: face, numerals, hands (set in frameV3 from o.v71.kit.hour) */
    const ck = new THREE.Group(); ck.position.set(0.85, 2.0, -M1.D / 2 + 0.03); G.add(ck);
    const face = canvasTex(256, 256, (g, w) => { g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = '#7a4b2a'; g.stroke();
      g.fillStyle = '#1a1a2e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 34px "Hind Siliguri"';
      for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; g.fillText('০১২৩৪৫৬৭৮৯'.split('').reduce((s, d, j) => s.split(String(j)).join(d), String(i)), 128 + 92 * Math.sin(a), 128 - 92 * Math.cos(a) + 2); } });
    const fc = new THREE.Mesh(new THREE.CircleGeometry(0.17, 48), new THREE.MeshStandardMaterial({ map: face, roughness: 0.5 })); ck.add(fc);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 10, 48), wood); ck.add(rim);
    const hand = (L, w, c) => { const p = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, L, 0.004), mat(c)); m.position.y = L / 2 - 0.015; p.add(m); p.position.z = 0.01; ck.add(p); return p; };
    V.ckH = hand(0.09, 0.012, '#1a1a2e'); V.ckM = hand(0.13, 0.008, '#1a1a2e');
    /* a ceiling-less room: a hanging bulb for the night look */
    cyl(0.006, 0.006, 0.6, mat('#222'), 0, M1.H - 0.3, M1.TZ, G, 6);
    V.bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), new THREE.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffd36b', emissiveIntensity: 1 })); V.bulb.position.set(0, M1.H - 0.62, M1.TZ); G.add(V.bulb);
    V.kLamp = new THREE.PointLight('#ffd99a', 0.0, 4.5); V.kLamp.position.set(M1.X, M1.H - 0.7, M1.TZ); scene.add(V.kLamp);
    /* the steel bowl: rim radius 8 cm, 7 cm deep (about 600 ml), milk 5 cm deep */
    const bowl = V.bowl = new THREE.Group(); bowl.position.set(0.05, M1.TY, M1.TZ + 0.05); G.add(bowl);
    bowl.add(lathe([[0, 0.002], [0.045, 0.002], [0.05, 0.006], [0.07, 0.035], [0.08, 0.07], [0.083, 0.072]], steel));
    const milkT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); const gr = g.createRadialGradient(100, 100, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(225,225,220,0.6)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    const curdT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f6efd9'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(190,170,120,${Math.random() * 0.12})`; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 0, 7); g.fill(); }
    });
    V.milkM = new THREE.MeshStandardMaterial({ map: milkT, roughness: 0.25 }); V.curdM = new THREE.MeshStandardMaterial({ map: curdT, roughness: 0.85, transparent: true, opacity: 0 });
        const ms = new THREE.Mesh(new THREE.CircleGeometry(0.0765, 48), V.milkM); ms.rotation.x = -Math.PI / 2; ms.position.y = 0.05; bowl.add(ms);
    const cs = new THREE.Mesh(new THREE.CircleGeometry(0.0767, 48), V.curdM); cs.rotation.x = -Math.PI / 2; cs.position.y = 0.0503; bowl.add(cs);
    /* the lid: a steel plate, 18 cm across */
    V.lid = lathe([[0, 0.004], [0.06, 0.004], [0.09, 0.0], [0.092, 0.002]], steel); G.add(V.lid);
    V.lid.add(cyl(0.012, 0.016, 0.012, steel, 0, 0.01, 0, null, 16));   /* the knob (cyl adds to the scene, add() moves it onto the lid) */
    /* the small clay bowl of yesterday's দই, and a steel spoon */
    const sb = V.sbowl = new THREE.Group(); sb.position.set(-0.32, M1.TY, M1.TZ + 0.12); G.add(sb);
    sb.add(lathe([[0, 0.003], [0.03, 0.003], [0.045, 0.02], [0.055, 0.045], [0.057, 0.047]], clay));
    const sc = new THREE.Mesh(new THREE.CircleGeometry(0.049, 40), new THREE.MeshStandardMaterial({ map: curdT, roughness: 0.85 })); sc.rotation.x = -Math.PI / 2; sc.position.y = 0.038; sb.add(sc);
    const sp = V.spoon = new THREE.Group(); G.add(sp);
    const bowlS = new THREE.Mesh(new THREE.SphereGeometry(0.02, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), steel); bowlS.scale.set(1, 0.45, 1.4); sp.add(bowlS);
    const dollop = V.dollop = new THREE.Mesh(new THREE.SphereGeometry(0.016, 16, 10), new THREE.MeshStandardMaterial({ map: curdT, roughness: 0.85 })); dollop.scale.set(1, 0.5, 1.3); dollop.position.y = -0.002; sp.add(dollop);
    const hdl = box(0.009, 0.003, 0.14, steel, 0, 0.012, 0.095, sp); hdl.rotation.x = -0.18;
  }

  /* ---------- M2 school lab ---------- */
  {
    const G = V.lab = room(M2.X, M2.W, M2.D, M2.H, '#9aa3a8', '#7d878d', '#d7eadf', 0.6);
    const winT = canvasTex(400, 440, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fd0f2'); gr.addColorStop(1, '#e8f4fb'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#c9b48f'; g.fillRect(0, 330, w, 110); });
    windowOn(G, 1.3, 1.65, 1.0, 1.0, -M2.D / 2, new THREE.MeshBasicMaterial({ map: winT }));
    /* a wall chart "অণুজীব" left of centre: a plain poster with only a heading (nothing drawn on it) */
    const ch = label(512, 360, (g, w, h) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, h); g.fillStyle = '#145C54'; g.fillRect(0, 0, w, 92); g.fillStyle = '#fff'; g.font = '700 60px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('বিজ্ঞানাগার', w / 2, 66);
      g.fillStyle = '#3a3a5a'; g.font = '600 34px "Hind Siliguri"'; ['১. যন্ত্র সাবধানে ধরো', '২. স্লাইড পরিষ্কার রাখো', '৩. কাজ শেষে হাত ধোও'].forEach((s, i) => g.fillText(s, w / 2, 160 + i * 62)); });
    plane(0.8, 0.5625, ch, G, -1.1, 1.7, -M2.D / 2 + 0.01);
    /* bench: dark resin top on a cabinet */
    box(2.2, 0.05, 0.75, mat('#2f3a3f', { roughness: 0.35 }), 0, M2.TY - 0.025, M2.TZ, G);
    box(2.1, M2.TY - 0.05, 0.68, mat('#c8b48d', { roughness: 0.7 }), 0, (M2.TY - 0.05) / 2, M2.TZ - 0.02, G);
    [-0.7, 0, 0.7].forEach(x => { box(0.66, 0.66, 0.01, mat('#b9a37a'), x, (M2.TY - 0.05) / 2, M2.TZ + 0.32, G); box(0.1, 0.015, 0.02, mat('#7d7d7d', { metalness: 0.6 }), x, M2.TY - 0.2, M2.TZ + 0.335, G); });
    /* the microscope (school type, after the user's photo and labelled diagram, 2026-12-06): white enamel, C-shaped arm on an oval foot.
       The eye, eyepiece, body tube, objective, slide, condenser and mirror all lie on ONE straight optical axis through the stage centre,
       the whole limb tilted M2.EYEA toward the student (as in the diagram); s = distance along that axis from the stage top.
       Light from the window: mirror (s -0.075) -> condenser -> slide (s 0) -> objective (tip s 0.016) -> tube -> eyepiece (top s M2.SEYE) -> eye. */
    const ms = V.mic = new THREE.Group(); ms.position.set(M2.MX, M2.TY, M2.MZ); G.add(ms);
    const wht = mat('#eef0ee', { roughness: 0.32, metalness: 0.05 }), blk = mat('#1d1f22', { roughness: 0.35, metalness: 0.2 }), chr = mat('#d7dbe0', { metalness: 0.9, roughness: 0.18 });
    /* oval foot and the pillar with the tilt hinge */
    const f1 = cyl(0.085, 0.088, 0.016, wht, 0, 0.008, -0.03, ms, 48); f1.scale.z = 1.25;
    const f2 = cyl(0.07, 0.074, 0.01, wht, 0, 0.021, -0.045, ms, 48); f2.scale.z = 1.15;
    box(0.05, 0.085, 0.05, wht, 0, 0.065, -0.09, ms);
    [-1, 1].forEach(sx => { const h = cyl(0.012, 0.012, 0.006, chr, sx * 0.028, 0.09, -0.09, ms, 20); h.rotation.z = Math.PI / 2; });
    /* the limb: everything on the optical axis, in one group tilted about the stage centre */
    const op = V.opt = new THREE.Group(); op.position.set(0, M2.STAGE, 0); op.rotation.x = M2.EYEA; ms.add(op);
    /* the C-shaped arm from the hinge round the back to the back of the body tube (drawn in the limb's own frame) */
    const toL = (y, z) => { const c = Math.cos(M2.EYEA), sn = Math.sin(M2.EYEA), yy = y - M2.STAGE; return new THREE.Vector3(0, c * yy + sn * z, -sn * yy + c * z); };
    const armC = new THREE.CatmullRomCurve3([toL(0.095, -0.09), toL(0.13, -0.135), toL(0.2, -0.15), toL(0.25, -0.12), new THREE.Vector3(0, 0.13, -0.035)]);
    const armM = new THREE.Mesh(new THREE.TubeGeometry(armC, 40, 0.022, 16, false), wht); armM.scale.x = 1.45; armM.castShadow = true; op.add(armM);
    box(0.04, 0.03, 0.06, wht, 0, -0.012, -0.075, op);                                   /* stage bracket */
    /* stage (its top is the axis point s = 0), two clips, condenser under the hole, mirror on the same line below */
    box(0.12, 0.008, 0.12, blk, 0, -0.004, 0.0, op);
    [-0.03, 0.03].forEach(x => { box(0.006, 0.003, 0.045, chr, x, 0.002, 0.028, op); cyl(0.004, 0.004, 0.008, chr, x, 0.003, 0.05, op, 12); });
    cyl(0.022, 0.018, 0.024, blk, 0, -0.022, 0.0, op, 24); cyl(0.024, 0.024, 0.004, chr, 0, -0.01, 0.0, op, 24);
    box(0.006, 0.04, 0.006, blk, 0, -0.05, -0.028, op);
    const mg = new THREE.Group(); mg.position.set(0, -0.075, 0.0); mg.rotation.x = 0.35; op.add(mg);
    cyl(0.024, 0.024, 0.006, blk, 0, -0.001, 0, mg, 28); cyl(0.021, 0.021, 0.004, mat('#e8f1f6', { metalness: 1, roughness: 0.05 }), 0, 0.002, 0, mg, 28);
    /* objectives on the turning nosepiece: the one in use on the axis, its tip 16 mm above the slide */
    cyl(0.009, 0.007, 0.032, chr, 0, 0.032, 0.0, op, 16); cyl(0.0095, 0.0095, 0.007, blk, 0, 0.045, 0.0, op, 16);
    cyl(0.032, 0.026, 0.014, blk, 0, 0.056, 0.0, op, 28);
    [[-1, 0.026], [1, 0.02]].forEach(([sx, L]) => { const g2 = new THREE.Group(); g2.position.set(sx * 0.017, 0.05, 0.012); g2.rotation.set(-0.3, 0, sx * 0.4); op.add(g2);
      cyl(0.008, 0.006, L, chr, 0, -L / 2, 0, g2, 16); cyl(0.0085, 0.0085, 0.006, blk, 0, -0.003, 0, g2, 16); });
    /* body tube (white, with the rack block behind it) and the black eyepiece on top, all on the axis */
    cyl(0.022, 0.024, 0.11, wht, 0, 0.118, 0.0, op, 28);
    box(0.034, 0.08, 0.03, wht, 0, 0.12, -0.03, op);
    cyl(0.017, 0.017, 0.05, blk, 0, M2.SEYE - 0.025, 0.0, op, 28); cyl(0.0185, 0.0185, 0.008, blk, 0, M2.SEYE - 0.004, 0.0, op, 28);
    /* coarse (large, chrome face) and fine (small) focus knobs on both sides of the rack */
    [-1, 1].forEach(sx => { const k1 = cyl(0.026, 0.026, 0.012, blk, sx * 0.03, 0.14, -0.035, op, 28); k1.rotation.z = Math.PI / 2;
      const k1c = cyl(0.016, 0.016, 0.004, chr, sx * 0.038, 0.14, -0.035, op, 24); k1c.rotation.z = Math.PI / 2;
      const k2 = cyl(0.014, 0.014, 0.012, blk, sx * 0.03, 0.09, -0.06, op, 20); k2.rotation.z = Math.PI / 2; });
    /* the slide on the stage, with the drop (shown when o.v71.lab.drop) */
    V.slide = box(0.075, 0.0012, 0.025, mat('#e9f6fa', { transparent: true, opacity: 0.6, roughness: 0.05 }), 0, 0.0007, 0.0, V.opt, false);
    V.drop = new THREE.Mesh(new THREE.SphereGeometry(0.004, 16, 8), mat('#b9dca4', { transparent: true, opacity: 0.8, roughness: 0.05 })); V.drop.scale.y = 0.4; V.drop.position.set(0, 0.0025, 0); V.opt.add(V.drop);
    /* the bottle of pond water (green tint) with its label, and a dropper */
    const bt = new THREE.Group(); bt.position.set(-0.45, M2.TY, M2.TZ + 0.05); G.add(bt);
    bt.add(lathe([[0, 0], [0.04, 0], [0.042, 0.01], [0.042, 0.12], [0.03, 0.15], [0.016, 0.165], [0.016, 0.185]], new THREE.MeshStandardMaterial({ color: '#eaf6f7', transparent: true, opacity: 0.32, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })));
    bt.add(lathe([[0, 0.003], [0.039, 0.003], [0.039, 0.1], [0, 0.1]], mat('#7f9b52', { transparent: true, opacity: 0.75, roughness: 0.1 })));
    bt.add(cyl(0.018, 0.018, 0.02, mat('#2f6f9a'), 0, 0.192, 0, null, 20));
    const bl = new THREE.Mesh(new THREE.CylinderGeometry(0.0425, 0.0425, 0.05, 32, 1, true, -0.9, 1.8), label(512, 180, (g, w, h) => { g.fillStyle = '#fffdf3'; g.fillRect(0, 0, w, h); g.fillStyle = '#145C54'; g.font = '700 70px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('পুকুরের পানি', w / 2, 112); }));
    bl.position.y = 0.06; bt.add(bl);
    const dp = V.dropper = new THREE.Group(); G.add(dp);
    dp.add(cyl(0.004, 0.0015, 0.09, new THREE.MeshStandardMaterial({ color: '#eef8fb', transparent: true, opacity: 0.45, roughness: 0.05 }), 0, 0.045, 0, null, 12));
    dp.add(cyl(0.008, 0.008, 0.03, mat('#c0392b', { roughness: 0.5 }), 0, 0.105, 0, null, 16));
    V.dpDrop = new THREE.Mesh(new THREE.SphereGeometry(0.003, 12, 8), mat('#a9cf8f', { transparent: true, opacity: 0.85 })); dp.add(V.dpDrop);
    /* a box of slides and two clean slides beside the microscope */
    box(0.09, 0.025, 0.04, mat('#3b6ea5'), 0.36, M2.TY + 0.0125, M2.TZ + 0.1, G);
    [0, 0.03].forEach(dz => box(0.075, 0.0012, 0.025, mat('#e9f6fa', { transparent: true, opacity: 0.6 }), 0.36, M2.TY + 0.026 + dz * 0.05, M2.TZ + 0.18 + dz, G, false));
  }

  /* ---------- M3 city flat ---------- */
  {
    const G = V.flat = room(M3.X, M3.W, M3.D, M3.H, '#e3e3df', '#b8b8b2', '#bcd7ea', 0.6);
    const cityT = canvasTex(400, 440, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#a9d6f5'); gr.addColorStop(1, '#e5f3fb'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      [[0, 140, 120, '#cdbfa8'], [110, 90, 110, '#d9d2c4'], [230, 180, 90, '#b9c5cf'], [310, 120, 90, '#e2cdb6']].forEach(([x, y, bw, c]) => { g.fillStyle = c; g.fillRect(x, y, bw, h - y); g.fillStyle = 'rgba(60,80,110,0.45)'; for (let yy = y + 16; yy < h - 10; yy += 34) for (let xx = x + 12; xx < x + bw - 14; xx += 28) g.fillRect(xx, yy, 14, 18); }); });
    windowOn(G, 1.1, 1.6, 1.0, 1.1, -M3.D / 2, new THREE.MeshBasicMaterial({ map: cityT }));
    /* fridge: 0.6 x 1.7 x 0.62, white, two doors, a handle */
    const fr = new THREE.Group(); fr.position.set(-1.25, 0, -M3.D / 2 + 0.36); G.add(fr);
    box(0.6, 1.7, 0.62, mat('#f4f5f6', { roughness: 0.3 }), 0, 0.85, 0, fr);
    box(0.6, 0.006, 0.01, mat('#c7cbd0'), 0, 1.15, 0.312, fr);
    box(0.02, 0.32, 0.03, mat('#b4b9bf', { metalness: 0.5 }), 0.25, 1.38, 0.33, fr); box(0.02, 0.4, 0.03, mat('#b4b9bf', { metalness: 0.5 }), 0.25, 0.85, 0.33, fr);
    /* small table with the clay pot of দই */
    box(0.9, 0.035, 0.55, mat('#d8c3a0', { roughness: 0.5 }), 0, M3.TY - 0.0175, M3.TZ, G);
    [[-0.4, -0.23], [0.4, -0.23], [-0.4, 0.23], [0.4, 0.23]].forEach(([dx, dz]) => box(0.04, M3.TY - 0.035, 0.04, mat('#a88a5f'), dx, (M3.TY - 0.035) / 2, M3.TZ + dz, G));
    const pot = V.pot = new THREE.Group(); pot.position.set(0.05, M3.TY, M3.TZ); G.add(pot);
    pot.add(lathe([[0, 0.004], [0.05, 0.004], [0.075, 0.04], [0.082, 0.07], [0.07, 0.1], [0.064, 0.11], [0.068, 0.118], [0.064, 0.12]], clay));
    const curdT = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#f3ead1'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(190,170,120,${Math.random() * 0.15})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    const ct = new THREE.Mesh(new THREE.CircleGeometry(0.062, 40), new THREE.MeshStandardMaterial({ map: curdT, roughness: 0.85 })); ct.rotation.x = -Math.PI / 2; ct.position.y = 0.106; pot.add(ct);
  }

  /* ---------- M4 village ডোবা ---------- */
  {
    const G = V.pond = new THREE.Group(); G.position.x = M4.X; scene.add(G);
    const earthT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#9b7b55'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${60 + Math.random() * 60},${40 + Math.random() * 40},20,${Math.random() * 0.2})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    earthT.wrapS = earthT.wrapT = THREE.RepeatWrapping; earthT.repeat.set(10, 10);
    const sh = new THREE.Shape(); sh.moveTo(-20, -20); sh.lineTo(20, -20); sh.lineTo(20, 20); sh.lineTo(-20, 20); sh.lineTo(-20, -20);
    const hole = new THREE.Path(); hole.absarc(0, 0, M4.PR, 0, Math.PI * 2, true); sh.holes.push(hole);
    const gr = new THREE.Mesh(new THREE.ShapeGeometry(sh, 64), new THREE.MeshStandardMaterial({ map: earthT, roughness: 1 })); gr.rotation.x = -Math.PI / 2; gr.position.y = 0.0; gr.receiveShadow = true; G.add(gr);
    const bank = new THREE.Mesh(new THREE.CylinderGeometry(M4.PR, M4.PR - 0.5, 1.0, 64, 1, true), new THREE.MeshStandardMaterial({ color: '#7b5f3e', roughness: 1, side: THREE.BackSide })); bank.position.y = -0.5; G.add(bank);
    const water = new THREE.Mesh(new THREE.CircleGeometry(M4.PR - 0.12, 64), new THREE.MeshStandardMaterial({ color: '#5f7d3c', roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.92 })); water.rotation.x = -Math.PI / 2; water.position.y = M4.WY; G.add(water);
    /* green scum patches near the edge (শৈবাল as seen with the eye) */
    for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.3, r = M4.PR - 0.6 - (i % 3) * 0.4; const p = new THREE.Mesh(new THREE.CircleGeometry(0.25 + (i % 4) * 0.1, 20), mat('#6f9a35', { roughness: 0.9 })); p.rotation.x = -Math.PI / 2; p.position.set(r * Math.cos(a), M4.WY + 0.003, r * Math.sin(a)); G.add(p); }
    /* brick ghat on the near side: steps down to the water */
    for (let s = 0; s < 5; s++) box(1.2, 0.08, 0.35, mat(s % 2 ? '#a8492f' : '#b5553a', { roughness: 0.9 }), 0.8, -s * 0.08 - 0.04, M4.PR - 0.2 - s * 0.32, G);
    /* jute bundles (cut stalks, about 2.5 m) lying in the water, held down by bamboo; some bundles on the bank */
    const stalkM = mat('#b9a56c', { roughness: 0.8 }), bambooM = mat('#c9b26b', { roughness: 0.6 });
    const bundle = (x, y, z, ry) => { const b = new THREE.Group(); b.position.set(x, y, z); b.rotation.y = ry; G.add(b);
      for (let i = 0; i < 22; i++) { const c = cyl(0.009, 0.007, 2.5, stalkM, ((i % 6) - 2.5) * 0.02, Math.floor(i / 6) * 0.018, ((i * 7) % 5 - 2) * 0.004, b, 6); c.rotation.z = Math.PI / 2; }
      [-0.8, 0.8].forEach(dx => { const t = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.008, 6, 16), mat('#7a5a30')); t.rotation.y = Math.PI / 2; t.position.set(dx, 0.03, 0); b.add(t); }); return b; };
    bundle(-1.0, M4.WY + 0.03, -0.6, 0.2); bundle(-0.9, M4.WY + 0.02, -0.1, 0.15); bundle(-1.1, M4.WY + 0.03, 0.4, 0.25);
    [[-1.0, -0.6], [-1.1, 0.4]].forEach(([x, z]) => { const p = cyl(0.03, 0.03, 3.0, bambooM, x, M4.WY + 0.03, z, G, 10); p.rotation.set(0, 0.2, Math.PI / 2); });
    [-2.2, 0.2].forEach(x => { const p = cyl(0.03, 0.03, 1.4, bambooM, x, M4.WY + 0.2, -0.1, G, 10); p.rotation.x = 0.1; });
    bundle(-M4.PR - 1.2, 0.06, 0.6, 1.4); bundle(-M4.PR - 1.5, 0.06, 1.0, 1.5);
    /* a bamboo rack with washed golden fibre hanging */
    const rk = new THREE.Group(); rk.position.set(M4.PR + 0.7, 0, -1.0); rk.rotation.y = -Math.PI / 2; G.add(rk);
    [-1.1, 1.1].forEach(x => cyl(0.035, 0.04, 1.9, bambooM, x, 0.95, 0, rk, 10));
    const bar = cyl(0.03, 0.03, 2.4, bambooM, 0, 1.8, 0, rk, 10); bar.rotation.z = Math.PI / 2;
    const fibT = canvasTex(256, 512, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 380; i++) { const x = Math.random() * w; g.strokeStyle = `rgba(${200 + Math.random() * 40},${165 + Math.random() * 40},${90 + Math.random() * 40},0.85)`; g.lineWidth = 1.5 + Math.random() * 2; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + (Math.random() - 0.5) * 30, h / 2, x + (Math.random() - 0.5) * 40, h * (0.75 + Math.random() * 0.25)); g.stroke(); } });
    for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 1.3), new THREE.MeshStandardMaterial({ map: fibT, transparent: true, alphaTest: 0.1, side: THREE.DoubleSide, roughness: 0.8 })); f.position.set(-0.75 + i * 0.5, 1.15, 0.0); f.castShadow = true; rk.add(f); }
    /* a tin house behind the pond */
    const hs = new THREE.Group(); hs.position.set(1.5, 0, -M4.PR - 3.2); G.add(hs);
    const tinT = canvasTex(256, 256, (g, w, h) => { for (let x = 0; x < w; x += 16) { const gr2 = g.createLinearGradient(x, 0, x + 16, 0); gr2.addColorStop(0, '#8d949a'); gr2.addColorStop(0.5, '#c4cad0'); gr2.addColorStop(1, '#7c848b'); g.fillStyle = gr2; g.fillRect(x, 0, 16, h); } });
    tinT.wrapS = tinT.wrapT = THREE.RepeatWrapping; tinT.repeat.set(3, 1);
    const tinM = new THREE.MeshStandardMaterial({ map: tinT, metalness: 0.5, roughness: 0.4 });
    box(5, 2.3, 3, tinM, 0, 1.15, 0, hs);
    box(0.9, 1.8, 0.05, mat('#6b4426'), -0.6, 0.9, 1.52, hs); box(0.7, 0.6, 0.05, mat('#3b4b5a'), 1.4, 1.4, 1.52, hs);
    const roof = new THREE.Group(); roof.position.y = 2.3; hs.add(roof);
    [-1, 1].forEach(s => { const r = box(5.4, 0.04, 1.85, tinM, 0, 0.5, s * 0.8, roof); r.rotation.x = s * 0.55; });
  }

  /* ---------- M5 medicine shelf ---------- */
  {
    const G = V.shelf = room(M5.X, 3.0, 2.4, 2.8, '#e4e0d6', '#bdb6a6', '#e9eef2', 0.5);
    const z0 = -1.2 + 0.2;
    [0.75, M5.SY, M5.SY + 0.4].forEach(y => box(1.6, 0.025, 0.3, mat('#f2f2ef', { roughness: 0.4 }), 0, y, z0, G));
    [-0.8, 0.8].forEach(x => box(0.025, 1.1, 0.3, mat('#e6e6e2'), x, 0.75 + 0.5, z0, G));
    /* antibiotic boxes: plain white cartons with a teal stripe and the word, ten capsules drawn on the side */
    const abT = label(512, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#3FB8A8'; g.fillRect(0, 0, w, 60); g.fillStyle = '#145C54'; g.font = '700 64px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('এন্টিবায়োটিক', w / 2, 150);
      g.font = '600 38px "Hind Siliguri"'; g.fillStyle = '#3a3a5a'; g.fillText('ক্যাপসুল', w / 2, 210); });
    for (let i = 0; i < 4; i++) box(0.22, 0.11, 0.08, [mat('#fff'), mat('#fff'), mat('#fff'), mat('#fff'), abT, mat('#fff')], -0.55 + i * 0.25, M5.SY + 0.0675, z0 + 0.05, G);
    /* vaccine vials: small glass vials with coloured caps and paper labels */
    const vial = (x, cap, txt) => { const v = new THREE.Group(); v.position.set(x, 0.7625, z0 + 0.05); G.add(v);
      v.add(cyl(0.016, 0.016, 0.05, new THREE.MeshStandardMaterial({ color: '#f3fbff', transparent: true, opacity: 0.45, roughness: 0.05 }), 0, 0.025, 0, null, 20));
      v.add(cyl(0.017, 0.017, 0.012, mat(cap), 0, 0.056, 0, null, 20));
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.0163, 0.0163, 0.028, 24, 1, true, -1.2, 2.4), label(256, 128, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#3F2E8C'; g.font = '700 44px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText(txt, w / 2, 80); })); l.position.y = 0.026; v.add(l); };
    [-0.5, -0.42, -0.34].forEach(x => vial(x, '#e74c3c', 'পোলিও'));
    [0.3, 0.38, 0.46].forEach(x => vial(x, '#8C7AE6', 'বসন্ত'));
    /* a box for the vials, labelled টিকা */
    const tk = label(512, 160, (g, w, h) => { g.fillStyle = '#EEEAFD'; g.fillRect(0, 0, w, h); g.fillStyle = '#3F2E8C'; g.font = '700 84px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('টিকা', w / 2, 112); });
    plane(0.4, 0.125, tk, G, 0, 0.92, z0 + 0.151);
  }

  /* ---------- M6 table of everyday things ---------- */
  {
    const G = V.disp = room(M6.X, 3.2, 2.6, 2.8, '#cfa77f', '#a98258', '#f0e6cf', 0.45);
    box(1.4, 0.04, 0.8, wood, 0, M6.TY - 0.02, M6.TZ, G);
    [[-0.65, -0.35], [0.65, -0.35], [-0.65, 0.35], [0.65, 0.35]].forEach(([dx, dz]) => box(0.05, M6.TY - 0.04, 0.05, woodD, dx, (M6.TY - 0.04) / 2, M6.TZ + dz, G));
    const T = (x, z) => [x, M6.TY, M6.TZ + z];
    const I = V.items = {};
    /* stale rice on a steel plate: grains as a white mound with grey-yellow patches */
    { const g = I.rice = new THREE.Group(); g.position.set(...T(-0.5, 0.05)); G.add(g);
      g.add(lathe([[0, 0.002], [0.1, 0.002], [0.12, 0.012], [0.125, 0.014]], steel));
      const rt = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#f4f1e6'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { c.save(); c.translate(Math.random() * w, Math.random() * h); c.rotate(Math.random() * 3); c.fillStyle = `rgba(${200 + Math.random() * 40},${195 + Math.random() * 40},${170 + Math.random() * 40},0.9)`; c.fillRect(-4, -1.5, 8, 3); c.restore(); }
        for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(150,140,80,0.35)`; c.beginPath(); c.arc(40 + Math.random() * 180, 40 + Math.random() * 180, 14 + Math.random() * 16, 0, 7); c.fill(); } });
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.08, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ map: rt, roughness: 0.95 })); m.scale.y = 0.45; m.position.y = 0.006; g.add(m); }
    /* tomatoes: a rotten one (wrinkled, dark soft patches) and one with canker (small brown spots ringed pale) */
    const tomatoT = kind => canvasTex(512, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#d6402c'); gr.addColorStop(1, '#a82718'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      if (kind === 'rot') { for (let i = 0; i < 7; i++) { const x = 60 + Math.random() * 400, y = 60 + Math.random() * 140, r = 24 + Math.random() * 36; const g2 = c.createRadialGradient(x, y, 2, x, y, r); g2.addColorStop(0, 'rgba(60,40,20,0.95)'); g2.addColorStop(1, 'rgba(90,50,20,0)'); c.fillStyle = g2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
        c.fillStyle = 'rgba(235,235,220,0.7)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.arc(200 + Math.random() * 60, 90 + Math.random() * 50, 2 + Math.random() * 3, 0, 7); c.fill(); } }
      else { let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;   /* canker: many small rough brown spots, each with a soft pale-yellow halo, scattered unevenly */
        for (let i = 0; i < 90; i++) { const x = rnd() * w, y = 25 + rnd() * 200, r = 2.5 + rnd() * 4.5; const g2 = c.createRadialGradient(x, y, r * 0.6, x, y, r * 2.6); g2.addColorStop(0, 'rgba(240,200,110,0.75)'); g2.addColorStop(1, 'rgba(240,200,110,0)'); c.fillStyle = g2; c.beginPath(); c.arc(x, y, r * 2.6, 0, 7); c.fill();
          c.fillStyle = rnd() < 0.5 ? '#5a3a1e' : '#6e4a26'; c.beginPath(); for (let k = 0; k < 7; k++) { const q = k / 7 * 6.283, rr = r * (0.7 + 0.5 * rnd()); c[k ? 'lineTo' : 'moveTo'](x + rr * Math.cos(q), y + rr * Math.sin(q)); } c.closePath(); c.fill(); } } });
    const tomato = (kind, x, z) => { const g = new THREE.Group(); g.position.set(...T(x, z)); G.add(g);
      const geo = new THREE.SphereGeometry(0.035, 32, 20); const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i), a = Math.atan2(vz, vx); const k = 1 + 0.06 * Math.cos(5 * a) * (1 - Math.abs(vy) / 0.035) + (kind === 'rot' ? 0.05 * Math.sin(9 * a + vy * 200) : 0); p.setXYZ(i, vx * k, vy * 0.82, vz * k); }
      geo.computeVertexNormals(); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tomatoT(kind), roughness: kind === 'rot' ? 0.9 : 0.35 })); m.position.y = 0.029; m.castShadow = true; g.add(m);
      const st = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.006, 5), mat(kind === 'rot' ? '#5d5a2a' : '#3f7d2c')); st.position.y = 0.058; g.add(st); return g; };
    I.rotten = tomato('rot', -0.22, 0.1); I.canker = tomato('canker', 0.45, -0.15);
    /* leaves: canvas pictures on a bent plane. A paddy leaf (long narrow blade) with টুংরো (yellow-orange from the tip);
       okra leaf (5 lobes) and papaya leaf (deep 7 lobes), each healthy (flat, green) and curled (cupped, crinkled, yellow patches) */
    const leafTex = (kind, sick) => canvasTex(512, 512, (c, w, h) => {
      c.clearRect(0, 0, w, h); c.save();
      const green = sick ? '#7d9d3a' : '#3f8a2e', vein = sick ? '#c7d27a' : '#8cc46a';
      if (kind === 'paddy') { c.translate(w / 2, h); const gr = c.createLinearGradient(0, 0, 0, -h); gr.addColorStop(0, '#4f8f2f'); gr.addColorStop(0.45, sick ? '#b7a334' : '#4f8f2f'); gr.addColorStop(1, sick ? '#d98b2b' : '#5f9e35'); c.fillStyle = gr;
        c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(-30, -h * 0.6, 0, -h + 6); c.quadraticCurveTo(30, -h * 0.6, 26, 0); c.closePath(); c.fill(); c.strokeStyle = 'rgba(230,240,190,0.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -h + 20); c.stroke(); c.restore(); return; }
      /* palmate leaf: outline r(phi) round the petiole joint, lobes as bumps; okra 5 broad lobes with shallow sinuses and a fine serration,
         papaya 7 deep lobes, each itself lobed; a heart-shaped notch where the petiole joins */
      const okra = kind === 'okra', n = okra ? 5 : 7, D = okra ? 1.12 : 0.8, wl = okra ? 0.36 : 0.32, base = okra ? 0.5 : 0.42, R = okra ? 215 : 240;
      const lobes = [...Array(n)].map((_, i) => (i - (n - 1) / 2) * D);
      const rr = ph => { let m = 0; lobes.forEach(a => { const l = 1 - 0.28 * Math.abs(a) / Math.PI; m = Math.max(m, l * Math.exp(-(((ph - a) / wl) ** 2))); });
        let r = base + (1 - base) * m; r *= 1 + (okra ? 0.025 * Math.sin(ph * 70) : 0.13 * Math.cos((ph - Math.round(ph / D) * D) * 9) * m); if (Math.abs(ph) > 2.75) r *= 0.35; return R * r; };
      c.translate(w / 2, h * 0.6); const pt = ph => [rr(ph) * Math.sin(ph), -rr(ph) * Math.cos(ph)];
      const gr = c.createRadialGradient(0, 0, 10, 0, 0, R); gr.addColorStop(0, sick ? '#9aa842' : '#4f9a36'); gr.addColorStop(1, green); c.fillStyle = gr;
      c.beginPath(); for (let k = 0; k <= 720; k++) { const ph = -Math.PI + k / 720 * 2 * Math.PI, [x, y] = pt(ph); c[k ? 'lineTo' : 'moveTo'](x, y); } c.closePath(); c.fill();
      c.strokeStyle = 'rgba(30,70,20,0.5)'; c.lineWidth = 3; c.stroke();
      c.strokeStyle = vein; c.lineWidth = 5; lobes.forEach(a => { const l = rr(a) * 0.93; c.beginPath(); c.moveTo(0, 0); c.lineTo(l * Math.sin(a), -l * Math.cos(a)); c.stroke();
        c.lineWidth = 2.5; for (let j = 1; j <= 4; j++) { const q = l * j / 5, bx = q * Math.sin(a), by = -q * Math.cos(a); [-0.7, 0.7].forEach(d => { c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + 0.28 * l * Math.sin(a + d), by - 0.28 * l * Math.cos(a + d)); c.stroke(); }); } c.lineWidth = 5; });
      if (sick) { c.globalCompositeOperation = 'source-atop'; let sd = okra ? 3 : 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
        for (let i = 0; i < 16; i++) { const x = (rnd() - 0.5) * 380, y = -rnd() * 260 + 60; const g2 = c.createRadialGradient(x, y, 2, x, y, 45); g2.addColorStop(0, 'rgba(236,222,92,0.9)'); g2.addColorStop(1, 'rgba(236,222,92,0)'); c.fillStyle = g2; c.beginPath(); c.arc(x, y, 45, 0, 7); c.fill(); } }
      c.restore(); c.strokeStyle = sick ? '#8a9a3a' : '#4d8a33'; c.lineWidth = 9; c.beginPath(); c.moveTo(w / 2, h * 0.6); c.lineTo(w / 2 + 8, h); c.stroke(); });
    const leaf = (kind, sick, x, z, size, ry = 0) => { const segs = 24, geo = new THREE.PlaneGeometry(size, size, segs, segs), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const u = p.getX(i) / size, v = p.getY(i) / size; let y = 0;
        if (sick) y = size * (0.22 * (u * u * 4) + 0.05 * Math.sin(u * 25) * Math.cos(v * 21) + 0.08 * (v + 0.5) * (v + 0.5)); else y = size * 0.015 * Math.sin(u * 6);
        p.setXYZ(i, p.getX(i), p.getY(i), y); }
      geo.computeVertexNormals(); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: leafTex(kind, sick), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.7 }));
      m.rotation.x = -Math.PI / 2; m.rotation.z = ry; m.position.set(...T(x, z)); m.position.y += 0.004; m.castShadow = true; G.add(m); return m; };
    I.paddy = leaf('paddy', true, 0.1, 0.1, 0.34, Math.PI / 2 - 0.2);
    I.okraOk = leaf('okra', false, -0.47, -0.14, 0.2, 0.1); I.okraBad = leaf('okra', true, -0.2, -0.14, 0.17, -0.2);
    I.papOk = leaf('papaya', false, 0.15, -0.14, 0.26, 0.15); I.papBad = leaf('papaya', true, 0.47, -0.14, 0.22, -0.1);
    /* wet bread with white and black mould (for the next-video puzzle) */
    { const g = I.bread = new THREE.Group(); g.position.set(...T(0.48, 0.18)); G.add(g);
      const bt = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#e9d6a8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a8743b'; c.lineWidth = 18; c.strokeRect(9, 9, 238, 238);
        for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(180,150,100,${Math.random() * 0.3})`; c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 0, 7); c.fill(); }
        for (let i = 0; i < 8; i++) { const x = 50 + Math.random() * 160, y = 50 + Math.random() * 160, r = 18 + Math.random() * 26; const g2 = c.createRadialGradient(x, y, 2, x, y, r); g2.addColorStop(0, 'rgba(250,250,245,0.95)'); g2.addColorStop(0.7, 'rgba(235,235,225,0.7)'); g2.addColorStop(1, 'rgba(235,235,225,0)'); c.fillStyle = g2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
          for (let j = 0; j < 30; j++) { c.fillStyle = 'rgba(30,30,30,0.85)'; c.beginPath(); c.arc(x + (Math.random() - 0.5) * r, y + (Math.random() - 0.5) * r, 1.6, 0, 7); c.fill(); } } });
      box(0.11, 0.015, 0.11, [mat('#c48a4a'), mat('#c48a4a'), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.95 }), mat('#c48a4a'), mat('#c48a4a'), mat('#c48a4a')], 0, 0.0075, 0, g); }
    /* khata and pen */
    { const g = I.khata = new THREE.Group(); g.position.set(...T(-0.45, 0.22)); G.add(g);
      const kt = canvasTex(360, 512, (c, w, h) => { c.fillStyle = '#fbfbf7'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a9c6e6'; c.lineWidth = 2; for (let y = 60; y < h; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.strokeStyle = '#e3a0a0'; c.beginPath(); c.moveTo(40, 0); c.lineTo(40, h); c.stroke(); });
      box(0.17, 0.006, 0.24, [mat('#fff'), mat('#fff'), new THREE.MeshStandardMaterial({ map: kt }), mat('#fff'), mat('#fff'), mat('#fff')], 0, 0.003, 0, g);
      const pen = cyl(0.004, 0.004, 0.14, mat('#2457a6'), 0.1, 0.006, 0.0, g, 10); pen.rotation.set(Math.PI / 2, 0, 0.3); }
  }

  /* ---------- M7 studio and the 3D bacteriophage (চিত্র ১.১), head 0.30 m tall ---------- */
  {
    const G = V.studio = new THREE.Group(); G.position.x = M7.X; scene.add(G);
    plane(6, 4, mat('#F6F1E6', { roughness: 1 }), G, 0, 2, -1.5);
    plane(6, 3, mat('#efe7d6', { roughness: 1 }), G, 0, 0, 0, -Math.PI / 2);
    /* the picture frame: a gilt border round the phage */
    const fm = mat('#c9a24a', { metalness: 0.5, roughness: 0.35 });
    [[1.5, 0.06, 0, 0.92], [1.5, 0.06, 0, -0.92], [0.06, 1.9, -0.72, 0], [0.06, 1.9, 0.72, 0]].forEach(([w, h, dx, dy]) => box(w, h, 0.05, fm, dx, M7.Y + dy, M7.Z - 0.35, G));
    plane(1.44, 1.78, mat('#fffaf0', { roughness: 1 }), G, 0, M7.Y, M7.Z - 0.38);
    const ph = V.phage = new THREE.Group(); ph.position.set(0, M7.Y, M7.Z); G.add(ph);
    const vio = new THREE.MeshStandardMaterial({ color: '#8C7AE6', roughness: 0.35, metalness: 0.05, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
    const vioS = mat('#6e5cc8', { roughness: 0.4 }), dark = mat('#4a3a9c', { roughness: 0.45 });
    /* head: an elongated icosahedron-like prism, 0.30 m tall, 0.17 m across (as drawn in the book: a long hexagon) */
    const hg = new THREE.CylinderGeometry(0.085, 0.085, 0.16, 6, 1); const head = new THREE.Group(); head.position.y = 0.3; ph.add(head);
    const mid = new THREE.Mesh(hg, vio); head.add(mid);
    const capG = new THREE.ConeGeometry(0.085, 0.07, 6); const cTop = new THREE.Mesh(capG, vio); cTop.position.y = 0.115; head.add(cTop); const cBot = new THREE.Mesh(capG, vio); cBot.rotation.x = Math.PI; cBot.position.y = -0.115; head.add(cBot);
    head.add(new THREE.LineSegments(new THREE.EdgesGeometry(hg), new THREE.LineBasicMaterial({ color: '#4a3a9c' })));
    [cTop, cBot].forEach(c => { const e = new THREE.LineSegments(new THREE.EdgesGeometry(capG), new THREE.LineBasicMaterial({ color: '#4a3a9c' })); e.position.copy(c.position); e.rotation.copy(c.rotation); head.add(e); });
    /* DNA inside: a double helix, yellow, coiled in the head */
    const helix = (ph0) => { const pts = []; for (let i = 0; i <= 120; i++) { const u = i / 120, a = u * Math.PI * 6 + ph0; pts.push(new THREE.Vector3(0.04 * Math.cos(a), -0.12 + 0.24 * u, 0.04 * Math.sin(a))); }
      return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.006, 8), mat('#E9B12E', { emissive: '#7a5a00', emissiveIntensity: 0.25, roughness: 0.4 })); };
    V.dna = new THREE.Group(); V.dna.add(helix(0)); V.dna.add(helix(Math.PI)); head.add(V.dna);
    /* collar, tail (hollow core in a sheath with rings), base plate, six bent tail fibres and short pins */
    V.collar = cyl(0.03, 0.03, 0.015, dark, 0, 0.142, 0, ph, 16);
    V.tail = new THREE.Group(); ph.add(V.tail);
    cyl(0.026, 0.026, 0.19, vioS, 0, 0.04, 0, V.tail, 16);
    for (let i = 0; i < 9; i++) cyl(0.029, 0.029, 0.008, dark, 0, -0.045 + i * 0.021, 0, V.tail, 16);
    V.plate = cyl(0.05, 0.05, 0.014, dark, 0, -0.06, 0, ph, 6);
    V.fibres = new THREE.Group(); ph.add(V.fibres);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; const k1 = [0.05 * Math.cos(a), -0.06, 0.05 * Math.sin(a)], k2 = [0.15 * Math.cos(a), -0.02, 0.15 * Math.sin(a)], k3 = [0.2 * Math.cos(a + 0.2), -0.16, 0.2 * Math.sin(a + 0.2)];
      const curve = new THREE.CatmullRomCurve3([k1, k2, k3].map(q => new THREE.Vector3(...q))); V.fibres.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.0045, 6), dark)); }
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; const p = cyl(0.003, 0.003, 0.035, dark, 0.03 * Math.cos(a), -0.08, 0.03 * Math.sin(a), V.fibres, 6); p.rotation.set(0.3 * Math.sin(a), 0, -0.3 * Math.cos(a)); }
  }

  [V.kit, V.lab, V.flat, V.pond, V.shelf, V.disp, V.studio].forEach(g => g.visible = false);
  /* the world's sun and sky light, so that the kitchen can be dark at night (restored every frame) */
  V.lights = scene.children.filter(l => l.isDirectionalLight || l.isHemisphereLight).map(l => [l, l.intensity]);
};

/* o.v71 = { kit: {hour (0..24 clock time), dawn 0..1, lamp 0..1, set 0..1 (milk -> দই), lid {y, x} or null, spoon [x, y, z] or null, full},
             lab: {drop, dropper [x, y, z] or null}, flat: true, pond: true, shelf: true,
             disp: {list of item keys to show, default all}, phage: {ry, show: 'all' or list of parts} } */
frameV3 = function (o) {
  _f71(o);
  const V = V71, q = o.v71 || {};
  V.kit.visible = !!q.kit; V.lab.visible = !!q.lab; V.flat.visible = !!q.flat; V.pond.visible = !!q.pond; V.shelf.visible = !!q.shelf; V.disp.visible = !!q.disp; V.studio.visible = !!q.phage;
  V.kLamp.intensity = 0; V.lights.forEach(([l, i]) => l.intensity = i);
  if (q.kit) { const k = q.kit, h = k.hour === undefined ? 22 : k.hour;
    V.ckH.rotation.z = -((h % 12) / 12) * Math.PI * 2; V.ckM.rotation.z = -(h % 1) * Math.PI * 2;
    const d = cl(k.dawn || 0); V.winM.color.setRGB(0.106 + (0.85 - 0.106) * d, 0.165 + (0.86 - 0.165) * d, 0.333 + (0.98 - 0.333) * d);
    const lamp = k.lamp === undefined ? 1 - d : k.lamp; V.bulb.material.emissiveIntensity = lamp; V.kLamp.intensity = 1.6 * lamp;
    const day = 0.22 + 0.78 * d; V.lights.forEach(([l, i]) => l.intensity = i * (l.isDirectionalLight ? d * d : day));   /* night: only the bulb lights the room */
    V.curdM.opacity = cl(k.set || 0); V.milkM.opacity = 1;
    V.lid.visible = !!k.lid; if (k.lid) V.lid.position.set(0.05 + (k.lid.x || 0), M1.TY + 0.072 + (k.lid.y || 0), M1.TZ + 0.05 + (k.lid.z || 0));
    V.spoon.visible = !!k.spoon; if (k.spoon) { V.spoon.position.set(k.spoon[0], M1.TY + k.spoon[1], M1.TZ + k.spoon[2]); V.dollop.visible = !!k.full; }
  }
  if (q.lab) { const L = q.lab; V.drop.visible = !!L.drop; V.dropper.visible = !!L.dropper;
    if (L.dropper) { V.dropper.position.set(L.dropper[0], M2.TY + L.dropper[1], M2.TZ + L.dropper[2]); V.dpDrop.visible = !!L.hang; V.dpDrop.position.set(0, -0.003 - (L.fall || 0), 0); } }
  if (q.disp) { const want = q.disp.show; Object.entries(V.items).forEach(([kk, m]) => m.visible = !want || want.includes(kk)); }
  if (q.phage) { const p = q.phage; V.phage.rotation.y = p.ry || 0; V.phage.rotation.x = p.rx || 0;
    const s = p.show || ['head', 'dna', 'collar', 'tail', 'fibres'];
    V.phage.children[0].visible = s.includes('head'); V.dna.visible = s.includes('dna'); V.collar.visible = s.includes('collar'); V.tail.visible = s.includes('tail'); V.plate.visible = V.fibres.visible = s.includes('fibres'); }
};

/* cameras of this video */
const CV71 = {
  /* kitchen table from the side at eye level, a little raised; the clock on the wall above at the right */
  kWide: () => ({ pos: [M1.X - 0.05, 1.4, M1.TZ + 2.05], look: [M1.X - 0.05, 1.32, M1.TZ - 0.4], fov: 50, level: true }),
  kPair: (d = 0.78, y = 0.34) => ({ pos: [M1.X - 0.13, M1.TY + y, M1.TZ + 0.08 + d], look: [M1.X - 0.13, M1.TY + 0.04, M1.TZ + 0.08], fov: 34, near: 0.03 }),
  kBowl: (d = 0.5, y = 0.2) => ({ pos: [M1.X + 0.05, M1.TY + y, M1.TZ + 0.05 + d], look: [M1.X + 0.05, M1.TY + 0.04, M1.TZ + 0.05], fov: 32, near: 0.03 }),
  kTop: (h = 0.32) => ({ pos: [M1.X + 0.05, M1.TY + h, M1.TZ + 0.052], look: [M1.X + 0.05, M1.TY + 0.05, M1.TZ + 0.05], fov: 40, up: [0, 0, -1], near: 0.02 }),
  /* lab: along the bench, and an orbit round the microscope (a = 0 from the front) */
  lBench: (dx = 0) => ({ pos: [M2.X + dx, M2.TY + 0.42, M2.TZ + 1.25], look: [M2.X + dx, M2.TY + 0.12, M2.TZ], fov: 40 }),
  lOrbit: (a, d = 0.8, y = 0.34) => ({ pos: [M2.X + M2.MX + d * Math.sin(a), M2.TY + y, M2.MZ + d * Math.cos(a)], look: [M2.X + M2.MX, M2.TY + 0.21, M2.MZ - 0.03], fov: 34, near: 0.03 }),
  /* straight down into the eyepiece, from h above it */
  lEye: (h) => ({ pos: [M2.X + M2.MX, M2.TY + M2.EYE + h * Math.cos(M2.EYEA), M2.MZ + M2.EYEZ + h * Math.sin(M2.EYEA)], look: [M2.X + M2.MX, M2.TY + M2.EYE, M2.MZ + M2.EYEZ], fov: 40, up: [0, Math.sin(M2.EYEA), -Math.cos(M2.EYEA)], near: 0.003 }),   /* looking down the tilted eyepiece */
  fWide: () => ({ pos: [M3.X - 0.3, 1.45, 1.4], look: [M3.X - 0.3, 0.8, M3.TZ], fov: 50, level: true }),
  fPot: (d = 0.55) => ({ pos: [M3.X + 0.05, M3.TY + 0.32, M3.TZ + d], look: [M3.X + 0.05, M3.TY + 0.08, M3.TZ], fov: 34, near: 0.03 }),
  /* pond: from the near bank, panning along x (dx) */
  pond: (dx = 0, y = 1.6, d = 7.5, ly = -0.2) => ({ pos: [M4.X + dx, y, d], look: [M4.X + dx * 0.6, ly, 0], fov: 46 }),
  pondIn: (x, z, d = 1.4) => ({ pos: [M4.X + x, M4.WY + 0.9, z + d], look: [M4.X + x, M4.WY, z], fov: 40 }),
  shelf: (dx = 0, d = 1.3, y = 1.05, fov = 40) => ({ pos: [M5.X + dx, y, -1.0 + d], look: [M5.X + dx, 0.92, -1.0], fov, level: true }),
  /* display table, from the front and raised; or a close look at one thing (x, z table-local) */
  dWide: () => ({ pos: [M6.X, M6.TY + 0.75, M6.TZ + 1.05], look: [M6.X, M6.TY, M6.TZ - 0.02], fov: 44 }),
  dAt: (x, z, d = 0.32, y = 0.22, fov = 34) => ({ pos: [M6.X + x, M6.TY + y, M6.TZ + z + d], look: [M6.X + x, M6.TY + 0.02, M6.TZ + z], fov, near: 0.02 }),
  dTop: (x, z, h = 0.6, fov = 44) => ({ pos: [M6.X + x, M6.TY + h, M6.TZ + z + 0.001], look: [M6.X + x, M6.TY, M6.TZ + z], fov, up: [0, 0, -1], near: 0.02 }),
  phage: (d = 1.6, fov = 34) => ({ pos: [M7.X, M7.Y + 0.15, M7.Z + d], look: [M7.X, M7.Y + 0.15, M7.Z], fov, level: true })
};
