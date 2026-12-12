/* ৩খ: the two parts of a neuron. The part being named is bright and the rest dimmed; a message dot runs from a dendrite to the cell body
   and down the axon (on the neuron's own computed path, neuronGeo). Term cards for অ্যাক্সন and ডেনড্রাইট. */
part('s03_p02', { scene: 3, label: '৩খ', title: "নিউরনের দুই অংশ",
  screen: "খাড়া নিউরনের রঙিন ছবি। যে অংশের নাম বলা হচ্ছে সেটা উজ্জ্বল, বাকিটা ফিকে। ১ কোষদেহ: আবরণী, সাইটোপ্লাজম, নিউক্লিয়াস; ২ প্রলম্বিত অংশ: লম্বা অ্যাক্সন (টার্ম কার্ড অ্যাক্সন / Axon); চারদিকের ছোট শাখা ডেনড্রন, তা থেকে সরু ডেনড্রাইট (টার্ম কার্ড ডেনড্রাইট / Dendrite)। শেষে নীল খবরের বিন্দু ডেনড্রাইট থেকে কোষদেহ হয়ে অ্যাক্সন বেয়ে নিচে।" }, [
  { c: "নিউরনের দুটি অংশ। একটি কোষদেহ। এতে আছে আবরণী, সাইটোপ্লাজম আর নিউক্লিয়াস।" },
  { c: "অন্যটি প্রলম্বিত অংশ। কোষদেহ থেকে বেরোনো লম্বা সুতার মতো অংশটা অ্যাক্সন।" },
  { c: "কোষদেহের চারদিকের ছোট শাখা ডেনড্রন, আর তা থেকে আরও সরু শাখা ডেনড্রাইট।" },
  { c: "খবর আসে ডেনড্রাইট দিয়ে, কোষদেহ পেরিয়ে অ্যাক্সন বেয়ে চলে যায়।" }
], function (t, S) {
  let s = bg2(), u = '';
  const X = 640, Y = 330, sc = 0.95, L = 560;
  const step = t < S.A(1) ? 0 : t < S.A(2) ? 1 : t < S.A(3) ? 2 : 3;
  const hi = [{ body: 1, mem: 1, cyto: 1, nuc: 1 }, { axon: 1, mye: 1 }, { den: 1 }, { den: 1, body: 1, mem: 1, cyto: 1, nuc: 1, axon: 1, mye: 1 }][step];
  s += neuronV(X, Y, sc, 1, hi, L, step < 3 ? 1 : 0);
  const G = neuronGeo(X, Y, sc, L);
  if (step === 0) { [['আবরণী', X + 50, Y - 40, 1150, 260], ['সাইটোপ্লাজম', X + 30, Y + 25, 1150, 380], ['নিউক্লিয়াস', X, Y - 5, 1150, 500]].forEach(([w, px, py, lx, ly], i) => { const l = ptLab(px, py, lx, ly, w, 'w', S.P(0, 0.3 + i * 0.15, 0.4 + i * 0.15), 44); s += l.s; u += l.u; });
    u += labK(X - 340, Y, 'কোষদেহ', 'y', S.P(0, 0.1, 0.2), 48); }
  if (step === 1) { const l = ptLab(X + 10, Y + 350, 960, Y + 350, 'অ্যাক্সন', 'y', S.P(1, 0.3, 0.45), 48); s += l.s; u += l.u; u += labK(1400, 260, 'প্রলম্বিত অংশ', 'w', S.P(1, 0.05, 0.2), 46);
    u += termK('অ্যাক্সন', 'Axon', S.P(1, 0.65, 0.78), 1, 1500, 640, 0.85); }
  if (step === 2) { const d = G.den[4], e = G.den[4].twigs[2][1];
    let l = ptLab(d.main[1][0], d.main[1][1], 1150, 200, 'ডেনড্রন', 'w', S.P(2, 0.2, 0.32), 44); s += l.s; u += l.u;
    l = ptLab(e[0], e[1], 1150, 330, 'ডেনড্রাইট', 'y', S.P(2, 0.4, 0.52), 48); s += l.s; u += l.u;
    u += termK('ডেনড্রাইট', 'Dendrite', S.P(2, 0.65, 0.78), 1, 1500, 640, 0.85); }
  if (step === 3) { const k = S.P(3, 0.1, 0.85); s += pathTo(G.path, k, NC('sens'), 6, 0.6) + runDot(G.path, k, NC('sens'), 1, 16);
    u += labK(1350, 300, 'ডেনড্রাইট → কোষদেহ → অ্যাক্সন', 'b', S.P(3, 0.05, 0.2), 46); }
  return { svg: s, ui: u };
});
