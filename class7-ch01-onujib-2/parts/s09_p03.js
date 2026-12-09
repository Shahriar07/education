/* ৯গ: end of chapter 1 card: নিম্নশ্রেণির জীব, five small pictures (virus, bacteria, fungus, alga, amoeba) in one row of equal frames */
part('s09_p03', { scene: 9, label: '৯গ', last: true, title: "অধ্যায় ১ শেষ",
  screen: "নেভি পটভূমি, ধীরে ঘোরা হালকা রশ্মি। বড় লেখা \"অধ্যায় ১ শেষ\", নিচে হলুদে \"নিম্নশ্রেণির জীব\"। এক সারিতে পাঁচটি সমান মাপের গোল ফ্রেম একে একে: ভাইরাস, ব্যাকটেরিয়া, ছত্রাক, শৈবাল, অ্যামিবা, প্রতিটির নিচে নাম।" }, [
  { c: "এখানেই শেষ হলো অধ্যায় ১, নিম্নশ্রেণির জীব।" },
  { c: "পরের ভিডিওতে আবার দেখা হবে।" }
], function (t, S) {
  let s = defs71() + bg2(), u = '';
  for (let i = 0; i < 12; i++) { const a = t * 0.05 + i * Math.PI / 6; s += `<path d="M 960 540 L ${F(960 + 1400 * Math.cos(a - 0.06))} ${F(540 + 1400 * Math.sin(a - 0.06))} L ${F(960 + 1400 * Math.cos(a + 0.06))} ${F(540 + 1400 * Math.sin(a + 0.06))} Z" fill="#fff" opacity=".035"/>`; }
  u += `<div class="abs" style="left:0;width:1920px;top:150px;text-align:center;opacity:${S.P(0, 0, 0.15).toFixed(2)}"><div style="color:#fff;font-weight:700;font-size:96px">অধ্যায় ১ শেষ</div><div style="color:${Y};font-weight:700;font-size:80px;margin-top:6px">নিম্নশ্রেণির জীব</div></div>`;
  const X = [320, 640, 960, 1280, 1600], cy = 640, r = 120;
  const pics = [virTadpole(X[0], cy - 5, 95), bacillus(X[1] - 45, cy - 15, 80, 30, 0.4) + coccus(X[1] + 50, cy + 30, 22) + coccus(X[1] + 20, cy + 60, 18),
    mouldPic(X[2], cy, r, 1, t), spirogyra(X[3] - r, cy - 25, 6, 48, 32, 0.15, 1) + spirogyra(X[3] - r, cy + 30, 6, 48, 32, -0.1, 1), amoebaFig(X[4], cy, 85, { lobes: amoLobesAt(t), t }).s];
  const nm = [['ভাইরাস', 't'], ['ব্যাকটেরিয়া', 'y'], ['ছত্রাক', 'fun'], ['শৈবাল', 'alg'], ['অ্যামিবা', 'amo']];
  X.forEach((x, i) => { const o = S.P(0, 0.2 + i * 0.13, 0.3 + i * 0.13); if (o <= 0) return;
    s += micView(x, cy, r, pics[i], o, 'e' + i); u += labK(x, cy + r + 60, nm[i][0], nm[i][1], o, 44); });
  return { svg: s, ui: u, noChip: true };
});
