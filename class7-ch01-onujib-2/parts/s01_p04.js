/* ১ঘ: আজ যা জানব */
part('s01_p04', { scene: 1, label: '১ঘ', last: true, title: "আজ যা জানব",
  screen: "শিরোনাম ওপরে থাকে; নিচে তিনটি নম্বর দেওয়া নেভি কার্ড, একই মাপের, একে একে আসে: ছত্রাক (হালকা লাল); শৈবাল (হালকা সবুজ); অ্যামিবা ও এন্টামিবা (হালকা নীল ও গোলাপি)।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, ছত্রাক কী, কোথায় জন্মায়, আর এর উপকার ও ক্ষতি।" },
  { c: "দুই, শৈবাল কী, আর এর উপকার ও অপকার।" },
  { c: "তিন, অ্যামিবা আর এন্টামিবা দেখতে কেমন, কীভাবে চলে, খায় আর বংশবৃদ্ধি করে।" }
], function (t, S) {
  const r = titleCard7(t + 3, TITLE72);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="top:470px;${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  const cs = [cwK('ছত্রাক', 'fun') + '<br>কোথায় জন্মায়,<br>উপকার ও ক্ষতি', cwK('শৈবাল', 'alg') + '<br>কী, উপকার<br>ও অপকার', cwK('অ্যামিবা', 'amo') + ' ও<br>' + cwK('এন্টামিবা', 'ent') + '<br>চলা, খাওয়া, বংশবৃদ্ধি'];
  u += `<div class="abs cards" style="top:560px">` + cs.map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="height:310px;width:540px;opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div>${c}</div></div>`; }).join('') + `</div>`;
  return { svg: r.s, ui: u, noChip: true };
});
