/* Class 8 chapter 5 videos 2 and 3 (স্নায়ুতন্ত্র ও মস্তিষ্ক; মেরুরজ্জু, প্রতিবর্ত ক্রিয়া ও রেচন): new places and things, through the
   same hooks (buildV3 / frameV3) as the zone files before it. Metres. Each is shown only when its key is given in o.v852.
   N1 (x 16000) a narrow lane (গলি) between city houses: street cricket; a taped tennis ball flies on a parabola to your eyes.
   N2 (x 16100) a bedroom in a city flat at night: bed with a কাঁথা, a wall clock, a window onto the night.
   N3 (x 16200) a village canal with a bamboo সাঁকো (no trees or plants, rule 04).
   CNS (x 16300) a glowing nervous-system model in a dark studio, as in a medical photograph (my notes of 2026-12-12): a pink folded
       brain (cerebrum in two halves, midbrain, cerebellum, pons, medulla) with no skull, the glowing spinal cord inside a see-through
       backbone, a pair of nerves at each vertebra, and one arm's nerve out to the fingers of a see-through hand; a light pulse runs
       along the routes hand-brain, brain-hand, hand-cord, cord-hand (চিত্র ৫.৪ and ৫.৫ by their parts, rule 04). The brain's front
       looks to −x, so a camera at +z sees it from the side, as the book's figure does.
   PH a phone with an exam result on the study table of chapter 6 (Q8.DT); LT a letter on the village-room table (Q8.VR);
   KH a khata on the study table whose page shows a brain drawing growing (নিজে করো of video 2).
   Model colours: bone cream, brain pink-grey; a part being named takes its quantity's light colour (C852). */
const Q852 = {
  LN: { X: 16000, W: 3.4, BALL_R: 0.034 },
  BR: { X: 16100, W: 3.8, D: 3.2, H: 2.8 },
  CN: { X: 16200, WY: -0.6, HALF: 3.4 },
  CNS: { X: 16300, Z: 0, BASE: 0.75 }
};
/* the colours of the parts of the nervous system, the same in both videos (plan): light shades over a 3D picture */
const C852 = { sens: '#7FD1FF', mot: '#FF8FD0', syn: '#FFC83D', cer: '#7CE38B', mid: '#FF6B5E', cbl: '#B9A8FF', pons: '#9C8BF0', med: '#D4C9FF', cord: '#FFE08A' };
/* the ball's flight in N1: thrown from 9.4 m up the lane, caught 0.55 m in front of your eyes; T = 0.8 s, g = 9.8 m/s² */
const BALL852 = (() => { const p0 = [Q852.LN.X + 0.25, 1.62, -8.85], p1 = [Q852.LN.X + 0.16, 1.40, 0.42], T = 0.8, g = 9.8;
  const vx = (p1[0] - p0[0]) / T, vz = (p1[2] - p0[2]) / T, vy = (p1[1] - p0[1] + 0.5 * g * T * T) / T;
  return { p0, p1, T, at: t => { t = Math.max(0, Math.min(T, t)); return [p0[0] + vx * t, p0[1] + vy * t - 0.5 * g * t * t, p0[2] + vz * t]; } }; })();

/* the model's height on the bench, known before the world is built: the same sums as the backbone below */
const CNSY852 = (() => { let y = -0.07; for (let i = 0; i < 22; i++) { const f = i / 21; y -= (0.011 + 0.012 * f) + (0.004 + 0.002 * f); } return Q852.CNS.BASE - (y - 0.03 - 0.0125); })();
let V852 = null;
const _b852 = buildV3, _f852 = frameV3;

