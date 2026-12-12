/* ২গ: what mass depends on: what the thing is made of, and how many atoms and molecules are in it (two boxes of dots: more particles,
   more mass); the definition built piece by piece. */
part('s02_p03', { scene: 2, label: '২গ', last: true, title: "ভর কিসের উপর নির্ভর করে",
  screen: "সাদা প্যানেলে সংজ্ঞা: 'বস্তুতে মোট পদার্থের পরিমাণ = ভর'; 'নির্ভর করে: কী দিয়ে তৈরি, কত অণু-পরমাণু'। নিচে দুটি বাক্স, একটায় ১২টি, অন্যটায় ২৪টি সবুজ কণা; নিচে লেবেল 'বেশি কণা = বেশি ভর'। শেষে 'ভর বস্তুর নিজের ধর্ম'।" }, [
  { c: "ভর নির্ভর করে বস্তুটি কী দিয়ে তৈরি, আর তাতে কত অণু-পরমাণু আছে তার উপর।" },
  { c: "তাই ভর বস্তুর নিজের ধর্ম। বস্তুকে যেখানেই নাও, ভর একই থাকে।" }
], function (t, S) {
  let s = bg2(), u = '';
  u += fpanel(200, 150, 1520, 260, 1);
  u += `<div class="abs" style="left:250px;width:1420px;top:185px;color:#0f1b3d;font-weight:700;font-size:50px;line-height:1.5"><span>বস্তুতে মোট পদার্থের পরিমাণ = ${cqG('ভর', 'm')}।</span><br><span style="opacity:${S.P(0, 0.2, 0.35).toFixed(2)}">নির্ভর করে: কী দিয়ে তৈরি, আর কত অণু-পরমাণু আছে।</span></div>`;
  [[560, 12], [1360, 24]].forEach(([cx, n], j) => { const o = S.P(0, 0.4 + j * 0.15, 0.55 + j * 0.15);
    s += `<rect x="${cx - 260}" y="450" width="520" height="300" rx="30" fill="#fff" stroke="#e6dcc6" stroke-width="4" opacity="${o.toFixed(2)}"/>`;
    for (let i = 0; i < n; i++) { const c = i % 6, r = Math.floor(i / 6); s += `<circle cx="${cx - 200 + c * 80}" cy="${505 + r * 66}" r="26" fill="${K2C.g.b}" opacity="${o.toFixed(2)}"/>`; }
    u += labK(cx, 790, j ? 'বেশি কণা: বেশি ভর' : 'কম কণা: কম ভর', 'g', o, 44); });
  if (t >= S.A(1)) u += labK(960, 890, 'ভর বস্তুর নিজের ধর্ম: যেখানেই নাও, একই', 'w', S.P(1, 0.1, 0.25), 46);
  return { svg: s, ui: u };
});
