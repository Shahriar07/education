/* ১গ: আজ যা জানব */
part('s01_p03', { scene: 1, label: '১গ', last: true, title: "আজ যা জানব",
  screen: "শিরোনাম ওপরে থাকে; নিচে তিনটি নম্বর দেওয়া কার্ড একে একে আসে।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, ক্ষেত্রফল: কোনো কিছু কতটা জায়গা ঢেকে রাখে।" },
  { c: "দুই, আয়তন: কঠিন আর তরল কতটা জায়গা নেয়।" },
  { c: "তিন, তাপমাত্রা আর থার্মোমিটার।" }
], function (t, S) {
  const r = titleCard3(t + 3);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  const cs = [[cq('ক্ষেত্রফল', Q3.area) + '<br>কতটা জায়গা ঢাকে'], [cq('আয়তন', Q3.vol) + '<br>কঠিন ও তরলের'], [cq('তাপমাত্রা', Q3.temp) + '<br>ও থার্মোমিটার']];
  u += `<div class="abs cards">` + cs.map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div>${c}</div></div>`; }).join('') + `</div>`;
  return { svg: r.s, ui: u, noChip: true };
});
