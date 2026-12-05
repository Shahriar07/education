/* ১গ: আজ যা জানব */
part('s01_p03', { scene: 1, label: '১গ', last: true, title: "আজ যা জানব",
  screen: "শিরোনাম ওপরে থাকে; নিচে তিনটি নম্বর দেওয়া কার্ড একে একে আসে: অণুজীব ও তিন রাজ্য; ভাইরাস (বেগুনি); ব্যাকটেরিয়া (টিল)।" }, [
  { c: "আজ আমরা তিনটি জিনিস জানব।" },
  { c: "এক, অণুজীব কী, আর তাদের তিনটি রাজ্য।" },
  { c: "দুই, ভাইরাস কী দিয়ে তৈরি।" },
  { c: "তিন, ব্যাকটেরিয়ার চার রকম আকার, আর তাদের উপকার ও অপকার।" }
], function (t, S) {
  const r = titleCard7(t + 3, TITLE71);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  const cs = [cw71('অণুজীব', 't') + '<br>ও তিন রাজ্য', cw71('ভাইরাস', 'virus') + '<br>কী দিয়ে তৈরি', cw71('ব্যাকটেরিয়া', 'bact') + '<br>আকার, উপকার, অপকার'];
  u += `<div class="abs cards">` + cs.map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div>${c}</div></div>`; }).join('') + `</div>`;
  return { svg: r.s, ui: u, noChip: true };
});
