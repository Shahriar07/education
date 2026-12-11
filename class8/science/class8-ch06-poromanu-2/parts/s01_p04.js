/* ১ঘ: আজ যা জানব, three cards of one size */
part('s01_p04', { scene: 1, label: '১ঘ', last: true, title: "আজ যা জানব",
  screen: "শিরোনাম ওপরে থাকে; নিচে তিনটি একই মাপের নেভি কার্ড একে একে: ১ ইলেকট্রন বিন্যাস (সবুজ শব্দ): কোন কক্ষপথে কয়টি; ২ নিষ্ক্রিয় ও সক্রিয় পরমাণু; ৩ আয়ন: ক্যাটায়ন (গোলাপি), অ্যানায়ন (নীল), আর যৌগ।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, কোন কক্ষপথে কয়টি ইলেকট্রন থাকে। একে বলে ইলেকট্রন বিন্যাস।" },
  { c: "দুই, কোন পরমাণু নিষ্ক্রিয়, আর কোনটা সক্রিয়।" },
  { c: "তিন, আয়ন কী, ক্যাটায়ন আর অ্যানায়ন কী, আর কীভাবে যৌগ তৈরি হয়।" }
], function (t, S) {
  const r = titleCard82(t + 3, false);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="top:470px;${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  const cs = [`<span style="color:${C82.e};font-weight:700">ইলেকট্রন বিন্যাস</span><br>কোন কক্ষপথে<br>কয়টি ইলেকট্রন`, `<span style="color:${Y};font-weight:700">নিষ্ক্রিয়</span> ও<br><span style="color:${Y};font-weight:700">সক্রিয়</span> পরমাণু`, `আয়ন: <span style="color:${C82.cat};font-weight:700">ক্যাটায়ন</span>,<br><span style="color:${C82.an};font-weight:700">অ্যানায়ন</span>, আর যৌগ`];
  u += `<div class="abs cards" style="top:560px">` + cs.map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="height:310px;width:540px;opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div>${c}</div></div>`; }).join('') + `</div>`;
  /* the title's sodium atom is hidden behind the cards: draw the title without it */
  return { svg: r.s.replace(/<g opacity[^]*$/, ''), ui: u, noChip: true };
});
