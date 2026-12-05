/* ৭গ: how each gets its food, in three cards of one size; the card being talked about is bright, the others dimmed */
part('s07_p03', { scene: 7, label: '৭গ', last: true, title: "কে কীভাবে খাবার পায়",
  screen: "তিনটি একই মাপের কার্ড: ছত্রাক (হালকা লাল; ছবি: রুটির ছত্রাক; \"মরা জিনিস বা জীবিত জীবের দেহ থেকে\"), শৈবাল (হালকা সবুজ; স্পাইরোগাইরা; \"নিজের খাবার নিজে তৈরি করে\"), অ্যামিবা (হালকা নীল; অ্যামিবা; \"ক্ষণপদ দিয়ে খাবার ধরে\")। যার কথা হচ্ছে সেটি উজ্জ্বল, বাকিগুলো ম্লান।" }, [
  { c: "তাহলে এই তিনজন খাবার পায় তিনভাবে।" },
  { c: "ছত্রাক খাবার নেয় মরা জিনিস বা জীবিত জীবের দেহ থেকে।" },
  { c: "শৈবাল নিজের খাবার নিজেই তৈরি করে।" },
  { c: "আর অ্যামিবা ক্ষণপদ দিয়ে খাবার ধরে খায়।" }
], function (t, S) {
  let s = defs71() + bg2(), u = '';
  const cur = t < S.A(1) ? 0 : t < S.A(2) ? 1 : t < S.A(3) ? 2 : 3;
  const C = [[330, 'ছত্রাক', 'fun', 'মরা জিনিস বা জীবিত<br>জীবের দেহ থেকে'], [960, 'শৈবাল', 'alg', 'নিজের খাবার<br>নিজে তৈরি করে'], [1590, 'অ্যামিবা', 'amo', 'ক্ষণপদ দিয়ে<br>খাবার ধরে']];
  C.forEach(([x, n, k, d], i) => { const o = S.P(0, 0.1 + i * 0.2, 0.22 + i * 0.2) * (cur === 0 || cur === i + 1 ? 1 : 0.45); if (o <= 0) return; const c = k1(k);
    s += `<rect x="${x - 275}" y="150" width="550" height="680" rx="32" fill="#1b2b5c" stroke="${c}" stroke-width="5" opacity="${o.toFixed(2)}"/>`;
    let pic = i === 0 ? micView(x, 360, 150, mouldPic(x, 360, 150, 1, t), 1, 'g' + i) : i === 1 ? micView(x, 360, 150, spirogyra(x - 150, 330, 6, 50, 32, 0.1, 1) + spirogyra(x - 150, 400, 6, 50, 32, -0.1, 1), 1, 'g' + i) : amoebaFig(x, 360, 115, { lobes: amoLobesAt(t), t }).s;
    s += `<g opacity="${o.toFixed(2)}">${pic}</g>`;
    u += `<div class="abs" style="left:${x - 265}px;width:530px;top:560px;text-align:center;opacity:${o.toFixed(2)}"><div style="color:${c};font-weight:700;font-size:58px;line-height:1.2">${n}</div><div style="color:#fff;font-weight:600;font-size:46px;line-height:1.3;margin-top:10px">${d}</div></div>`; });
  return { svg: s, ui: u };
});
