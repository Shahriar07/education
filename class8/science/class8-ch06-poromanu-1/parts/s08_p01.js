/* ৮ক: নিজে করো: isotopes with lentils, chickpeas and peas (our activity; there is none in the book for these lessons; approved).
   Top view of the study table: the paper with three circles; grains come in one by one: ছোলা = proton, মটর = neutron, মসুর = electron */
const HPOS = [-0.095, 0, 0.095];
function hydGrains(k, n) { const cx = HPOS[k], cz = 0.0075, g = [];
  if (n === 0) g.push(['ch', cx, cz]);
  if (n === 1) { g.push(['ch', cx - 0.0046, cz]); g.push(['mo', cx + 0.0042, cz]); }
  if (n === 2) { g.push(['ch', cx, cz - 0.0045]); g.push(['mo', cx - 0.0042, cz + 0.0035]); g.push(['mo', cx + 0.0042, cz + 0.0035]); }
  g.push(['ma', cx, cz - 0.04]); return g; }
part('s08_p01', { scene: 8, label: '৮ক', first: true, title: "নিজে করো: ডাল দিয়ে আইসোটোপ",
  screen: "টিল ব্যানার \"নিজে করো\"। পড়ার টেবিল পাশ থেকে: সাদা কাগজ, পেনসিল, তিনটি স্টিলের বাটিতে ছোলা, মটর, মসুর ডাল; উপকরণের তালিকা। ক্যামেরা উপরে উঠে কাগজ উপর থেকে দেখায় (কাগজ উপর থেকেই পড়া যায়): তিনটি বৃত্ত; মাঝখানে ছোলা (প্রোটন), মটর (নিউট্রন), বৃত্তের ওপর মসুর (ইলেকট্রন) একে একে বসে; তিনটি হাইড্রোজেন। নিচে লেবেল প্রোটিয়াম ১, ডিউটেরিয়াম ২, ট্রিটিয়াম ৩। ছোট সতর্কতা: ডাল মুখে দেবে না।" }, [
  { c: "এসো, রান্নাঘরের ডাল দিয়ে আইসোটোপ বানাই। লাগবে একটা সাদা কাগজ, পেনসিল, কিছু ছোলা, মটর আর মসুর ডাল।" },
  { c: "কাগজে তিনটি বৃত্ত আঁকো। ছোলা হলো প্রোটন, মটর নিউট্রন, আর মসুর ইলেকট্রন।" },
  { c: "বৃত্তের মাঝে প্রোটন আর নিউট্রন, বৃত্তের ওপর ইলেকট্রন বসিয়ে তিনটি হাইড্রোজেন বানাও। নিচে ভরসংখ্যা লেখো।" }
], function (t, S) {
  const top = ease(S.P(1, 0, 0.5));
  const cam = t < S.A(1) ? CV81.dtSide(0.95, 0.5) : W3.mix(CV81.dtSide(0.95, 0.5), CV81.dtTop(0.28, 0, 0.0, 40), top);
  const grains = [];
  if (t >= S.A(1)) { let i = 0; [0, 1, 2].forEach(k => hydGrains(k, k).forEach(g => { const sh = t >= S.A(2) ? S.P(2, 0.05 + i * 0.05, 0.12 + i * 0.05) : 0; grains.push([...g, sh]); i++; })); }
  const P = W3.frame({ cam, v81: { dt: { paper: t >= S.A(1) && S.P(1) > 0.3 ? 'H' : 'none', grains } } });
  let u = banner2('নিজে করো', 1, t < S.A(1) ? 1 : 1 - S.P(1, 0, 0.15), 130, '✎');
  if (t < S.A(1)) { const R = Q8.DT; [['কাগজ', R.X, R.TZ + 0.04, 'w'], ['পেনসিল', R.X + 0.2, R.TZ + 0.1, 'y'], ['ছোলা', R.X - 0.36, R.TZ - 0.19, 'r'], ['মটর', R.X - 0.22, R.TZ - 0.19, 'b'], ['মসুর', R.X - 0.08, R.TZ - 0.19, 'g']].forEach(([n, x, z, k], i) => { const [a, b] = P(x, R.TY + 0.03, z); u += labK(a, b - 70 - (i > 1 ? 30 : 0), n, k, S.P(0, 0.35 + i * 0.1, 0.45 + i * 0.1), 44); }); }
  if (t >= S.A(1)) { const R = Q8.DT; const K = [['ছোলা = প্রোটন', 'r'], ['মটর = নিউট্রন', 'b'], ['মসুর = ইলেকট্রন', 'g']];
    K.forEach(([n, k], i) => u += labK(620 + i * 360, 190, n, k, S.P(1, 0.5 + i * 0.12, 0.6 + i * 0.12), 44));
    if (t >= S.A(2)) ['প্রোটিয়াম ১', 'ডিউটেরিয়াম ২', 'ট্রিটিয়াম ৩'].forEach((n, k) => { const [a, b] = P(R.X + HPOS[k], R.TY, R.TZ + 0.04 + 0.06); u += labK(a, b + 20, 'ভরসংখ্যা: ' + n.split(' ')[1], 'o', S.P(2, 0.7 + k * 0.08, 0.78 + k * 0.08), 42); const [c, d] = P(R.X + HPOS[k], R.TY, R.TZ + 0.04 - 0.026); u += labK(c, d, n.split(' ')[0], 'w', S.P(2, 0.15 + k * 0.2, 0.25 + k * 0.2), 42); }); }
  u += `<div class="abs" style="right:60px;top:40px"><span style="display:inline-block;background:#FDE6E3;border:4px solid #F0705F;color:#9B2A1F;font-weight:700;font-size:40px;border-radius:22px;padding:10px 22px 4px">সতর্কতা: ডাল মুখে দেবে না</span></div>`;
  return { gl: true, ui: u };
});
