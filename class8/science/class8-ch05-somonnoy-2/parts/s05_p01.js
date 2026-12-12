/* ৫ক: চিত্র ৫.২ in motion: the upright neuron, large; the camera pans from the top (dendrites, cell body) down to the axon; the book's
   eight labels appear as they are named, only the labels of the sentence being spoken on screen (at most four, rule 07). */
part('s05_p01', { scene: 5, label: '৫ক', first: true, title: "চিত্র ৫.২: নিউরন",
  screen: "চিত্র ৫.২ (নীরব ট্যাগ)। বড় খাড়া নিউরন, উপর থেকে নিচে প্যান। লেবেল একে একে: ডেনড্রাইট; প্লাজমামেমব্রেন, সাইটোপ্লাজম, নিউক্লিয়াস, কোষদেহ; অ্যাক্সন, মায়েলিন সিথ; র‍্যানভিয়ারের পর্ব (ফাঁকগুলো হলুদ বৃত্তে)। একসাথে চারটির বেশি লেবেল নয়।" }, [
  { c: "এসো, পুরো নিউরনটা নাম ধরে দেখি। উপরে ডালপালার মতো ডেনড্রাইট।" },
  { c: "কোষদেহের বাইরের পর্দা প্লাজমামেমব্রেন। ভেতরে সাইটোপ্লাজম আর নিউক্লিয়াস।" },
  { c: "নিচে লম্বা অ্যাক্সন। তার গায়ে মায়েলিন সিথের আবরণ।" },
  { c: "আবরণের মাঝে মাঝে ফাঁক। এদের বলে র‍্যানভিয়ারের পর্ব।" }
], function (t, S) {
  let s = bg2(), u = figTag('চিত্র ৫.২', 1);
  const sc = 1.25, X = 760, pan = t < S.A(2) ? 0 : ease(S.P(2, 0, 0.35)), Y = 380 - 470 * pan, L = 560;
  const step = t < S.A(1) ? 0 : t < S.A(2) ? 1 : t < S.A(3) ? 2 : 3;
  const hi = [{ den: 1 }, { mem: 1, cyto: 1, nuc: 1, body: 1 }, { axon: 1, mye: 1 }, { ranv: 1, mye: 1 }][step];
  s += neuronV(X, Y, sc, 1, hi, L, 1);
  const G = neuronGeo(X, Y, sc, L), lx = 1250;
  const labs = [[[G.den[4].twigs[3][1], 'ডেনড্রাইট', 'y', 0]],
    [[[X + 55 * sc, Y - 30 * sc], 'প্লাজমামেমব্রেন', 'w', 0.05], [[X + 30 * sc, Y + 25 * sc], 'সাইটোপ্লাজম', 'w', 0.3], [[X, Y - 4 * sc], 'নিউক্লিয়াস', 'w', 0.55], [[X - 52 * sc, Y + 10 * sc], 'কোষদেহ', 'y', 0.75]],
    [[[X + 4, G.nodes[4] + 30 * sc], 'অ্যাক্সন', 'y', 0.05], [[X + 17 * sc, G.nodes[2] + 40 * sc], 'মায়েলিন সিথ', 'w', 0.5]],
    [[[X + 13 * sc, G.nodes[2] + 3 * sc], 'র‍্যানভিয়ারের পর্ব', 'y', 0.1]]][step];
  labs.forEach(([p, w, k, a], i) => { const left = w === 'কোষদেহ' || w === 'মায়েলিন সিথ'; const l = ptLab(p[0], p[1], left ? 330 : lx, left ? p[1] : 250 + i * 130 + (step >= 2 ? 300 : 0), w, k, S.P(step, a, a + 0.12), 46); s += l.s; u += l.u; });
  return { svg: s, ui: u };
});
