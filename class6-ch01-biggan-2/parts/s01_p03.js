/* ১গ: আজ যা জানব */
part('s01_p03', { scene: 1, label: '১গ', last: true, title: "আজ যা জানব", screen: "আজ যা জানব: তিনটি সাদা কার্ড, টিল নম্বর।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, রাশি, মৌলিক একক আর যৌগিক একক।" },
  { c: "দুই, এসআই পদ্ধতি, আর দৈর্ঘ্য, ভর ও সময়ের একক।" },
  { c: "তিন, ঠিকভাবে মাপার কয়েকটা কৌশল।" }
], function (t, S) {
  let s = bg2(), u = '';
  u += `<div class="abs" style="left:0;width:1920px;top:180px;text-align:center;color:#145C54;font-size:72px;font-weight:700;opacity:${S.P(0, 0.05, 0.3).toFixed(2)}">আজ যা জানব</div>`;
  ['রাশি, মৌলিক ও যৌগিক একক', 'এসআই; দৈর্ঘ্য, ভর, সময়ের একক', 'ঠিকভাবে মাপার কৌশল'].forEach((c, i) => { const p = S.P(1 + i, 0, 0.3); if (p <= 0) return;
    u += `<div class="abs card" style="left:${120 + i * 575}px;top:380px;opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)});height:300px"><div class="num" style="width:90px;height:90px;font-size:56px">${BN(i + 1)}</div><div style="font-size:50px;font-weight:700;line-height:1.3">${c}</div></div>`; });
  return { svg: s, ui: u };
});
