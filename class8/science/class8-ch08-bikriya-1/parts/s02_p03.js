/* ২গ: সংকেত. In the studio: two H atoms join into H₂ (hands first), then O₂ and HCl beside it; each with its formula below;
   the small 2 lit with "পরমাণু ২টি"; term card. */
part('s02_p03', { scene: 2, label: '২গ', last: true, title: "সংকেত",
  screen: "নেভি স্টুডিও: দুটি H পরমাণু হাত বাড়িয়ে জোড়া লাগে (H₂), নিচে সংকেত H₂, ছোট ২-এর পাশে 'পরমাণু ২টি'। তারপর পাশে O₂ (দুই লাল বল, দুটি কাঠি) আর HCl (সাদা ও সবুজ বল); প্রতিটির নিচে তার সংকেত। মডেলগুলো ধীরে ঘোরে। শেষে টার্ম কার্ড: সংকেত / Formula।" }, [
  { c: "এবার অণু। দুটি হাইড্রোজেন পরমাণু জোড়া লেগে হয় একটি হাইড্রোজেন অণু।" },
  { c: "একে লেখা হয় H₂। নিচের ছোট ২ বলে, অণুতে H পরমাণু দুটি।" },
  { c: "তেমনি অক্সিজেন অণু O₂, আর হাইড্রোজেন ক্লোরাইড HCl।" },
  { c: "অণুর এই সংক্ষিপ্ত রূপকে বলে সংকেত।" }
], function (t, S) {
  let s = '', u = '';
  const ry = 0.2 * Math.sin(t * 0.35), k0 = S.P(0, 0.2, 0.8), k2 = S.P(2, 0.05, 0.4);
  const items = [molJoin('H2', [-0.75, 1.3, 0], k0, 0.36, { s: 1.35 }), Object.assign(molJoin('O2', [0, 1.3, 0], 1, 0.4, { s: 1.35 }), { o: k2 }), Object.assign(molJoin('HCl', [0.78, 1.3, 0], 1, 0.4, { s: 1.35 }), { o: cl(k2 * 1.6 - 0.6) })];
  const M = molBuild(items, ry);
  const P = W3.frame({ cam: stuCam(2.25, 1.15, 0, 0.1 * Math.sin(t * 0.2), 40), v88: { mol: { atoms: M.atoms, bonds: M.bonds, hands: M.hands, ry } } });
  s += molTags(P, M.tags);
  const lab = (x, f, o) => { if (o <= 0) return; const [px, py] = P(Q88.STU + x, 1.0, 0); u += `<div class="abs" style="left:${F(px - 200)}px;top:${F(py)}px;width:400px;text-align:center;color:#fff;font-weight:700;font-size:84px;opacity:${cl(o).toFixed(2)}">${f}</div>`; };
  lab(-0.75, fm8('H2'), S.P(1, 0, 0.15)); lab(0, fm8('O2'), k2); lab(0.75, fm8('HCl'), cl(k2 * 1.6 - 0.6));
  if (t >= S.A(1)) { const [px, py] = P(Q88.STU - 0.75, 1.0, 0); u += labK(px + 40, py + 170, 'পরমাণু ২টি', 'y', S.P(1, 0.3, 0.45) * (t >= S.A(2) ? 0.85 : 1), 42); }
  if (t >= S.A(3)) u += termK('সংকেত', 'Formula', S.P(3, 0.1, 0.3), 1, 960, 150);
  return { gl: true, svg: s, ui: u };
});
