/* ৩খ: the brick's base (24 x 11.5 = 276 cm²) seen from above, then the base rises 7 cm and the space it sweeps fills violet */
part('s03_p02', { scene: 3, label: '৩খ', title: "তলার ক্ষেত্রফল ওপরে ওঠে",
  screen: "ইট ওপর থেকে: দৈর্ঘ্য ২৪ সেমি, প্রস্থ ১১.৫ সেমি (সবুজ); তলাটা কমলা: ২৭৬ বর্গসেমি। ক্যামেরা ঘুরে কোনাকুনি নামে; ইট সরে যায়, কমলা পাতটা ৭ সেমি ওপরে ওঠে, পেছনের জায়গা বেগুনি হয়ে ভরে; উচ্চতা ৭ সেমি (সবুজ)।" }, [
  { c: "ইটটা চব্বিশ সেন্টিমিটার লম্বা, এগারো দশমিক পাঁচ সেন্টিমিটার চওড়া।" },
  { c: "তাই এর তলার ক্ষেত্রফল দুইশো ছিয়াত্তর বর্গসেন্টিমিটার।" },
  { c: "এবার এই ক্ষেত্রফলটাকে সাত সেন্টিমিটার ওপরে তুলি। যতটা জায়গা ভরে গেল, সেটাই ইটের আয়তন।" }
], function (t, S) {
  const top = { pos: [K6.X, K6.TY + 0.5, K6.Z - 0.02 + 0.001], look: [K6.X, K6.TY, K6.Z - 0.02], fov: 40, up: [0, 0, -1], near: 0.05 };
  const side = CV3.orbit(0, -0.02, -0.6, 0.48, 0.26, 0.035, 36);
  const k = t < S.A(2) ? 0 : ease(S.P(2, 0, 0.3));
  const cam = k <= 0 ? top : k >= 1 ? side : W3.mix(top, side, k);
  const h = t < S.A(2) ? 0 : BRICK.H * ease(S.P(2, 0.35, 0.85));
  const bench = { slab: { x: 0, z: -0.02, h } };
  if (t < S.A(2) + 0.3) bench.brick = { x: 0, z: -0.02 };
  const P = W3.frame({ cam, v3: { bench } });
  let s = '', u = '';
  const B = (x, y, z) => bq(P, x, y, z - 0.02);
  const L = BRICK.L / 2, W = BRICK.W / 2;
  if (t < S.A(2)) { const yy = BRICK.H + 0.003;
    const a = B(-L, yy, W + 0.02), b = B(L, yy, W + 0.02), c = B(L + 0.02, yy, -W), d = B(L + 0.02, yy, W);
    s += `<line x1="${F(a[0])}" y1="${F(a[1])}" x2="${F(b[0])}" y2="${F(b[1])}" stroke="${Q3.len}" stroke-width="9" opacity="${S.P(0, 0.1, 0.3).toFixed(2)}"/><line x1="${F(c[0])}" y1="${F(c[1])}" x2="${F(d[0])}" y2="${F(d[1])}" stroke="${Q3.len}" stroke-width="9" opacity="${S.P(0, 0.45, 0.65).toFixed(2)}"/>`;
    u += labQ((a[0] + b[0]) / 2, a[1] + 60, '২৪ সেমি', Q3.len, S.P(0, 0.2, 0.35), 56) + labQ(c[0] + 150, (c[1] + d[1]) / 2, '১১.৫ সেমি', Q3.len, S.P(0, 0.55, 0.7), 56);
    if (t >= S.A(1)) { const q = [B(-L, yy, -W), B(L, yy, -W), B(L, yy, W), B(-L, yy, W)];
      s += `<polygon points="${q.map(p => F(p[0]) + ',' + F(p[1])).join(' ')}" fill="${Q3.area}" opacity="${(0.8 * S.P(1, 0.05, 0.25)).toFixed(2)}"/>`;
      u += labQ(960, (q[0][1] + q[2][1]) / 2, '২৪ × ১১.৫ = ২৭৬ বর্গসেমি', Q3.area, S.P(1, 0.25, 0.4), 56); } }
  else { const o = S.P(2, 0.35, 0.5), a = B(L + 0.012, 0, W), b = B(L + 0.012, h, W);
    s += `<line x1="${F(a[0])}" y1="${F(a[1])}" x2="${F(b[0])}" y2="${F(b[1])}" stroke="${Q3.len}" stroke-width="9" stroke-linecap="round" opacity="${o.toFixed(2)}"/>`;
    u += labQ(a[0] + 150, (a[1] + b[1]) / 2, 'উচ্চতা ' + BN((h * 100).toFixed(1)) + ' সেমি', Q3.len, o, 52);
    const m = B(0, BRICK.H * 1.6, 0); u += labQ(m[0] - 60, m[1] - 110, 'আয়তন', Q3.vol, S.P(2, 0.85, 0.95), 56); }
  return { gl: true, svg: s, ui: u };
});
