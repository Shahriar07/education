/* ১ঘ: আজ যা জানব */
part('s01_p04', { scene: 1, label: '১ঘ', last: true, title: "আজ যা জানব",
  screen: "শিরোনাম ওপরে থাকে; নিচে তিনটি নম্বর দেওয়া কার্ড একে একে আসে: পরমাণুর ভেতরে ইলেকট্রন (সবুজ), প্রোটন (লাল), নিউট্রন (নীল); পারমাণবিক সংখ্যা (লাল) ও ভরসংখ্যা (কমলা); আইসোটোপ ও তার ব্যবহার।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, পরমাণুর ভেতরে কী আছে: ইলেকট্রন, প্রোটন আর নিউট্রন।" },
  { c: "দুই, পারমাণবিক সংখ্যা আর ভরসংখ্যা কাকে বলে।" },
  { c: "তিন, আইসোটোপ কী, আর আমাদের জীবনে তা কোথায় কাজে লাগে।" }
], function (t, S) {
  const r = titleCard8(t + 3, TITLE81);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  const cs = ['পরমাণুর ভেতরে<br>' + cw('ইলেকট্রন', 'e') + ', ' + cw('প্রোটন', 'p') + ', ' + cw('নিউট্রন', 'n'), cw('পারমাণবিক সংখ্যা', 'Z') + '<br>ও ' + cw('ভরসংখ্যা', 'A'), cw('আইসোটোপ', 't') + '<br>ও তার ব্যবহার'];
  u += `<div class="abs cards">` + cs.map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div>${c}</div></div>`; }).join('') + `</div>`;
  return { svg: r.s, ui: u, noChip: true };
});
