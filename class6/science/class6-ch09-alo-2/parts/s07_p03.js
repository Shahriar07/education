/* ৭গ: around us 3. Noon on a city street: sunlight falls on the black tar and on the white dashes of the road. On the
   black tar the rays end (absorbed: it warms); on the white dash they come back (reflected). The rays come along the
   world's sun direction, all parallel. Tag: শোষণ. */
part('s07_p03', { scene: 7, label: '৭গ', title: "চারপাশে: রোদে কালো পিচের রাস্তা",
  screen: "3D শহরের রাস্তা, দুপুরের রোদ। হলুদ সমান্তরাল রোদের রশ্মি নামে: কালো পিচে পড়ে থেমে যায়, সেখান থেকে তাপের ঢেউ ওঠে; সাদা দাগে পড়ে ফিরে যায়। ট্যাগ: শোষণ।" }, [
  { c: "দুপুরের রোদে কালো পিচের রাস্তা খুব গরম হয়ে যায়। কালো রং আলো বেশি শোষণ করে।", d: 6.8 },
  { c: "রাস্তার সাদা দাগ বেশি আলো ফেরায়, তাই ততটা গরম হয় না।" }
], function (t, S) {
  const X0 = 40, sd = [-22, 38, 30], l = Math.hypot(...sd), d = sd.map(v => -v / l);
  const P = W3.frame({ cam: { pos: [X0 + 1.2, 1.6, 4.6], look: [X0 + 0.4, 0.1, 0], fov: 46 }, t });
  let s = '', u = aroundTag('শোষণ', S.P(0, 0.5, 0.65));
  const p = ease(S.P(0, 0.1, 0.5)), heat = S.P(0, 0.5, 0.7);
  /* three rays on the black tar (they stop), two on a white dash at x0 + 1.5 (they come back: r = d with y reversed) */
  [[X0 - 0.9, 1.2], [X0 - 0.2, 1.5], [X0 + 0.6, 2.0]].forEach(([x, z]) => { const B = [x, 0.02, z], A = B.map((v, i) => v - d[i] * 2.2 * p);
    s += path3(P, [B.map((v, i) => v - d[i] * 2.2), A.map((v, i) => i === 1 ? v : v)].length && p > 0 ? [B.map((v, i) => v - d[i] * 2.2), B.map((v, i) => v - d[i] * 2.2 * (1 - p))] : [], Y, 8, '', 1);
    if (heat > 0) for (let k = 0; k < 3; k++) { const ph = (t * 0.8 + k / 3) % 1, h = 0.05 + 0.5 * ph; s += path3(P, [[x - 0.08, h, z], [x, h + 0.06, z], [x + 0.08, h, z]], '#ff8a65', 6, '', heat * (1 - ph)); } });
  const ret = ease(S.P(1, 0.1, 0.5));
  [[X0 + 1.2, 0.0], [X0 + 2.0, 0.0]].forEach(([x, z]) => { const B = [x, 0.02, z];
    if (t >= S.A(1)) { s += path3(P, [B.map((v, i) => v - d[i] * 2.2), B.map((v, i) => v - d[i] * 2.2 * (1 - ease(S.P(1, 0, 0.1))))], Y, 8, '', 1);
      const r = [d[0], -d[1], d[2]]; s += path3(P, [B, B.map((v, i) => v + r[i] * 1.6 * ret)], Y, 8, '', ret > 0 ? 1 : 0); } });
  { const [x, y] = P(X0 - 0.2, 0.02, 1.5); u += lab(x, y + 60, 'কালো পিচ: আলো শোষণ', 'name', S.P(0, 0.4, 0.55)); }
  if (t >= S.A(1)) { const [x, y] = P(X0 + 1.6, 0.02, 0); u += lab(x + 60, y + 60, 'সাদা দাগ: আলো ফেরে', 'name', S.P(1, 0.3, 0.45)); }
  return { gl: true, svg: s, ui: u };
});
