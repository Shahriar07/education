/* ৫ক: copper sulfate in a quarter tube of water: a blue solution; iron filings in; the tube rocks by itself in the rack; blue turns
   pale green, reddish copper settles at the bottom. Colour mixed with time: CuSO₄ falls as FeSO₄ grows. */
part('s05_p01', { scene: 5, label: '৫ক', first: true, title: "তুঁতের দ্রবণে লোহা",
  screen: "টেস্টটিউব র‍্যাকে একটা টেস্টটিউব, পাশ থেকে জুম: চার ভাগের এক ভাগ পানিতে তুঁতে গুলে গাঢ় নীল দ্রবণ; লোহার গুঁড়া পড়ে; টেস্টটিউব নিজে দোলে; নীল ধীরে হালকা সবুজ, তলায় লালচে তামার কণা জমে। লেবেল: তুঁতে (নীল), লোহার গুঁড়া, তামা (লালচে)।" }, [
  { c: "একটা টেস্টটিউবের চার ভাগের এক ভাগ পানিতে একটু তুঁতে গোলাও। দ্রবণটা গাঢ় নীল।" },
  { c: "এবার তাতে কিছু লোহার গুঁড়া দিয়ে ঝাঁকাও।" },
  { c: "নীল রং আস্তে আস্তে হালকা সবুজ হয়ে যায়। আর তলায় জমে লালচে কণা। এগুলো তামা।" }
], function (t, S) {
  let s = '', u = '';
  const c = t < S.A(2) ? 0 : S.P(2, 0, 0.7), shake = t >= S.A(1) && t < S.A(2) + 2 ? 0.12 * Math.sin(t * 7) : 0;
  const lab = { show: ['rack'], tt2Fe: t >= S.A(1), cuso4: c, cu: S.P(2, 0.3, 0.9), shake, tt2lev: 0.28 };
  const P = W3.frame({ cam: CV88.lab([1.0, 1.02, 0.3], [1.0, 0.98, -0.05], 30), v88: { lab } });
  const r = tag3(P, [Q88.LAB + 1.0, 0.96, -0.05], -330, -110, 'তুঁতের দ্রবণ', 'b', S.P(0, 0.4, 0.55), 44); s += r.s; u += r.u;
  if (t >= S.A(1)) { const r2 = tag3(P, [Q88.LAB + 1.0, 0.92, -0.05], 330, -40, 'লোহার গুঁড়া', 'w', S.P(1, 0.15, 0.3), 44); s += r2.s; u += r2.u; }
  if (t >= S.A(2)) { const r3 = tag3(P, [Q88.LAB + 1.0, 0.917, -0.05], 330, 110, 'তামা', 'o', S.P(2, 0.6, 0.75), 46); s += r3.s; u += r3.u;
    u += labK(500, 820, 'নীল → হালকা সবুজ', 'g', S.P(2, 0.3, 0.45), 46); }
  return { gl: true, svg: s, ui: u };
});
