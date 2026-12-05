/* ৭ক: around us, four quick shots, each tagged with its idea: floor tiles (area), the 1 litre bottle (volume), the syrup cup 5 ml
   (volume of a liquid), the TV weather (temperature). Tile 60 x 60 cm = 3600 cm² */
part('s07_p01', { scene: 7, label: '৭ক', first: true, title: "চারপাশে",
  screen: "চারটি দ্রুত দৃশ্য, কোণে ভাব-ট্যাগ: (১) মেঝের টাইল ওপর থেকে, ক্যামেরা টাইলের সারি ধরে চলে, একটা টাইলের দুই ধারে ৬০ সেমি (সবুজ), ভেতরে কমলা: ক্ষেত্রফল। (২) ১ লিটারের বোতলের চারপাশে ঘোরা: আয়তন। (৩) কাশির সিরাপের মাপের কাপে জুম ইন, ৫ মিলির দাগ: আয়তন। (৪) টিভির আবহাওয়া ৩২ °সে: তাপমাত্রা।" }, [
  { c: "চারপাশে তাকাও। মেঝের একটা টাইল ষাট সেন্টিমিটার লম্বা, ষাট সেন্টিমিটার চওড়া। এটা ক্ষেত্রফলের কথা।" },
  { c: "বোতলের গায়ে লেখা এক লিটার: এটা আয়তন।" },
  { c: "কাশির সিরাপ খেতে হয় মাপের কাপে পাঁচ মিলিলিটার।" },
  { c: "আর টিভির খবরে প্রতিদিনের তাপমাত্রা।" }
], function (t, S) {
  let P, s = '', u = '', tag;
  if (t < S.A(1)) {
    const k = ease(S.P(0, 0, 1)), x = K8.X - 1.0 + 0.6 * k;
    P = W3.frame({ cam: { pos: [x, 1.6, 0.8], look: [x, 0, 0.8 - 0.001], fov: 46, up: [0, 0, -1] }, v3: { tv: true } });
    /* one tile: the tiles are laid from the room's centre in 0.6 m squares: the one at x 0 .. 0.6, z 0.3 .. 0.9 (local) */
    const T0 = [K8.X - 0.8, 0.002, 0.5], c = [[0, 0], [0.6, 0], [0.6, 0.6], [0, 0.6]].map(([a, b]) => P(T0[0] + a, 0.002, T0[2] + b));
    const o = S.P(0, 0.35, 0.5);
    s += `<polygon points="${c.map(p => F(p[0]) + ',' + F(p[1])).join(' ')}" fill="${Q3.area}" opacity="${(0.55 * S.P(0, 0.65, 0.8)).toFixed(2)}"/>`;
    s += `<line x1="${F(c[0][0])}" y1="${F(c[0][1])}" x2="${F(c[1][0])}" y2="${F(c[1][1])}" stroke="${Q3.len}" stroke-width="9" opacity="${o.toFixed(2)}"/><line x1="${F(c[1][0])}" y1="${F(c[1][1])}" x2="${F(c[2][0])}" y2="${F(c[2][1])}" stroke="${Q3.len}" stroke-width="9" opacity="${o.toFixed(2)}"/>`;
    u += labQ((c[0][0] + c[1][0]) / 2, c[0][1] - 50, '৬০ সেমি', Q3.len, o, 50) + labQ(c[1][0] + 130, (c[1][1] + c[2][1]) / 2, '৬০ সেমি', Q3.len, o, 50);
    tag = ['ক্ষেত্রফল', Q3.area];
  } else if (t < S.A(2)) {
    const a = -0.9 + 1.6 * ease(S.P(1, 0, 1));
    P = W3.frame({ cam: CV3.orbit(0.36, -0.05, a, 0.42, 0.18, 0.12, 34), v3: { bench: { bottle: { x: 0.36, z: -0.05 } } } });
    tag = ['আয়তন', Q3.vol];
  } else if (t < S.A(3)) {
    const k = ease(S.P(2, 0, 0.6)), cx = 0.07, cz = 0.03;
    const far = { pos: [K1.X + cx, K1.TY + 0.2, K1.Z + cz + 0.45], look: [K1.X + cx - 0.04, K1.TY + 0.05, K1.Z + cz], fov: 34, level: true };
    const near = { pos: [K1.X + cx, K1.TY + 0.03, K1.Z + cz + 0.13], look: [K1.X + cx, K1.TY + 0.016, K1.Z + cz], fov: 30, near: 0.01 };
    P = W3.frame({ cam: W3.mix(far, near, k), k1: { syrup: { x: 0, z: 0 } } });
    const [x, y] = P(K1.X + cx, K1.TY + 0.018, K1.Z + cz + 0.018); u += labQ(x + 260, y, '৫ মিলি দাগ', Q3.vol, S.P(2, 0.6, 0.75), 52);
    s += `<line x1="${F(x + 60)}" y1="${F(y)}" x2="${F(x + 140)}" y2="${F(y)}" stroke="${Q3.vol}" stroke-width="8" opacity="${S.P(2, 0.6, 0.75).toFixed(2)}"/>`;
    tag = ['আয়তন', Q3.vol];
  } else {
    const k = ease(S.P(3, 0, 0.7));
    P = W3.frame({ cam: W3.mix({ pos: [K8.X + 0.5, 1.25, 1.4], look: [K8.X + 0.1, 0.75, K8.TVZ], fov: 46, level: true }, { pos: [K8.X, K8.TVY, K8.TVZ + 1.0], look: [K8.X, K8.TVY, K8.TVZ], fov: 46, level: true }, k), v3: { tv: true } });
    tag = ['তাপমাত্রা', Q3.temp];
  }
  u += `<div class="abs" style="right:60px;top:40px">${chipQ(tag[0], tag[1], 52)}</div>`;
  return { gl: true, svg: s, ui: u };
});
