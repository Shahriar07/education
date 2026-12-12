/* ১গ: আজ যা জানব, three cards of one size */
part('s01_p03', { scene: 1, label: '১গ', last: true, title: "আজ যা জানব",
  screen: "শিরোনাম ওপরে থাকে; নিচে তিনটি একই মাপের নেভি কার্ড একে একে: ১ স্নায়ুতন্ত্র কী, তার তিন ভাগ; ২ নিউরন (হলুদ) ও সিন্যাপস: খবর চলে কীভাবে; ৩ মস্তিষ্কের তিন অংশ (সবুজ, লাল, বেগুনি)।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, স্নায়ুতন্ত্র কী, আর তার তিন ভাগ।" },
  { c: "দুই, নিউরন আর সিন্যাপস: খবর চলে কীভাবে।" },
  { c: "তিন, মস্তিষ্কের তিন অংশ, কোনটা কী করে।" }
], function (t, S) {
  const r = titleCardN(t + 3, TITLE852);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="top:560px;${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  const cs = [`<b>স্নায়ুতন্ত্র</b> কী,<br>তার তিন ভাগ`, `${cwN('নিউরন', 'syn')} ও ${cwN('সিন্যাপস', 'syn')}:<br>খবর চলে কীভাবে`, `মস্তিষ্কের তিন অংশ:<br>${cwN('গুরু', 'cer')}, ${cwN('মধ্য', 'mid')}, ${cwN('লঘু', 'cbl')}`];
  u += `<div class="abs cards" style="top:650px">` + cs.map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="height:300px;width:540px;opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div style="text-align:center;line-height:1.4">${c}</div></div>`; }).join('') + `</div>`;
  return { svg: r.s, ui: u, noChip: true };
});
