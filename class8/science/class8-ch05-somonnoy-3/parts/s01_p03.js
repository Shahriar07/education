/* ১গ: আজ যা জানব, three cards of one size */
part('s01_p03', { scene: 1, label: '১গ', last: true, title: "আজ যা জানব",
  screen: "শিরোনাম ওপরে থাকে; নিচে তিনটি একই মাপের কার্ড একে একে: ১ মেরুরজ্জু কোথায়, কেমন (হলুদ); ২ প্রতিবর্ত ক্রিয়া ও তার চক্র (নীল, গোলাপি); ৩ রেচন: ফুসফুস, চর্ম, বৃক্ক (টিল, কমলা, বেগুনি)।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, মেরুরজ্জু কোথায় থাকে, দেখতে কেমন।" },
  { c: "দুই, প্রতিবর্ত ক্রিয়া আর তার পাঁচ অংশের চক্র।" },
  { c: "তিন, রেচন: শরীর বর্জ্য বের করে কোন তিন অঙ্গ দিয়ে।" }
], function (t, S) {
  const r = titleCardN(t + 3, TITLE853);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="top:560px;${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  const cs = [`${cwN('মেরুরজ্জু', 'cord')}<br>কোথায়, কেমন`, `${cwN('প্রতিবর্ত ক্রিয়া', 'sens')}<br>ও তার ${cwN('চক্র', 'mot')}`, `রেচন: ${cwN('ফুসফুস', 'lung')},<br>${cwN('চর্ম', 'skin')}, ${cwN('বৃক্ক', 'kid')}`];
  u += `<div class="abs cards" style="top:650px">` + cs.map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="height:300px;width:540px;opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div style="text-align:center;line-height:1.4">${c}</div></div>`; }).join('') + `</div>`;
  return { svg: r.s, ui: u, noChip: true };
});
