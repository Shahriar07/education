/* ১ক: the opening puzzle. A brick has straight edges and can be measured with a scale; the uneven stone beside it cannot */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "ধাঁধা: ইট আর এবড়োখেবড়ো পাথর",
  screen: "গ্রামের উঠোনে ইটের স্তূপ, পাশে একটা ইট আর একটা এবড়োখেবড়ো পাথর। ক্যামেরা ইটের চারপাশে আধা পাক ঘোরে, ধারগুলো সবুজ দাগে; তারপর ডান থেকে বাঁয়ে সরে পাথরে, তার চারপাশে আধা পাক, জুম ইন। প্রশ্ন-কার্ড।" }, [
  { c: "ধরো, তুমি গ্রামের উঠোনে। পাশে ইটের স্তূপ।" },
  { c: "একটা ইট দেখো। সোজা ধার, সোজা কোনা। স্কেল দিয়ে এর দৈর্ঘ্য, প্রস্থ আর উচ্চতা মাপা যায়।" },
  { c: "এবার পাশের পাথরটা দেখো। এর কোথাও সোজা ধার নেই।" },
  { c: "ইট কতটা জায়গা নেয়, স্কেলে মাপা যায়। কিন্তু এই পাথরটা কতটা জায়গা নেয়?", d: 7.0 }
], function (t, S) {
  const bx = YARD.BX + 0.55, bz = YARD.BZ + 0.55, sx = YARD.SX, sz = YARD.SZ;
  const wide = CV3.yard(), brickA = a => CV3.yOrbit(bx, bz, a, 0.75, 0.42, 0.04, 36), stoneA = (a, d) => CV3.yOrbit(sx, sz, a, d, 0.32 + 0.25 * d, 0.07, 36);
  let cam;
  if (t < S.A(1)) cam = W3.mix(wide, brickA(-0.9), ease(S.P(0, 0.55, 1)));
  else if (t < S.A(2)) cam = brickA(-0.9 + 1.8 * ease(S.P(1, 0, 1)));                     // half an orbit round the brick
  else if (t < S.A(3)) { const k = ease(S.P(2, 0, 0.35)); cam = k < 1 ? W3.mix(brickA(0.9), stoneA(0.9, 0.75), k) : stoneA(0.9 - 1.8 * ease(S.P(2, 0.35, 1)), 0.75); }
  else cam = W3.mix(stoneA(-0.9, 0.75), stoneA(-0.9, 0.5), ease(S.P(3, 0, 0.4)));        // zoom in on the stone
  const P = W3.frame({ cam, v3: { yard: true } });
  let s = '', u = '';
  /* the brick's three edges from one corner, in the length colour, while it is named */
  if (t >= S.A(1) && t < S.A(2) + 1) {
    const o = S.P(1, 0.3, 0.45) * (1 - S.P(2, 0, 0.15)), c = Math.cos(0.3), sn = Math.sin(0.3);
    const W = (lx, ly, lz) => P(bx + lx * c + lz * sn, ly, bz - lx * sn + lz * c);
    const L = BRICK.L / 2, D = BRICK.W / 2, H = BRICK.H;
    const p0 = W(-L, H, D), pl = W(L, H, D), pw = W(-L, H, -D), ph = W(-L, 0, D);
    [[pl, 'দৈর্ঘ্য', S.P(1, 0.45, 0.6)], [pw, 'প্রস্থ', S.P(1, 0.6, 0.75)], [ph, 'উচ্চতা', S.P(1, 0.75, 0.9)]].forEach(([q, n, k]) => {
      const x2 = p0[0] + (q[0] - p0[0]) * k, y2 = p0[1] + (q[1] - p0[1]) * k;
      s += `<line x1="${F(p0[0])}" y1="${F(p0[1])}" x2="${F(x2)}" y2="${F(y2)}" stroke="${Q3.len}" stroke-width="9" stroke-linecap="round" opacity="${(o * cl(k * 5)).toFixed(2)}"/>`;
      if (k >= 1) u += labQ((p0[0] + q[0]) / 2 + (q === ph ? -110 : 0), (p0[1] + q[1]) / 2 - (q === ph ? 0 : 60), n, Q3.len, o, 44);
    });
  }
  if (t >= S.A(3)) u += card('ইট কতটা জায়গা নেয়, স্কেলে মাপা যায়। কিন্তু এই পাথরটা?', S.P(3, 0.05, 0.2), 1, 140, 1300, 60);
  return { gl: true, svg: s, ui: u };
});
