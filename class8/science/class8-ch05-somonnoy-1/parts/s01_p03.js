/* ১গ: আজ যা জানব */
part('s01_p03', { scene: 1, label: '১গ', last: true, title: "আজ যা জানব",
  screen: "শিরোনাম ওপরে থাকে; নিচে তিনটি নম্বর দেওয়া কার্ড একে একে: উদ্ভিদে সমন্বয় করে হরমোন; অক্সিন (সবুজ), জিব্বেরেলিন (টিল), ইথিলিন (লাল), ফ্লোরিজেন (গোলাপি) কে কী করে; আলো (হলুদ) আর অভিকর্ষে (বেগুনি) উদ্ভিদের চলন।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, উদ্ভিদের কাজগুলো মিলিয়ে চালায় হরমোন।" },
  { c: "দুই, অক্সিন, জিব্বেরেলিন, ইথিলিন আর ফ্লোরিজেন কে কী করে।" },
  { c: "তিন, আলো আর অভিকর্ষে উদ্ভিদ কীভাবে সাড়া দেয়।" }
], function (t, S) {
  const r = titleCard85(t + 3, TITLE851);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  const cs = ['উদ্ভিদে সমন্বয়<br>করে হরমোন', hw('অক্সিন', 'aux') + ', ' + hw('জিব্বেরেলিন', 'gib') + ',<br>' + hw('ইথিলিন', 'eth') + ', ' + hw('ফ্লোরিজেন', 'flo'), hw('আলো', 'light') + ' আর ' + hw('অভিকর্ষে', 'grav') + '<br>উদ্ভিদের চলন'];
  u += `<div class="abs cards">` + cs.map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div>${c}</div></div>`; }).join('') + `</div>`;
  return { svg: r.s, ui: u, noChip: true };
});
