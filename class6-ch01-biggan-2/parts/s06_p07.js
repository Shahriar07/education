/* ৬ছ: the three ways side by side */
part('s06_p07', { scene: 6, label: '৬ছ', last: true, title: "তিন কৌশল",
  screen: "তিনটি সাদা কার্ড পাশাপাশি, প্রতিটিতে ছবি আর কথা: চোখ খাড়া রাখো (চোখ ও রুলার); অনেকগুলো একসাথে মেপে ভাগ করো (মুদ্রার স্তূপ); জানা ভরের সাথে তুলনা করো (দাঁড়িপাল্লা)।" }, [
  { c: "তাহলে তিনটি কৌশল শিখলাম।" },
  { c: "চোখ রাখো খাড়া। অনেকগুলো একসাথে মেপে ভাগ করো। আর জানা ভরের সাথে তুলনা করো।" }
], function (t, S) {
  let s = bg2(), u = '';
  const C = [['চোখ খাড়া রাখো', 'g'], ['অনেকগুলো মেপে ভাগ করো', 'g'], ['জানা ভরের সাথে তুলনা', 'p']], at = [0.0, 0.35, 0.7];
  C.forEach(([w, k], i) => { const p = t < S.A(1) ? 0 : S.P(1, at[i], at[i] + 0.15); if (p <= 0) return; const x = 380 + i * 580;
    s += `<rect x="${x - 260}" y="240" width="520" height="520" rx="36" fill="${K2C[k].f}" stroke="${K2C[k].b}" stroke-width="5" opacity="${cl(p * 3).toFixed(2)}"/>`;
    u += `<div class="abs" style="left:${x - 240}px;top:600px;width:480px;height:140px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:44px;line-height:1.25;font-weight:700;color:${K2C[k].t};opacity:${cl(p * 3).toFixed(2)}">${w}</div>`;
    let ic = '';
    if (i === 0) ic = `<rect x="${x - 170}" y="470" width="340" height="40" rx="6" fill="#d9b27a" stroke="#8a5a30" stroke-width="4"/>` + eye(x, 360, 0.6) + `<line x1="${x}" y1="400" x2="${x}" y2="470" stroke="${K2C.g.b}" stroke-width="7" stroke-dasharray="10 8"/>`;
    if (i === 1) for (let j = 0; j < 8; j++) ic += `<rect x="${x - 70}" y="${540 - j * 26}" width="140" height="22" rx="8" fill="#c8ccd0" stroke="#7d848b" stroke-width="3"/>`;
    if (i === 2) ic = `<line x1="${x}" y1="560" x2="${x}" y2="370" stroke="#555" stroke-width="8"/><line x1="${x - 150}" y1="370" x2="${x + 150}" y2="370" stroke="#555" stroke-width="8"/><path d="M${x - 200} 470 Q${x - 150} 520 ${x - 100} 470 Z" fill="#b08a3c"/><path d="M${x + 100} 470 Q${x + 150} 520 ${x + 200} 470 Z" fill="#b08a3c"/><line x1="${x - 150}" y1="370" x2="${x - 150}" y2="470" stroke="#555" stroke-width="3"/><line x1="${x + 150}" y1="370" x2="${x + 150}" y2="470" stroke="#555" stroke-width="3"/><rect x="${x - 240}" y="560" width="480" height="16" rx="6" fill="#5c4033"/>`;
    s += `<g opacity="${cl(p * 3).toFixed(2)}">${ic}</g>`; });
  return { svg: s, ui: u };
});
