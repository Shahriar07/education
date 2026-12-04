/* ৫ঙ (চিত্র ১.৫): a liquid poured from a tall jar into the marked cylinder and read; the other jars to be measured the same way
   and written in the khata. Jar 1 (r 2.2 cm) holds 40 ml: 2.63 cm deep */
part('s05_p05', { scene: 5, label: '৫ঙ', last: true, title: "চিত্র ১.৫: তরলের আয়তন",
  screen: "বইয়ের চিত্রের মতো পাশ থেকে: বাঁয়ে লম্বা সিলিন্ডার উঠে কাত হয়ে দাগাঙ্কিত মাপচোঙে তরল ঢালে; জুম ইন: ৪০ মিলি। তারপর ক্যামেরা ডান থেকে বাঁয়ে… ডানের দুটি সিলিন্ডার ধরে চলে, ওপরে প্রশ্নচিহ্ন। খাতার মতো প্যানেল: ১ম ৪০ মিলি, ২য় ...., ৩য় ....।" }, [
  { c: "তরলের আয়তন মাপতে তরলটা দাগ কাটা মাপচোঙে ঢালি। চোখ সমান রেখে পড়ি: চল্লিশ মিলিলিটার।" },
  { c: "পাশের সিলিন্ডারগুলোর তরলও এভাবে মেপে খাতায় লেখো।" }
], function (t, S) {
  const jx = -0.2, mx = -0.04, f = S.P(0, 0.05, 0.6), lift = ease(cl(f * 4)), pour = cl((f - 0.3) / 0.55), back = cl((f - 0.9) / 0.1);
  const ml = 40 * ease(pour), jh = (40 - ml) * 1e-6 / (Math.PI * 0.022 * 0.022);
  const jar0 = { x: jx + 0.1 * lift * (1 - back), y: 0.13 * lift * (1 - back), z: 0, rz: -1.3 * lift * (1 - back), h: jh };
  const bench = { mc: [{ cap: 100, x: mx, z: 0, ml }], jars: [jar0, { x: 0.12, z: 0, h: 55e-6 / (Math.PI * 0.026 * 0.026) }, { x: 0.26, z: 0, h: 25e-6 / (Math.PI * 0.024 * 0.024) }] };
  if (pour > 0 && pour < 1) bench.stream = { a: [jar0.x + 0.1, jar0.y + 0.09, 0], b: [mx, MC.Y0 + mlH(100, ml), 0], w: 0.0025 };
  let cam;
  if (t < S.A(0) + 0.65 * (S.A(1) - S.A(0))) cam = W3.mix(CV3.bench(-0.05, 0.75, 0.15, 36), CV3.mark(mx, 0, 100, 40, 0.2, 30), ease(S.P(0, 0.6, 0.75)));
  else if (t < S.A(1)) cam = W3.mix(CV3.mark(mx, 0, 100, 40, 0.2, 30), CV3.bench(0.05, 0.75, 0.15, 36), ease(S.P(0, 0.85, 1)));
  else cam = W3.mix(CV3.bench(0.3, 0.55, 0.13, 34), CV3.bench(-0.05, 0.75, 0.15, 36), ease(S.P(1, 0, 0.9)));   // right to left along the jars
  const P = W3.frame({ cam, v3: { bench } });
  let s = '', u = figTag('চিত্র ১.৫: তরল পদার্থের আয়তন', S.P(0, 0.05, 0.2));
  if (t >= S.A(0) + 0.6 * (S.A(1) - S.A(0)) && t < S.A(1)) { const [x, y] = bq(P, mx, MC.Y0 + mlH(100, 40), 0.022); u += labQ(x - 260, y, '৪০ মিলি', Q3.vol, 1, 56); }
  if (t >= S.A(1)) { [[0.12, 0.08], [0.26, 0.06]].forEach(([x, hh]) => { const [sx, sy] = bq(P, x, 0.19, 0); u += labQ(sx, sy, '?', Q3.vol, S.P(1, 0.2, 0.35), 60); });
    u += `<div class="abs" style="left:70px;top:150px;width:480px;background:#fdfaf0;border-radius:18px;border:3px solid #c9b48a;padding:20px 30px;box-sizing:border-box;color:#1a1a2e;font-size:46px;font-weight:700;line-height:1.5;opacity:${S.P(1, 0.4, 0.55).toFixed(2)}"><div style="border-bottom:4px solid #c0392b">খাতা</div>১ম: ৪০ মিলি<br>২য়: ......<br>৩য়: ......</div>`; }
  return { gl: true, svg: s, ui: u };
});
