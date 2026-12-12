/* ৭ক: a village nursery: stem cuttings in black poly bags; the front bag is cut open and roots grow from the cutting's base (auxin);
   a cut branch whose wound closes */
part('s07_p01', { scene: 7, label: '৭ক', first: true, title: "শাখা কলম আর ক্ষত",
  screen: "গ্রামের নার্সারি, বাঁশের মাচায় কালো পলিব্যাগে কাটা ডাল, আগায় দুটি করে পাতা। সামনের ব্যাগটা অর্ধেক কাটা, মাটির প্রস্থচ্ছেদ দেখা যায়। ক্যামেরা মাটির নিচে নামে: কাটা ডালের গোড়ায় সবুজ অক্সিনের বিন্দু, তারপর সাদা মূল গজায়। লেবেল \"শাখা কলম\", \"অক্সিন\"। তারপর পাশে টবে একটা মোটা ডাল, তার কাটা শাখার সাদা কাটা মুখ ধীরে সবুজ-বাদামি কোষে ঢেকে যায়; লেবেল \"ক্ষত পূরণ\"।" }, [
  { c: "নার্সারিতে ডাল কেটে মাটিতে পুঁতে নতুন চারা হয়। একে বলে শাখা কলম।" },
  { c: "কাটা ডালের গোড়ায় মূল গজাতে অক্সিন সাহায্য করে।" },
  { c: "ডাল কাটলে ক্ষত হয়। এক ধরনের অক্সিন সেই ক্ষতস্থান পূরণে সাহায্য করে।" }
], function (t, S) {
  const N = Q85B.VIL - 10, wide = CV85B.vil([-10 + 0.1, 1.75, 2 + 2.6], [-10 + 0.2, 0.7, 2.1], 40), pot = CV85B.vil([-10 + 0.08, 0.78, 2.08 + 0.5], [-10, 0.62, 2.08], 34), soil = CV85B.vil([-10 + 0.04, 0.6, 2.08 + 0.32], [-10, 0.57, 2.08], 34);
  const heal = CV85B.vil([-10 + 0.66 + 0.25, 1.13, 2.1 + 0.16], [-10 + 0.66 + 0.04, 0.97, 2.1], 32);
  let cam; if (t < S.A(1)) cam = W3.mix(wide, pot, ease(S.P(0, 0.7, 1))); else if (t < S.A(2)) cam = W3.mix(pot, soil, ease(S.P(1, 0, 0.35))); else cam = W3.mix(soil, heal, ease(S.P(2, 0, 0.3)));
  const roots = t < S.A(1) ? 0 : t < S.A(2) ? ease(S.P(1, 0.35, 0.95)) : 1, hl = t < S.A(2) ? 0 : ease(S.P(2, 0.45, 0.95));
  const P = W3.frame({ cam, v85b: { nur: { roots, heal: hl } } });
  let s = '', u = '';
  if (t < S.A(1)) { const [lx, ly] = P(N, 0.95, 2.08); u += labK(lx + 260, ly - 30, 'শাখা কলম', 'g', S.P(0, 0.6, 0.75), 46); }
  if (t >= S.A(1) && t < S.A(2)) { const o = S.P(1, 0.1, 0.3); for (let i = 0; i < 4; i++) { const ph = (t * 0.6 + i / 4) % 1, [dx, dy] = P(N + 0.006 * Math.sin(i * 2), 0.52 + 0.05 + 0.05 * (1 - ph), 2.08 + 0.016); s += `<circle cx="${F(dx)}" cy="${F(dy)}" r="10" fill="#7CE38B" stroke="#fff" stroke-width="3" opacity="${(o * 0.95).toFixed(2)}"/>`; }
    const [ax, ay] = P(N, 0.6, 2.09); u += labK(ax - 250, ay - 30, 'অক্সিন', 'g', o, 44); const [rx, ry] = P(N + 0.03, 0.535, 2.09); u += labK(rx + 220, ry + 40, 'নতুন মূল', 'w', S.P(1, 0.6, 0.75), 44); }
  if (t >= S.A(2) && V85B && V85B.cutTip) { const p = V85B.cutTip(), [cx, cy] = P(p.x, p.y, p.z); u += labK(cx + 200, cy - 90, hl > 0.5 ? 'ক্ষত পূরণ' : 'কাটা জায়গা', hl > 0.5 ? 'g' : 'o', S.P(2, 0.3, 0.42), 44); }
  return { gl: true, svg: s, ui: u };
});
