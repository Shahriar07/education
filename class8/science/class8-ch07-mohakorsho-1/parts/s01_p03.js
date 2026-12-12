/* ১গ: আজ যা জানব, three cards of one size */
part('s01_p03', { scene: 1, label: '১গ', last: true, title: "আজ যা জানব",
  screen: "শিরোনাম ওপরে থাকে; নিচে তিনটি একই মাপের নেভি কার্ড একে একে: ১ মহাকর্ষ আর নিউটনের সূত্র (গোলাপি F); ২ অভিকর্ষ আর অভিকর্ষজ ত্বরণ g (লাল); ৩ g কেন সব জায়গায় সমান নয়, পাথর কেন কাগজের আগে পড়ে।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, মহাকর্ষ কী, আর নিউটনের মহাকর্ষ সূত্র।" },
  { c: "দুই, অভিকর্ষ কী, আর অভিকর্ষজ ত্বরণ g।" },
  { c: "তিন, g কেন সব জায়গায় সমান নয়, আর পাথর কেন কাগজের আগে পড়ে।" }
], function (t, S) {
  const r = titleCardG(t + 3, TITLE871);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="top:545px;${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  const cs = [`${cqG('মহাকর্ষ', 'F')} ও<br>নিউটনের সূত্র`, `অভিকর্ষ ও<br>অভিকর্ষজ ত্বরণ ${cqG('g', 'g')}`, `${cqG('g', 'g')} সব জায়গায় সমান নয়;<br>পাথর আগে পড়ে কেন`];
  u += `<div class="abs cards" style="top:630px">` + cs.map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="height:290px;width:540px;opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div style="text-align:center;line-height:1.4">${c}</div></div>`; }).join('') + `</div>`;
  return { svg: r.s, ui: u, noChip: true };
});
