/* ১গ: আজ যা জানব */
part('s01_p03', { scene: 1, label: '১গ', last: true, title: "আজ যা জানব",
  screen: "শিরোনাম ওপরে; তিনটি একই মাপের সাদা কার্ড একে একে: ১ ভর কী, তার একক (সবুজ); ২ ওজন, W = mg; ভর আর ওজনের পার্থক্য (গোলাপি); ৩ লিফটে, মহাশূন্যে আর চাঁদে ওজন কেন বদলায়।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, ভর কী, আর তার একক।" },
  { c: "দুই, ওজন কী, আর ভর ও ওজনের পার্থক্য।" },
  { c: "তিন, লিফটে, মহাশূন্যে আর চাঁদে ওজন কেন বদলায়।" }
], function (t, S) {
  const r = titleCardG(t + 3, TITLE872);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="top:545px;${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  const cs = [`${cqG('ভর', 'm')} কী,<br>তার একক`, `${cqG('ওজন', 'W')}: W = mg;<br>ভর ও ওজনের পার্থক্য`, `লিফটে, মহাশূন্যে, চাঁদে<br>ওজন কেন বদলায়`];
  u += `<div class="abs cards" style="top:630px">` + cs.map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="height:290px;width:540px;opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div style="text-align:center;line-height:1.4">${c}</div></div>`; }).join('') + `</div>`;
  return { svg: r.s, ui: u, noChip: true };
});