buildV3 = function (k) {
  _b852(k);
  const { scene, box, cyl, mat, canvasTex } = k;
  const V = V852 = {}, v = (x, y, z) => new THREE.Vector3(x, y, z);
  const plane = (w, h, m, parent, x, y, z, rx = 0, ry = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); p.receiveShadow = true; parent.add(p); return p; };
  const sph = (r, m, p, x, y, z, seg = 24) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), m); s.position.set(x, y, z); s.castShadow = s.receiveShadow = true; p.add(s); return s; };
  const tubeOf = (pts, r, m, p, seg = 32, rs = 10) => { const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, rs), m); t.castShadow = t.receiveShadow = true; p.add(t); return t; };
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const txt = (w, h, f) => canvasTex(w, h, f);

  /* ================= CNS: a glowing nervous-system model in a dark studio (my notes of 2026-12-12: no skull, a realistic pink brain
     as in a photograph, the nerves glowing as in a medical picture; rule 04: no body outline, the system by its parts: brain, spinal
     cord in a see-through backbone, nerve pairs, and one arm's nerves out to a see-through hand) ================= */
  {
    /* the studio: a dark navy floor and a curved backdrop that glows a little in the middle (unlit, like a photo background) */
    { const S = new THREE.Group(); S.position.set(Q852.CNS.X, 0, Q852.CNS.Z); scene.add(S); V.studio = S;
      const bgT = txt(1024, 512, (g, w, h) => { const r = g.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.5, w * 0.62); r.addColorStop(0, '#24345e'); r.addColorStop(0.55, '#0f1a36'); r.addColorStop(1, '#070c1c'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
      const bd = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 7, 64, 1, true), new THREE.MeshBasicMaterial({ map: bgT, side: THREE.BackSide }));
      bd.position.set(0, 3.0, 0); S.add(bd);
      { const top = new THREE.Mesh(new THREE.CircleGeometry(3.2, 48), new THREE.MeshBasicMaterial({ color: '#070c1c', side: THREE.DoubleSide })); top.rotation.x = Math.PI / 2; top.position.y = 6.4; S.add(top); }
      const fl = new THREE.Mesh(new THREE.CircleGeometry(3.2, 64), new THREE.MeshStandardMaterial({ color: '#0b1226', roughness: 0.6, metalness: 0.2 })); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.001; fl.receiveShadow = true; S.add(fl);
      /* a low black plinth the model stands on */
      const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, Q852.CNS.BASE, 48), new THREE.MeshStandardMaterial({ color: '#141a2a', roughness: 0.35, metalness: 0.4 })); pl.position.y = Q852.CNS.BASE / 2; pl.castShadow = pl.receiveShadow = true; S.add(pl);
      /* studio lights: a soft key from the front left and a cool rim from behind, so the brain reads in the dark */
      V.keyL = new THREE.PointLight('#fff1e6', 1.4, 4, 1.6); V.keyL.position.set(-0.9, Q852.CNS.BASE + 1.2, 1.2); S.add(V.keyL);
      V.rimL = new THREE.PointLight('#8fb8ff', 1.0, 4, 1.6); V.rimL.position.set(0.6, Q852.CNS.BASE + 1.0, -1.1); S.add(V.rimL); }

    const G = V.cns = new THREE.Group(); G.position.set(Q852.CNS.X, Q852.CNS.BASE + 0.80, Q852.CNS.Z); G.rotation.y = -Math.PI / 2; scene.add(G);
    /* a part of the brain: wet pink tissue as in a photograph; a part being named is tinted towards its colour */
    const brainMat = (c, vc = true) => { const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.5, vertexColors: vc, transparent: true, opacity: 1 }); m.userData.base = new THREE.Color(c); return m; };
    /* an ellipsoid with winding grooves (sulci) where a sum of waves crosses zero; deep red-brown in the grooves */
    function folded(rx, ry, rz, depth, freq, seed, flatSide = 0, seg = 220, nw = 3) {
      const geo = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.66)), p = geo.attributes.position, col = [];
      const a = []; let q = seed; const r2 = () => (q = (q * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < nw; i++) { const t = r2() * 6.28, u = r2() * 2 - 1, w = Math.sqrt(1 - u * u); a.push([w * Math.cos(t), u, w * Math.sin(t), freq * (0.7 + 0.6 * r2()), r2() * 6.28]); }
      for (let i = 0; i < p.count; i++) {
        let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        /* domain warp: bend the coordinates by a slow field so the zero lines wind like real sulci */
        const wx = x + 0.22 * Math.sin(5.1 * y + 3.3 * z + seed), wy = y + 0.22 * Math.sin(4.7 * z + 2.9 * x + seed * 0.7), wz = z + 0.22 * Math.sin(5.3 * x + 3.1 * y + seed * 1.3);
        let f = 0; a.forEach(([ax, ay, az, k, ph]) => { f += Math.sin(k * (ax * wx + ay * wy + az * wz) + ph); });
        const g = Math.exp(-(f * f) / 0.07);                    /* 1 in a groove, 0 on a fold: thin dark grooves */
        const bulge = 1 + 0.02 * Math.min(1, Math.abs(f) * 0.9);  /* each fold rounded between its grooves */
        const d = (1 - depth * g) * bulge;
        if (flatSide && x * flatSide < 0) x *= 0.32;              /* the flat inner face of a hemisphere */
        if (y < -0.45) y = -0.45 + (y + 0.45) * 0.7;              /* a flatter base */
        p.setXYZ(i, x * rx * d, y * ry * d, z * rz * d);
        col.push(1 - 0.45 * g, 1 - 0.7 * g, 1 - 0.68 * g);
      }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals(); return geo;
    }
    /* brain (model-local: +z front, +y up, x to the side) */
    const B = V.brain = new THREE.Group(); G.add(B);
    V.parts = {};
    const cerM = brainMat('#f2aea4'); V.parts.cer = [cerM];
    [-1, 1].forEach((s, i) => { const h = new THREE.Mesh(folded(0.0345, 0.054, 0.084, 0.05, 13, 11 + i * 7, -s), cerM); h.position.set(s * 0.0355, 0.04, 0.004); h.castShadow = h.receiveShadow = true; B.add(h); });
    const cblM = brainMat('#e9a198'); V.parts.cbl = [cblM];
    { const geo = new THREE.SphereGeometry(1, 96, 64), p = geo.attributes.position, col = [];
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = Math.sin(y * 46 + z * 6), g = Math.exp(-(f * f) / 0.08), d = 1 - 0.08 * g;
        p.setXYZ(i, x * 0.049 * d, y * 0.025 * d, z * 0.031 * d); col.push(1 - 0.35 * g, 1 - 0.58 * g, 1 - 0.56 * g); }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, cblM); m.position.set(0, 0.006, -0.048); m.rotation.x = -0.25; m.scale.set(0.88, 0.85, 0.84); m.castShadow = true; B.add(m); }
    const midM = brainMat('#e8a198', false); V.parts.mid = [midM];
    { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0125, 0.0135, 0.026, 24), midM); m.position.set(0, 0.011, -0.006); m.rotation.x = 0.35; B.add(m); }
    const ponsM = brainMat('#eda69c', false); V.parts.pons = [ponsM];
    { const m = sph(0.0165, ponsM, B, 0, -0.012, -0.008, 32); m.scale.set(1.0, 1.05, 1.15); }
    const medM = brainMat('#eaa298', false); V.parts.med = [medM];
    { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0125, 0.0068, 0.04, 32), medM); m.position.set(0, -0.042, -0.018); m.rotation.x = 0.32; B.add(m);
      const c = sph(0.0068, medM, B, 0, -0.0605, -0.0245, 20); void c; }
    /* meninges: a thin see-through skin over the brain */
    V.cerShine = 0;
    V.menM = new THREE.MeshStandardMaterial({ color: '#f1d2c4', roughness: 0.4, transparent: true, opacity: 0, depthWrite: false });
    { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), V.menM); m.scale.set(0.074, 0.058, 0.093); m.position.set(0, 0.044, 0.002); B.add(m); V.men = m; }

    /* the backbone as see-through blue bone (as an X-ray picture shows it), so the glowing cord inside is seen */
    const ghost = new THREE.MeshPhysicalMaterial({ color: '#a9c8ee', roughness: 0.3, transparent: true, opacity: 0.26, depthWrite: false, emissive: '#1e3a6e', emissiveIntensity: 0.35, side: THREE.DoubleSide });
    const N = 22; let y = -0.07;
    const curve = yy => -0.024 + 0.02 * Math.sin((yy + 0.07) / 0.62 * Math.PI * 1.6);
    const cordPts = [v(0, -0.06, -0.0245), v(0, -0.068, -0.03)];
    V.verts = []; V.nerves = [];
    const nerveM = V.nerveM = new THREE.MeshStandardMaterial({ color: '#ffbf5a', roughness: 0.5, emissive: '#ff9a2e', emissiveIntensity: 0.55 });
    V.cordM = new THREE.MeshStandardMaterial({ color: '#ffd27a', roughness: 0.45, emissive: '#ffa53a', emissiveIntensity: 0.6 });
    for (let i = 0; i < N; i++) {
      const f = i / (N - 1), r = 0.011 + 0.016 * f * f + 0.004 * f, h = 0.011 + 0.012 * f, gap = 0.004 + 0.002 * f;
      const z = curve(y - h / 2), vg = new THREE.Group(); vg.position.set(0, y - h / 2, z); G.add(vg); V.verts.push(vg);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.04, h, 24), ghost); body.renderOrder = 4; vg.add(body);
      const cz = -(r + 0.0085);   /* the canal centre behind the body */
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.0085, 0.0032 + 0.0015 * f, 8, 20, Math.PI), ghost); arch.rotation.set(Math.PI / 2, 0, Math.PI); arch.position.set(0, 0, cz); arch.renderOrder = 4; vg.add(arch);
      [-1, 1].forEach(s => { const tp = new THREE.Mesh(new THREE.BoxGeometry(0.018 + 0.008 * f, 0.005, 0.006), ghost); tp.position.set(s * (0.018 + 0.004 * f), 0, cz); tp.rotation.z = s * 0.15; tp.renderOrder = 4; vg.add(tp); });
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.007, 0.022 + 0.008 * f), ghost); sp.position.set(0, -0.004, cz - 0.017); sp.rotation.x = 0.55; sp.renderOrder = 4; vg.add(sp);
      cordPts.push(v(0, y - h / 2, z + cz));
      /* a pair of spinal nerves leaving just below each vertebra, out to the side and down, each splitting once */
      const ny = y - h - gap / 2, nz = curve(ny) - (r + 0.0085), L = 0.07 + 0.05 * f;
      [-1, 1].forEach(s => { if (s > 0 && i === 4) return;   /* the arm's nerve leaves here (below) */
        const p1 = v(s * L * 0.55, ny - 0.012, nz + 0.012);
        V.nerves.push(tubeOf([v(0, ny, nz), v(s * 0.02, ny - 0.002, nz + 0.003), p1], 0.0016, nerveM, G, 10, 6));
        V.nerves.push(tubeOf([p1, v(s * L * 0.8, ny - 0.03, nz + 0.03), v(s * L, ny - 0.05, nz + 0.04)], 0.0011, nerveM, G, 10, 5));
        V.nerves.push(tubeOf([p1, v(s * L * 0.85, ny - 0.02, nz - 0.01), v(s * L * 1.05, ny - 0.03, nz - 0.03)], 0.0011, nerveM, G, 10, 5)); });
      if (i === 4) V.entry = v(0, ny, nz);
      y -= h + gap;
    }
    V.cordEnd = y;
    V.cord = tubeOf(cordPts, 0.0058, V.cordM, G, 120, 12);
    V.cordPts = cordPts;

    /* one arm (the side towards the side camera, +x) hanging and bent a little forward: its nerve from the cord to the fingers,
       inside a see-through blue forearm and hand (an X-ray picture, not a person: the arm ends above the elbow, rule 05) */
    { const e = V.entry, sh = v(0.15, e.y - 0.02, e.z + 0.03), el = v(0.17, sh.y - 0.27, sh.z + 0.04), wr = v(0.15, el.y + 0.02, el.z + 0.25);
      const hd = wr.clone().sub(el).normalize();                       /* the hand goes on along the forearm */
      const pc = wr.clone().add(hd.clone().multiplyScalar(0.05));      /* the middle of the palm */
      V.armPts = [v(0, e.y, e.z), v(0.05, e.y - 0.006, e.z + 0.01), sh, el, wr, pc];
      V.nerves.push(tubeOf(V.armPts, 0.0024, nerveM, G, 80, 8));
      /* side branches along the arm */
      [[sh, el, 0.35, 1], [sh, el, 0.7, -1], [el, wr, 0.4, 1], [el, wr, 0.75, -1]].forEach(([a, b, k, s]) => { const p = a.clone().lerp(b, k);
        V.nerves.push(tubeOf([p, p.clone().add(v(0.015 * s, -0.02, 0.025 * s)), p.clone().add(v(0.02 * s, -0.05, 0.03 * s))], 0.0011, nerveM, G, 8, 5)); });
      /* the hand: palm facing the body (−x), fingers on along the forearm; a nerve branch into each finger */
      const side = v(1, 0, 0), up = hd.clone(), across = side.clone().cross(up).normalize();   /* across: thumb side to little finger */
      const tips = []; V.fingerTips = tips;
      [-1.5, -0.5, 0.5, 1.5].forEach((j, i) => { const L = [0.075, 0.085, 0.08, 0.065][i], base = pc.clone().add(up.clone().multiplyScalar(0.045)).add(across.clone().multiplyScalar(0.019 * j));
        tips.push(base.clone().add(up.clone().multiplyScalar(L - 0.008)).add(across.clone().multiplyScalar(0.004 * j))); });
      const thumbTip = pc.clone().add(across.clone().multiplyScalar(-0.055)).add(up.clone().multiplyScalar(0.035)).add(side.clone().multiplyScalar(-0.012)); tips.unshift(thumbTip);
      tips.forEach((tp, i) => V.nerves.push(tubeOf([pc, pc.clone().lerp(tp, 0.5).add(side.clone().multiplyScalar(-0.002)), tp], 0.0012, nerveM, G, 12, 6)));
      V.indexTip = tips[1];
      /* see-through skin over the arm and hand */
      const skinG = new THREE.MeshPhysicalMaterial({ color: '#8fb6ea', roughness: 0.35, transparent: true, opacity: 0.2, depthWrite: false, emissive: '#16305c', emissiveIntensity: 0.4 });
      const limb = (a, b, r0, r1) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, d.length(), 24, 1, true), skinG);
        m.position.copy(a.clone().add(b).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(v(0, 1, 0), d.normalize()); m.renderOrder = 5; G.add(m);
        const j = new THREE.Mesh(new THREE.SphereGeometry(r1, 20, 14), skinG); j.position.copy(b); j.renderOrder = 5; G.add(j); return m; };
      /* the upper arm fades out towards the shoulder (an arm part, not a body) */
      limb(sh.clone().lerp(el, 0.45), el, 0.036, 0.033); limb(el, wr, 0.033, 0.024);
      { const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), skinG); palm.scale.set(0.014, 0.048, 0.042); palm.position.copy(pc.clone().add(up.clone().multiplyScalar(0.005)));
        palm.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side, up, across)); palm.renderOrder = 5; G.add(palm); }
      tips.forEach((tp, i) => { const b0 = i === 0 ? pc.clone().add(across.clone().multiplyScalar(-0.03)) : pc.clone().add(up.clone().multiplyScalar(0.04)).add(across.clone().multiplyScalar(0.019 * (i - 2.5)));
        const d = tp.clone().sub(b0), r = i === 0 ? 0.0095 : 0.0082, m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.005, d.length() - r), 6, 14), skinG);
        m.position.copy(b0.clone().add(tp).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(v(0, 1, 0), d.normalize()); m.renderOrder = 5; G.add(m); });
    }

    /* the pulse: a bright bead with a short fading trail, and a small light that moves with it */
    V.pulse = []; for (let i = 0; i < 2; i++) { const pg = new THREE.Group(); G.add(pg); const beads = [];
      for (let j = 0; j < 7; j++) { const m = new THREE.Mesh(new THREE.SphereGeometry(j ? 0.0045 * (1 - j / 9) : 0.0075, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 1, depthTest: false })); m.renderOrder = 9; pg.add(m); beads.push(m); }
      const halo = new THREE.Mesh(new THREE.SphereGeometry(0.016, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, depthTest: false, blending: THREE.AdditiveBlending })); halo.renderOrder = 9; pg.add(halo);
      const pl = new THREE.PointLight('#ffffff', 0, 0.25, 2); pg.add(pl); V.pulse.push({ g: pg, beads, halo, pl }); pg.visible = false; }
    /* the routes: polylines in model-local metres */
    { const up = V.cordPts.slice(0, 7).reverse();                      /* from the arm's entry up the cord to the brain stem */
      const brain = [v(0, -0.04, -0.016), v(0, 0.0, -0.006), v(0, 0.04, 0.004)];
      const arm = [V.indexTip, ...V.armPts.slice().reverse()];          /* fingertip to the entry */
      V.routes = { 'hand-cord': arm, 'cord-brain': [V.armPts[0], ...up.slice(1), ...brain] };
      V.routes['hand-brain'] = [...arm, ...V.routes['cord-brain'].slice(1)];
      ['hand-cord', 'cord-brain', 'hand-brain'].forEach(k => { V.routes[k.split('-').reverse().join('-')] = V.routes[k].slice().reverse(); }); }

    V.cnsBaseY = V.cordEnd - 0.03 - 0.0125;
    /* the model stands on its plinth: a thin clear rod from the plinth to the backbone's lower end */
    G.position.y = Q852.CNS.BASE - V.cnsBaseY;
    { const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.045, 12), new THREE.MeshPhysicalMaterial({ color: '#cfe6ff', roughness: 0.1, transparent: true, opacity: 0.5 })); rod.position.set(0, V.cnsBaseY + 0.0225, curve(V.cordEnd) - 0.02); G.add(rod); }
    V.cnsY = G.position.y;
    /* a new wall chart for this lab, over the old one: "স্নায়ুতন্ত্র" (heading only) */
    const ch = new THREE.MeshBasicMaterial({ map: txt(512, 360, (g, w, h) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a3f98'; g.fillRect(0, 0, w, 92); g.fillStyle = '#fff'; g.font = '700 60px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('স্নায়ুতন্ত্র', w / 2, 68);
      g.fillStyle = '#3a3a5a'; g.font = '600 34px "Hind Siliguri"'; g.textAlign = 'left'; ['১. মডেল সাবধানে ধরো', '২. প্রতিটি অংশের নাম মিলাও', '৩. কাজ শেষে জায়গায় রাখো'].forEach((s2, i) => g.fillText(s2, 36, 160 + i * 64)); }) });
    V.chart = plane(0.8, 0.5625, ch, scene, M2.X - 1.1, 1.7, -M2.D / 2 + 0.02);
  }

  /* ================= N1: the lane ================= */
  {
    const L = Q852.LN, G = V.lane = new THREE.Group(); G.position.x = L.X; scene.add(G);
    const road = txt(512, 512, (g, w, h) => { g.fillStyle = '#6d6a66'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { const c = 70 + rnd() * 70; g.fillStyle = `rgba(${c},${c},${c - 6},0.35)`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
      g.strokeStyle = 'rgba(40,40,40,0.35)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(rnd() * w, rnd() * h); g.lineTo(rnd() * w, rnd() * h); g.stroke(); } });
    road.wrapS = road.wrapT = THREE.RepeatWrapping; road.repeat.set(2, 16);
    plane(L.W, 60, new THREE.MeshStandardMaterial({ map: road, roughness: 0.95 }), G, 0, 0.001, -24, -Math.PI / 2);
    /* a covered drain along each side, then the house walls */
    [-1, 1].forEach(s => { box(0.35, 0.06, 60, mat('#8d8a83'), s * (L.W / 2 - 0.18), 0.03, -24, G); });
    const walls = ['#e9dcc0', '#d9c2a6', '#cfdccc', '#c9d8e6', '#e6cfc4', '#dcd6cb', '#e3d39a'];
    const facade = (w, hgt, wall, seed) => txt(Math.round(w * 64), Math.round(hgt * 64), (g, W, H) => { let q = seed; const r2 = () => (q = (q * 16807) % 2147483647) / 2147483647;
      g.fillStyle = wall; g.fillRect(0, 0, W, H); for (let i = 0; i < 20; i++) { g.fillStyle = `rgba(60,50,40,${0.02 + 0.04 * r2()})`; g.fillRect(r2() * W, 0, 6 + r2() * 20, H); }
      const fl = Math.round(hgt / 3), fh = H / fl, n = Math.max(1, Math.round(w / 2.2));
      for (let f = 0; f < fl; f++) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, f * fh - 4, W, 8);
        for (let j = 0; j < n; j++) { const cx = (j + 0.5) * W / n, y0 = f * fh + fh * 0.28, ww = 52, hh = fh * 0.42;
          if (f === fl - 1 && j === 0) { g.fillStyle = '#5a3a22'; g.fillRect(cx - 40, H - fh * 0.75, 80, fh * 0.75); g.fillStyle = '#7a5232'; g.fillRect(cx - 34, H - fh * 0.7, 68, fh * 0.7); continue; }
          g.fillStyle = '#3d4d5c'; g.fillRect(cx - ww / 2, y0, ww, hh); g.fillStyle = 'rgba(160,200,230,0.55)'; g.fillRect(cx - ww / 2 + 4, y0 + 4, ww / 2 - 6, hh - 8); g.fillRect(cx + 2, y0 + 4, ww / 2 - 6, hh - 8);
          g.strokeStyle = '#2a2f33'; g.lineWidth = 3; for (let b = cx - ww / 2 + 7; b < cx + ww / 2; b += 9) { g.beginPath(); g.moveTo(b, y0); g.lineTo(b, y0 + hh); g.stroke(); }
          g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(cx - ww / 2 - 8, y0 - 10, ww + 16, 8); } } });
    let zc = 3;
    [-1, 1].forEach((s, si) => { let z = 3; let i = si * 3;
      while (z > -48) { const w = 5 + ((i * 37) % 4), hgt = 9 + ((i * 53) % 3) * 3, m = new THREE.MeshStandardMaterial({ map: facade(w, hgt, walls[i % walls.length], 100 + i), roughness: 0.95 });
        const b = box(1.2, hgt, w, mat(walls[i % walls.length]), s * (L.W / 2 + 0.6), hgt / 2, z - w / 2, G);
        plane(w, hgt, m, G, s * (L.W / 2 - 0.004), hgt / 2, z - w / 2, 0, -s * Math.PI / 2); void b;
        /* a concrete sunshade (সানশেড) just above every window, from the same numbers that paint the windows on the facade:
           floors 3 m, window top at 0.28 of the floor from its top, window 52 px = 0.81 m wide, n windows evenly along the wall;
           the facade's left edge runs to +z on the right wall (s = 1) and to −z on the left wall (my note of 2026-12-12) */
        { const fl = Math.round(hgt / 3), n = Math.max(1, Math.round(w / 2.2)), zc = z - w / 2, shadeM = mat('#bdb6a8', { roughness: 0.9 });
          for (let f = 0; f < fl; f++) for (let j = 0; j < n; j++) { if (f === fl - 1 && j === 0) continue;
            const top = hgt - (f * 3 + 3 * 0.28), wz = zc + s * ((j + 0.5) * w / n - w / 2);
            box(0.42, 0.07, 1.1, shadeM, s * (L.W / 2 - 0.21), top + 0.1, wz, G); } }
        z -= w + 0.02; i++; } zc = z; });
    void zc;
    /* electric wires across the lane */
    [-3, -10, -18].forEach(z => { for (let j = 0; j < 3; j++) { const w = cyl(0.006, 0.006, L.W + 1.6, mat('#1f1f22'), 0, 5.2 + j * 0.25 - 0.2 * (j % 2), z, G, 6); w.rotation.z = Math.PI / 2; w.castShadow = false; } });
    /* a brick wicket at the far end: three bricks on edge in a stack */
    for (let j = 0; j < 3; j++) box(0.19, 0.06, 0.09, mat(j % 2 ? '#a8492f' : '#b5553a'), 0.25, 0.03 + j * 0.06, -10.2, G);
    /* the taped tennis ball: yellow-green felt with a band of white tape */
    const bt = txt(256, 128, (g, w, h) => { g.fillStyle = '#d4e33b'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,200,${0.1 + 0.2 * rnd()})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
      g.fillStyle = '#efece2'; g.fillRect(0, h * 0.36, w, h * 0.3); g.strokeStyle = 'rgba(150,150,140,0.6)'; g.lineWidth = 2; [0.36, 0.66].forEach(f => { g.beginPath(); g.moveTo(0, h * f); g.lineTo(w, h * f); g.stroke(); }); });
    V.ball = sph(L.BALL_R, new THREE.MeshStandardMaterial({ map: bt, roughness: 0.7 }), scene, 0, 0, 0, 28);
  }

  /* ================= N2: a bedroom at night ================= */
  {
    const R = Q852.BR, G = V.bed = new THREE.Group(); G.position.x = R.X; scene.add(G);
    const fl = txt(256, 256, (g, w, h) => { g.fillStyle = '#d9d4c8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b7b0a2'; g.lineWidth = 5; g.strokeRect(2, 2, w - 4, h - 4); }); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(R.W / 0.6, R.D / 0.6);
    plane(R.W, R.D, new THREE.MeshStandardMaterial({ map: fl, roughness: 0.6 }), G, 0, 0, 0, -Math.PI / 2);
    const wm = mat('#b9cbe0', { roughness: 0.95 });
    box(R.W, R.H, 0.1, wm, 0, R.H / 2, -R.D / 2 - 0.05, G); box(0.1, R.H, R.D, wm, -R.W / 2 - 0.05, R.H / 2, 0, G); box(0.1, R.H, R.D, wm, R.W / 2 + 0.05, R.H / 2, 0, G);
    box(R.W + 0.2, 0.1, R.D + 2, mat('#e8e8e8'), 0, R.H + 0.05, 0.5, G);
    /* window on the back wall: the night city, a few lit windows */
    const nt = txt(400, 300, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b1430'); gr.addColorStop(1, '#1d2a55'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,230,${0.3 + 0.5 * rnd()})`; g.fillRect(rnd() * w, rnd() * h * 0.4, 2, 2); }
      g.fillStyle = '#0a0f1f'; [[0, 140, 120, 160], [130, 110, 110, 190], [250, 160, 150, 140]].forEach(([x, y, ww, hh]) => g.fillRect(x, y, ww, hh));
      g.fillStyle = '#f2c66a'; [[30, 180], [70, 220], [160, 150], [190, 230], [290, 200], [340, 240]].forEach(([x, y]) => g.fillRect(x, y, 16, 20));
      g.fillStyle = '#e9edf5'; g.beginPath(); g.arc(330, 60, 22, 0, 7); g.fill(); });
    plane(1.0, 0.8, new THREE.MeshBasicMaterial({ map: nt }), G, 0.9, 1.6, -R.D / 2 + 0.006);
    [[0.9, 2.02, 1.1, 0.05], [0.9, 1.18, 1.1, 0.05], [0.37, 1.6, 0.05, 0.9], [1.43, 1.6, 0.05, 0.9], [0.9, 1.6, 0.03, 0.8]].forEach(([x, y, w, h]) => box(w, h, 0.05, mat('#f2f2ee'), x, y, -R.D / 2 + 0.02, G));
    for (let b = 0.42; b < 1.4; b += 0.1) box(0.012, 0.8, 0.012, mat('#2a2f33', { metalness: 0.6 }), b, 1.6, -R.D / 2 + 0.06, G);
    /* the bed: wooden frame, mattress, pillow and a কাঁথা */
    const wd = mat('#6e4527', { roughness: 0.6 });
    box(1.4, 0.32, 2.0, wd, -0.8, 0.16, -0.45, G); box(1.4, 0.75, 0.06, wd, -0.8, 0.375, -1.45, G);
    box(1.32, 0.16, 1.92, mat('#f1efe6', { roughness: 0.9 }), -0.8, 0.4, -0.45, G);
    const pil = sph(1, mat('#ffffff', { roughness: 0.9 }), G, -0.8, 0.53, -1.22, 24); pil.scale.set(0.42, 0.07, 0.17);
    const kt = txt(512, 512, (g, w, h) => { g.fillStyle = '#b5373d'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2d28a'; g.lineWidth = 3;
      for (let y = 8; y < h; y += 12) { g.beginPath(); for (let x = 0; x <= w; x += 8) g.lineTo(x, y + 3 * Math.sin(x / 12)); g.stroke(); }
      g.strokeStyle = '#2f6e5f'; g.lineWidth = 10; g.strokeRect(20, 20, w - 40, h - 40); g.strokeStyle = '#f2d28a'; g.lineWidth = 4; g.strokeRect(44, 44, w - 88, h - 88);
      g.fillStyle = '#2f6e5f'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(w / 2, h / 2, 40 + i * 30, 0, 7); g.lineWidth = 6; g.strokeStyle = i % 2 ? '#2f6e5f' : '#f2d28a'; g.stroke(); } });
    const kg = new THREE.BoxGeometry(1.36, 0.05, 1.3, 20, 1, 20), kp = kg.attributes.position;
    for (let i = 0; i < kp.count; i++) { const x = kp.getX(i), z = kp.getZ(i); kp.setY(i, kp.getY(i) + 0.03 * Math.sin(x * 6) * Math.sin(z * 5) + 0.06 * Math.exp(-((x + 0.1) ** 2 + (z - 0.1) ** 2) / 0.12)); }
    kg.computeVertexNormals(); const kq = new THREE.Mesh(kg, new THREE.MeshStandardMaterial({ map: kt, roughness: 0.95 })); kq.position.set(-0.8, 0.5, -0.12); kq.castShadow = kq.receiveShadow = true; G.add(kq);
    /* a wall clock on the right wall */
    const ck = V.bclock = new THREE.Group(); ck.position.set(R.W / 2 - 0.02, 1.95, -0.6); ck.rotation.y = -Math.PI / 2; G.add(ck);
    { const face = txt(256, 256, (g, w, h) => { g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#1a1a2e';
        for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30; g.lineWidth = i % 5 ? 2 : 6; g.beginPath(); g.moveTo(128 + 112 * Math.sin(a), 128 - 112 * Math.cos(a)); g.lineTo(128 + (i % 5 ? 104 : 94) * Math.sin(a), 128 - (i % 5 ? 104 : 94) * Math.cos(a)); g.stroke(); }
        g.fillStyle = '#1a1a2e'; g.font = '700 30px "Hind Siliguri"'; g.textAlign = 'center'; g.textBaseline = 'middle'; '১২৩৪৫৬৭৮৯'.split('').concat(['১০', '১১']).forEach((d, i) => { const n = i + 1, a = n * Math.PI / 6; g.fillText(n === 12 ? '১২' : (n <= 9 ? d : (n === 10 ? '১০' : '১১')), 128 + 76 * Math.sin(a), 130 - 76 * Math.cos(a)); }); });
      const rim = cyl(0.17, 0.17, 0.04, mat('#2a2f33'), 0, 0, 0, ck, 40); rim.rotation.x = Math.PI / 2;
      const f = new THREE.Mesh(new THREE.CircleGeometry(0.155, 48), new THREE.MeshStandardMaterial({ map: face, roughness: 0.5 })); f.position.z = 0.021; ck.add(f);
      const hand = (len, w, c, z) => { const hg = new THREE.Group(); hg.position.z = z; ck.add(hg); box(w, len, 0.003, mat(c), 0, len / 2 - 0.012, 0, hg, false); return hg; };
      V.bH = hand(0.08, 0.012, '#1a1a2e', 0.024); V.bM = hand(0.12, 0.008, '#1a1a2e', 0.027); }
    /* a small blue night lamp on a shelf, and the room's dim light */
    box(0.4, 0.5, 0.35, wd, 0.25, 0.25, -1.3, G);
    const nl = sph(0.05, new THREE.MeshStandardMaterial({ color: '#9fc8ff', emissive: '#6fa8ff', emissiveIntensity: 1.2 }), G, 0.25, 0.56, -1.3, 20); void nl;
    V.nightL = new THREE.PointLight('#7fa8ff', 0, 6, 1.5); V.nightL.position.set(0.25, 0.8, -1.1); G.add(V.nightL);
    V.moonL = new THREE.PointLight('#c8d6ff', 0, 7, 1.2); V.moonL.position.set(0.9, 1.7, -R.D / 2 + 0.6); G.add(V.moonL);
  }

  /* ================= N3: a village canal with a bamboo সাঁকো ================= */
  {
    const C = Q852.CN, G = V.canal = new THREE.Group(); G.position.set(C.X, 0.8, 0); scene.add(G);
    const earth = txt(512, 512, (g, w, h) => { g.fillStyle = '#9b7a52'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { const c = rnd(); g.fillStyle = `rgba(${80 + c * 60},${55 + c * 40},${30 + c * 20},0.35)`; g.fillRect(rnd() * w, rnd() * h, 3, 3); } });
    earth.wrapS = earth.wrapT = THREE.RepeatWrapping; earth.repeat.set(6, 6);
    const em = new THREE.MeshStandardMaterial({ map: earth, roughness: 1 });
    /* the two banks (flat yards that slope down to the water), the water between them along x */
    [-1, 1].forEach(s => { plane(40, 20, em, G, 0, 0, s * (C.HALF + 10), -Math.PI / 2);
      const sl = plane(40, 0.9, em, G, 0, C.WY / 2, s * (C.HALF - 0.25), -Math.PI / 2 + s * 1.05); void sl; });
    plane(40, 2 * C.HALF + 0.6, new THREE.MeshStandardMaterial({ color: '#4d7a86', roughness: 0.2, metalness: 0.15 }), G, 0, C.WY, 0, -Math.PI / 2);
    /* the bridge: two bamboos side by side as the walk, X-shaped bamboo legs into the water, a hand rail on one side */
    const bam = mat('#b9a065', { roughness: 0.55 }), bam2 = mat('#a58d55', { roughness: 0.55 });
    const pole = (a, b, r, m = bam) => { const d = v(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 10), m);
      c.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); c.quaternion.setFromUnitVectors(v(0, 1, 0), d.normalize()); c.castShadow = c.receiveShadow = true; G.add(c); return c; };
    const ZB = C.HALF + 1.2, WK = 0.18;
    [-0.045, 0.045].forEach(x => pole([x, WK, ZB], [x, WK, -ZB], 0.042));
    for (let z = -ZB + 0.6; z < ZB; z += 1.0) { pole([-0.6, C.WY - 0.4, z], [0.45, WK + 0.05, z], 0.03, bam2); pole([0.6, C.WY - 0.4, z], [-0.45, WK + 0.05, z], 0.03, bam2);
      pole([-0.25, WK - 0.02, z], [0.25, WK - 0.02, z], 0.025, bam2); }
    for (let z = -ZB + 0.6; z < ZB; z += 1.5) pole([0.42, WK, z], [0.42, 0.95, z], 0.022, bam2);
    pole([0.42, 0.95, ZB - 0.4], [0.42, 0.95, -ZB + 0.4], 0.024);
    /* a tin house on the far bank, a small boat by the bank */
    { const hg = new THREE.Group(); hg.position.set(-7, 0, -C.HALF - 10); G.add(hg);
      box(5, 2.4, 3.2, mat('#d8cdb5'), 0, 1.2, 0, hg); [-1, 1].forEach(s => { const r = box(5.4, 0.04, 1.95, mat('#8d979f', { metalness: 0.5, roughness: 0.5 }), 0, 2.9, s * 0.85, hg); r.rotation.x = s * 0.5; });
      box(0.9, 1.7, 0.05, mat('#6b4324'), 0.6, 0.85, 1.62, hg); }
  }

  /* ================= PH: a phone with an exam result, on the study table (Q8.DT) ================= */
  {
    const R = Q8.DT, G = V.phone = new THREE.Group(); G.position.set(R.X + 0.05, R.TY, R.TZ + 0.06); G.rotation.y = 0.12; scene.add(G);
    box(0.076, 0.008, 0.158, mat('#1c1f24', { roughness: 0.35, metalness: 0.3 }), 0, 0.004, 0, G);
    const sc = txt(380, 800, (g, w, h) => { g.fillStyle = '#f4f7fb'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f6b4a'; g.fillRect(0, 0, w, 150);
      g.fillStyle = '#fff'; g.font = '700 40px "Hind Siliguri"'; g.textAlign = 'center'; g.fillText('পরীক্ষার ফল', w / 2, 92);
      g.fillStyle = '#0f1b3d'; g.font = '600 32px "Hind Siliguri"'; g.fillText('বার্ষিক পরীক্ষা', w / 2, 230); g.fillText('অষ্টম শ্রেণি', w / 2, 280);
      g.fillStyle = '#e7f6ec'; g.fillRect(40, 340, w - 80, 220); g.strokeStyle = '#2e9d5c'; g.lineWidth = 6; g.strokeRect(40, 340, w - 80, 220);
      g.fillStyle = '#1f6b2e'; g.font = '700 46px "Hind Siliguri"'; g.fillText('অভিনন্দন!', w / 2, 420); g.font = '700 64px "Hind Siliguri"'; g.fillText('A+', w / 2, 510);
      g.fillStyle = '#55607a'; g.font = '600 28px "Hind Siliguri"'; g.fillText('সব বিষয়ে উত্তীর্ণ', w / 2, 640); });
    plane(0.07, 0.148, new THREE.MeshBasicMaterial({ map: sc }), G, 0, 0.0085, 0, -Math.PI / 2);
  }
  /* ================= LT: a letter on the village-room table (Q8.VR) ================= */
  {
    const R = Q8.VR, G = V.letter = new THREE.Group(); G.position.set(R.X + 0.22, R.TY, R.TZ + 0.08); G.rotation.y = -0.18; scene.add(G);
    const pt = txt(420, 560, (g, w, h) => { g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,150,200,0.35)'; g.lineWidth = 2; for (let y = 90; y < h - 20; y += 40) { g.beginPath(); g.moveTo(24, y); g.lineTo(w - 24, y); g.stroke(); }
      g.fillStyle = '#23305e'; g.font = '600 30px "Hind Siliguri"'; ['প্রিয় বন্ধু,', 'কেমন আছ? আমি ভালো নেই।', 'আমার দাদু খুব অসুস্থ,', 'হাসপাতালে আছেন।', 'তাঁর জন্য দোয়া কোরো।', '', 'ইতি,', 'তোমার বন্ধু'].forEach((s2, i) => g.fillText(s2, 34, 80 + i * 40)); });
    const pm = new THREE.MeshStandardMaterial({ map: pt, roughness: 0.9, side: THREE.DoubleSide });
    const geo = new THREE.PlaneGeometry(0.15, 0.2, 8, 8), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.004 * Math.sin(p.getY(i) * 30));
    geo.computeVertexNormals(); const m = new THREE.Mesh(geo, pm); m.rotation.x = -Math.PI / 2; m.position.y = 0.003; m.receiveShadow = true; G.add(m);
    const env = box(0.17, 0.004, 0.09, mat('#e8dcc0'), -0.03, 0.002, 0.16, G); env.rotation.y = 0.3;
  }
  /* ================= KH: a khata whose right page shows the brain drawing (नিজে করো) ================= */
  {
    const R = Q8.DT, G = V.khata = new THREE.Group(); G.position.set(R.X - 0.02, R.TY, R.TZ + 0.06); scene.add(G);
    box(0.36, 0.008, 0.25, mat('#2f5f8a', { roughness: 0.7 }), 0, 0.004, 0, G);
    V.khataCv = document.createElement('canvas'); V.khataCv.width = 700; V.khataCv.height = 960;
    V.khataT = new THREE.CanvasTexture(V.khataCv); V.khataT.encoding = THREE.sRGBEncoding; V.khataT.anisotropy = 8;
    const lp = txt(350, 480, (g, w, h) => { g.fillStyle = '#fbfbf5'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(110,150,210,0.45)'; g.lineWidth = 2; for (let y = 50; y < h; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } });
    plane(0.17, 0.24, new THREE.MeshStandardMaterial({ map: lp, roughness: 0.9 }), G, -0.088, 0.0085, 0, -Math.PI / 2);
    plane(0.17, 0.24, new THREE.MeshStandardMaterial({ map: V.khataT, roughness: 0.9 }), G, 0.088, 0.0085, 0, -Math.PI / 2);
    /* pencil and colour pencils beside the khata */
    [['#f2b705', 0], ['#3a7bd5', 1], ['#2e9d5c', 2], ['#d24a4a', 3]].forEach(([c, i]) => { const pc = new THREE.Group(); pc.position.set(0.26 + i * 0.016, 0.004, 0.02 - i * 0.01); pc.rotation.y = 0.15; G.add(pc);
      const b = cyl(0.0035, 0.0035, 0.17, mat(c, { roughness: 0.5 }), 0, 0, 0, pc, 6); b.rotation.x = Math.PI / 2;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.0035, 0.014, 12), mat('#e3c08a')); tip.rotation.x = Math.PI / 2; tip.position.z = 0.092; pc.add(tip); });
  }
  ['cns', 'lane', 'bed', 'canal', 'phone', 'letter', 'khata'].forEach(n => V[n].visible = false);
  V.ball.visible = false; V.chart.visible = false;
};

