/* ১গ: আজ যা জানব */
part('s01_p03', { scene: 1, label: '১গ', last: true, title: "আজ যা জানব",
  screen: "শিরোনাম ওপরে থাকে; নিচে তিনটি নম্বর দেওয়া কার্ড একে একে আসে।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, বিজ্ঞান কী, আর বিজ্ঞান কীভাবে জানে।" },
  { c: "দুই, পরীক্ষণ, যেখানে একবারে একটি মাত্র জিনিস বদলাই।" },
  { c: "তিন, পরিমাপ আর একক কেন দরকার।" }
], function (t, S) {
  const r = titleCard(t + 3);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  u += `<div class="abs cards">` + ['বিজ্ঞান কী, কীভাবে জানে', 'পরীক্ষণ: একবারে একটি চলক', 'পরিমাপ আর একক কেন'].map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div>${c}</div>`; }).join('') + `</div>`;
  return { svg: r.s, ui: u, noChip: true };
});
