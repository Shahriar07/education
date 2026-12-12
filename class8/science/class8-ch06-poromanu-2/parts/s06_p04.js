/* ৬ঘ: the three cases side by side, cards of one size (rule 07); the one being said is bright, the others dimmed */
part('s06_p04', { scene: 6, label: '৬ঘ', last: true, title: "তিনটি কেস পাশাপাশি",
  screen: "তিনটি একই মাপের নেভি কার্ড পাশাপাশি, যেটির কথা বলা হচ্ছে সেটি উজ্জ্বল: ১ (গোলাপি) সোডিয়াম ১টি দেয় → Na⁺, ক্যাটায়ন; ২ (নীল) ফ্লোরিন ১টি নেয় → F⁻, অ্যানায়ন; ৩ (হলুদ) দুটো পরস্পরকে টানে → NaF, যৌগ। প্রতিটি কার্ডের নিচে তার সমীকরণ।" }, [
  { c: "তাহলে মনে রাখো। সোডিয়াম একটি ইলেকট্রন দিয়ে হয় ক্যাটায়ন।" },
  { c: "ফ্লোরিন একটি ইলেকট্রন নিয়ে হয় অ্যানায়ন।" },
  { c: "আর বিপরীত আধানের দুই আয়ন পরস্পরকে টেনে তৈরি করে যৌগ।" }
], function (t, S) {
  let s = bg2(), u = '';
  const cur = t < S.A(1) ? 0 : t < S.A(2) ? 1 : t < S.A(2) + 3.5 ? 2 : -1, b = i => cur === -1 || cur === i ? 1 : 0.35;
  const C = [['সোডিয়াম দেয়', `১টি ইলেকট্রন দিয়ে<br>${ionS('Na', '+')}: <span style="color:${C82.cat}">ক্যাটায়ন</span>`, C82.cat, [[sym('Na'), '→', ionS('Na', '+') + ' + ' + ionS('e', '−')]]],
    ['ফ্লোরিন নেয়', `১টি ইলেকট্রন নিয়ে<br>${ionS('F', '−')}: <span style="color:${C82.an}">অ্যানায়ন</span>`, C82.an, [[sym('F') + ' + ' + ionS('e', '−'), '→', ionS('F', '−')]]],
    ['পরস্পরকে টানে', `বিপরীত আধান<br>${sym('NaF')}: <span style="color:${Y}">যৌগ</span>`, Y, [[ionS('Na', '+') + ' + ' + ionS('F', '−'), '→', sym('NaF')]]]];
  C.forEach(([a, bdy, c, eq], i) => { const o = S.P(i, 0, 0.15) + (t >= S.A(i) ? 1 : 0);
    u += caseK(120 + i * 580, 260, 520, 400, BN(i + 1), a, bdy, c, o, b(i));
    u += `<div class="abs" style="left:${120 + i * 580}px;width:520px;top:700px;text-align:center;font-weight:700;font-size:50px;color:#fff;opacity:${(cl(o) * (0.35 + 0.65 * b(i))).toFixed(2)}">${eq[0].join(' ')}</div>`; });
  return { svg: s, ui: u };
});