/* the brain drawing on the khata page, k = 0..1 how much is drawn, labels after 0.6, functions after 0.85 */
function khataDraw852(k, words) {
  const V = V852, cv = V.khataCv, g = cv.getContext('2d'), w = cv.width, h = cv.height;
  g.fillStyle = '#fbfbf5'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(110,150,210,0.45)'; g.lineWidth = 3; for (let y = 100; y < h; y += 52) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.save(); g.translate(60, 60); g.lineCap = 'round'; g.lineJoin = 'round';
  const seg = (pts, a, b, col, lw = 7) => { const n = pts.length - 1, m = Math.floor(n * cl(b)); if (b <= 0) return; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i <= m; i++) g.lineTo(...pts[i]); g.stroke(); void a; };
  const ell = (cx, cy, rx, ry, a0, a1, n = 60) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return p; };
  /* cerebrum outline, cerebellum, stem: in pencil grey */
  seg(ell(290, 260, 250, 175, Math.PI * 0.95, Math.PI * 2.25), 0, k / 0.4, '#4a4a52');
  seg(ell(420, 420, 95, 55, -0.3, Math.PI * 1.1), 0, (k - 0.25) / 0.2, '#4a4a52');
  seg([[300, 400], [305, 470], [300, 560]], 0, (k - 0.4) / 0.15, '#4a4a52');
  /* colour after 0.5: three parts in their colours */
  const ck = cl((k - 0.5) / 0.15);
  if (ck > 0) { g.globalAlpha = 0.35 * ck; g.fillStyle = '#2e9d5c'; g.beginPath(); g.ellipse(290, 260, 245, 170, 0, 0, 7); g.fill(); g.fillStyle = '#7a62d6'; g.beginPath(); g.ellipse(420, 420, 92, 52, 0, 0, 7); g.fill(); g.fillRect(285, 400, 40, 160); g.fillStyle = '#d24a4a'; g.beginPath(); g.ellipse(300, 395, 40, 26, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
  /* labels after 0.65, and the jobs (words) after 0.85 */
  g.font = '700 34px "Hind Siliguri"'; g.fillStyle = '#23305e';
  const lab = [['গুরুমস্তিষ্ক', 180, 250, 0.65], ['মধ্যমস্তিষ্ক', 160, 380, 0.7], ['সেরিবেলাম', 400, 520, 0.75], ['পনস, মেডুলা', 120, 600, 0.8]];
  lab.forEach(([s, x, y, a]) => { if (k >= a) g.fillText(s, x, y); });
  if (words && k >= 0.85) { g.font = '600 30px "Hind Siliguri"'; g.fillStyle = '#7a3f98'; ['চিন্তা, স্মৃতি, দেখা', 'দেখা ও শোনা', 'ভারসাম্য', 'হৃৎস্পন্দন, শ্বাস'].forEach((s, i) => { if (k >= 0.85 + i * 0.035) g.fillText('→ ' + s, [180, 160, 400, 120][i], [290, 420, 560, 640][i]); }); }
  g.restore(); V.khataT.needsUpdate = true;
}

frameV3 = function (o) {
  _f852(o);
  const V = V852, q = o.v852 || {};
  V.cns.visible = V.studio.visible = !!q.cns; V.chart.visible = !!q.chart; V.keyL.intensity = q.cns ? 1.4 : 0; V.rimL.intensity = q.cns ? 1.0 : 0; V.lane.visible = !!q.lane; V.bed.visible = !!q.bed; V.canal.visible = !!q.canal;
  V.phone.visible = !!q.phone; V.letter.visible = !!q.letter; V.khata.visible = !!q.khata;
  if (typeof V81 !== 'undefined' && V81 && V81.kol) { V81.kol.visible = !q.letter; if (V81.vglass) V81.vglass.visible = !q.letter; }
  /* the old study-table things of chapter 6 (paper, pencil, grains) are put away when this video uses the table */
  if ((q.phone || q.khata) && typeof V81 !== 'undefined' && V81) { V81.dt.children.forEach(c => { if (c.geometry && c.geometry.type === 'PlaneGeometry' && c.material && c.material.map && V81.paperT && Object.values(V81.paperT).includes(c.material.map)) c.visible = false; }); if (V81.pencil) V81.pencil.visible = false; }
  else if (typeof V81 !== 'undefined' && V81 && V81.dt) { V81.dt.children.forEach(c => { if (c.geometry && c.geometry.type === 'PlaneGeometry') c.visible = true; }); if (V81.pencil) V81.pencil.visible = true; }
  /* CNS model */
  V.pulse.forEach(p => p.g.visible = false);
  if (q.cns) { const s = q.cns, hi = s.hi || {};
    if (typeof V85 !== 'undefined' && V85) { if (V85.sun) V85.sun.intensity = 0.25; if (V85.hemi) V85.hemi.intensity = 0.35; }
    V.menM.opacity = 0.42 * cl(s.men || 0);
    ['cer', 'mid', 'cbl', 'pons', 'med'].forEach(k => V.parts[k].forEach(m => { const h = cl(hi[k] || 0), c = new THREE.Color(C852[k]);
      if (k === 'cer') { m.color.copy(m.userData.base); m.emissive.set('#ff5a78').multiplyScalar(0.3 * h); }   /* the cerebrum keeps its real pink: a named part only glows */
      else { m.color.copy(m.userData.base).lerp(c, 0.18 * h); m.emissive.copy(c).multiplyScalar(0.32 * h); }
      if (k === 'cer') m.emissive.add(new THREE.Color('#ff5a78').multiplyScalar(0.35 * cl(s.shine || 0)));
      m.opacity = k === 'cer' ? 1 - 0.72 * cl(s.see || 0) : 1; m.depthWrite = m.opacity > 0.99; }));
    const hc = cl(hi.cord || 0); V.cordM.emissiveIntensity = 0.6 + 0.9 * hc;
    const hn = cl(hi.nerve || 0); V.nerveM.emissiveIntensity = 0.55 + 0.9 * hn;
    V.verts.forEach(g => g.visible = s.spine !== false);
    /* pulses: { r: route, k: 0..1 along it, c: colour } */
    (s.pulse || []).forEach((pu, i) => { const P = V.pulse[i], R = V.routes[pu.r]; if (!P || !R || pu.k <= 0 || pu.k >= 1.001) return; P.g.visible = true;
      const L = []; let tot = 0; for (let j = 1; j < R.length; j++) { tot += R[j].distanceTo(R[j - 1]); L.push(tot); }
      const at = k => { const d = cl(k) * tot; let j = 0; while (j < L.length - 1 && L[j] < d) j++; const d0 = j ? L[j - 1] : 0, f = (d - d0) / Math.max(1e-6, L[j] - d0); return R[j].clone().lerp(R[j + 1], cl(f)); };
      const c = new THREE.Color(pu.c || '#ffffff');
      P.beads.forEach((b, j) => { b.position.copy(at(pu.k - j * 0.012)); b.material.color.copy(j ? c : new THREE.Color('#ffffff').lerp(c, 0.35)); b.material.opacity = j ? 0.85 * (1 - j / 7) : 1; b.visible = pu.k - j * 0.012 > 0; });
      P.halo.position.copy(P.beads[0].position); P.halo.material.color.copy(c); P.pl.position.copy(P.beads[0].position); P.pl.color.copy(c); P.pl.intensity = 1.2; }); }
  /* lane: the ball */
  V.ball.visible = !!(q.lane && q.lane.ball !== undefined);
  if (V.ball.visible) { const p = BALL852.at(q.lane.ball); V.ball.position.set(...p); V.ball.rotation.set(q.lane.ball * 30, q.lane.ball * 12, 0); }
  /* bedroom at night: only the night lamp and the moon through the window light the room */
  if (q.bed) { const b = q.bed, hr = b.hour === undefined ? 3 : b.hour;
    V.bH.rotation.z = -((hr % 12) / 12) * Math.PI * 2; V.bM.rotation.z = -(hr % 1) * Math.PI * 2;
    V.nightL.intensity = 1.6; V.moonL.intensity = 0.9;
    if (typeof V85 !== 'undefined' && V85) { if (V85.sun) V85.sun.intensity = 0.05; if (V85.hemi) V85.hemi.intensity = 0.16; } }
  else { V.nightL.intensity = 0; V.moonL.intensity = 0; }
  if (q.khata) khataDraw852(q.khata.k || 0, q.khata.words);
};

/* cameras of these videos */
const CV852 = {
  /* the CNS model on the bench, from the side (its face to the left), level */
  side: (zoom = 0, yl = 0) => { const X = Q852.CNS.X, Z = Q852.CNS.Z, Y = CNSY852;
    return { pos: [X, Y - 0.25 + yl, Z + 1.25 - 0.95 * zoom], look: [X, Y - 0.25 + yl, Z], fov: 40 - 14 * zoom, level: true, near: 0.02 }; },
  /* the skull and brain close, from the side */
  head: (dx = 0, dy = 0, d = 0.55) => { const X = Q852.CNS.X, Z = Q852.CNS.Z, Y = CNSY852;
    return { pos: [X + dx, Y + 0.04 + dy, Z + d], look: [X, Y + 0.03, Z], fov: 30, near: 0.02 }; },
  /* the bench as a whole, from the middle of the room (rule 06) */
  bench: () => ({ pos: [M2.X + 0.3, 1.55, 1.25], look: [M2.X + 0.35, 1.15, M2.TZ], fov: 46, level: true }),
  /* your eyes in the lane, looking up it towards the friend */
  lane: (k = 0) => ({ pos: [Q852.LN.X, 1.5, 1.05], look: [Q852.LN.X + 0.05, 1.55 + 0.1 * k, -9], fov: 58 }),
  /* the lane from the side wall, low, so the parabola is seen */
  laneSide: () => ({ pos: [Q852.LN.X + 1.35, 3.0, 3.4], look: [Q852.LN.X - 0.1, 1.3, -3.5], fov: 56 }),
  bedroom: (k = 0) => ({ pos: [Q852.BR.X + 0.6 - 0.3 * k, 1.5 - 0.15 * k, 1.4 - 0.6 * k], look: [Q852.BR.X - 0.3 + 0.4 * k, 1.0 + 0.3 * k, -0.9], fov: 52, level: true }),
  /* walking the সাঁকো: your eyes, s = metres walked (from the near bank), with a small sway */
  bridge: (s, t) => { const z = Q852.CN.HALF + 1.6 - s, sw = 0.035 * Math.sin(t * 2.6), y = 0.8 + 0.18 + 1.5 + 0.02 * Math.sin(t * 5.2);
    return { pos: [Q852.CN.X + sw, y, z], look: [Q852.CN.X + sw * 2, y - 1.1, z - 3.2], fov: 62, up: [Math.sin(sw * 2), 1, 0] }; },
  bridgeSide: () => ({ pos: [Q852.CN.X + 8.5, 3.2, 6.5], look: [Q852.CN.X, 0.6, 0], fov: 50 }),
  table: (k = 0) => { const R = Q8.DT; return { pos: [R.X + 0.04, R.TY + 0.62 - 0.36 * k, R.TZ + 0.5 - 0.3 * k], look: [R.X + 0.05, R.TY, R.TZ + 0.06], fov: 44, near: 0.02 }; },
  khataTop: (k = 0) => { const R = Q8.DT; return { pos: [R.X + 0.07 * k, R.TY + 0.55 - 0.22 * k, R.TZ + 0.07], look: [R.X + 0.07 * k, R.TY, R.TZ + 0.06], fov: 44, up: [0, 0, -1], near: 0.02 }; },
  village: (k = 0) => { const R = Q8.VR; return { pos: [R.X + 0.1 + 0.2 * k, 1.45 - 0.5 * k, R.TZ + 1.9 - 1.4 * k], look: [R.X + 0.12 + 0.1 * k, R.TY, R.TZ + 0.06 * k], fov: 46, level: !k, near: 0.02 }; }
};
