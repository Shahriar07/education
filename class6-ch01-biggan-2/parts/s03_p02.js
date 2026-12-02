/* ৩খ: three systems of units */
part('s03_p02', { scene: 3, label: '৩খ', title: "তিন একক পদ্ধতি",
  screen: "সাদা প্যানেলে সারণি: পদ্ধতি | দৈর্ঘ্য | ভর | সময়; সারি এমকেএস, এফপিএস, সিজিএস একে একে; একক তার রাশির রঙে।" }, [
  { c: "এমন অনেক একক পদ্ধতি চালু ছিল।" },
  { c: "এমকেএস পদ্ধতিতে মিটার, কিলোগ্রাম, সেকেন্ড। এফপিএস পদ্ধতিতে ফুট, পাউন্ড, সেকেন্ড। সিজিএস পদ্ধতিতে সেন্টিমিটার, গ্রাম, সেকেন্ড।" },
  { c: "দেশে দেশে আলাদা একক থাকায় অনেক অসুবিধা হতো।" }
], function (t, S) {
  let s = bg2(), u = panel(220, 170, 1480, 640, S.P(0, 0.1, 0.3));
  const head = ['পদ্ধতি', 'দৈর্ঘ্য', 'ভর', 'সময়'], keys = ['w', 'g', 'p', 'b'], X = [400, 790, 1150, 1490];
  head.forEach((h, j) => u += `<div class="abs" style="left:${X[j] - 170}px;top:220px;width:340px;text-align:center;font-size:52px;font-weight:700;color:${K2C[keys[j]].t};opacity:${S.P(0, 0.3, 0.5).toFixed(2)}">${h}</div>`);
  const rows = [['এমকেএস', 'মিটার', 'কিলোগ্রাম', 'সেকেন্ড'], ['এফপিএস', 'ফুট', 'পাউন্ড', 'সেকেন্ড'], ['সিজিএস', 'সেন্টিমিটার', 'গ্রাম', 'সেকেন্ড']];
  rows.forEach((r, i) => { const p = t < S.A(1) ? 0 : S.P(1, 0.02 + i * 0.33, 0.12 + i * 0.33); if (p <= 0) return;
    r.forEach((w, j) => u += `<div class="abs" style="left:${X[j] - 180}px;top:${330 + i * 150}px;width:360px;display:flex;justify-content:center;opacity:${cl(p * 2).toFixed(2)}">${j ? chip2(w, keys[j], 48) : `<span style="font-size:52px;font-weight:700;color:#0f1b3d;padding-top:10px">${w}</span>`}</div>`); });
  return { svg: s, ui: u };
});
