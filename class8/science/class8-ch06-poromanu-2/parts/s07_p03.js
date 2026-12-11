/* ৭গ: question: the phone battery's lithium, 2, 1: give or take? (pause); answer: it gives 1, Li⁺, a cation (like sodium, 1 in the last orbit). */
part('s07_p03', { scene: 7, label: '৭গ', last: true, title: "লিথিয়াম: দেবে না নেবে?",
  screen: "বাঁয়ে 3D: টেবিলে মোবাইল ফোন, পর্দায় ব্যাটারির ধরন: লিথিয়াম আয়ন। ডানে নেভি প্যানেলে লিথিয়াম (Li, ২, ১)। প্রশ্ন-কার্ড: লিথিয়াম ইলেকট্রন দেবে, না নেবে? থামা। তারপর বাইরের ইলেকট্রনটা বেরিয়ে যায়, থাকে ২; গোলাপি + আর লেখা Li⁺: ক্যাটায়ন; পাশে \"সোডিয়ামের মতো, শেষ কক্ষপথে ১টি\"।" }, [
  { c: "এবার একটা প্রশ্ন। মোবাইলের ব্যাটারির লিথিয়ামের বিন্যাস দুই, এক। সে ইলেকট্রন দেবে, না নেবে?", d: 5 },
  { c: "সোডিয়ামের মতোই, শেষ কক্ষপথে একটি। তাই সে একটি ইলেকট্রন দিয়ে দেবে।" },
  { c: "তখন থাকে দুই, শেষ কক্ষপথ পূর্ণ। হয় লিথিয়াম আয়ন, একটি ক্যাটায়ন।" }
], function (t, S) {
  W3.frame({ cam: CV82.phone(0.24, 0.22, 0.09), v81: { dt: { paper: 'none', grains: [] } }, v82: { phone: true } });
  let s = defs71(), u = '';
  s += `<rect x="1060" y="140" width="800" height="800" rx="40" fill="${NAVY}" opacity=".94" stroke="#33488c" stroke-width="3"/>`;
  const go = t < S.A(1) ? 0 : ease(S.P(1, 0.45, 0.9)), gone = t >= S.A(2), x = 1460, y = 390, ph = t * 0.45;
  s += batom(x, y, { s: 'Li', sh: gone ? [2] : [2, 1], R: [95, 175], r0: 48, re: 19, ph, n: gone ? 2 : go > 0 ? 2 : 3, orb: gone ? 1 + (1 - S.P(2, 0, 0.3)) : 2, hi: t >= S.A(1) && !gone ? 1 : -1, q: gone ? '+' : '', qo: gone ? S.P(2, 0.3, 0.45) : 0 }, 1);
  if (go > 0 && !gone) { const a = -Math.PI / 2 + ph * 0.75, p0 = [x + 175 * Math.cos(a), y + 175 * Math.sin(a)], p = [p0[0] + (1800 - p0[0]) * go, p0[1] + (200 - p0[1]) * go]; s += el2(p[0], p[1], 20, 1 - go * 0.3, 1); }
  u += labK(x, 640, gone ? 'বাকি থাকে: ২' : 'লিথিয়াম: ২, ১', 'g', 1, 46);
  if (t < S.A(1)) u += card(`<div style="font-size:52px">লিথিয়াম ইলেকট্রন দেবে,<br>না নেবে?</div>`, S.P(0, 0.1, 0.22), 1, 700, 760, 52).replace('left:0;width:1920px', 'left:1060px;width:800px');
  if (t >= S.A(1) && !gone) u += labK(x, 760, 'সোডিয়ামের মতো, শেষ কক্ষপথে ১টি', 'y', S.P(1, 0.1, 0.25), 40);
  if (gone) u += labK(x, 760, ionS('Li', '+') + ': ক্যাটায়ন', 'p', S.P(2, 0.4, 0.55), 50);
  return { gl: true, svg: s, ui: u };
});
