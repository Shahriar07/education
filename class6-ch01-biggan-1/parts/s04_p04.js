/* ৪ঘ: the rule of the experiment in the book's words */
part('s04_p04', { scene: 4, label: '৪ঘ', last: true, title: "পরীক্ষণের মূল কথা",
  screen: "টার্ম কার্ড পরীক্ষণ / Experiment; নেভি প্যানেলে বইয়ের কথা: সকল কিছু স্থির রেখে একটি মাত্র চলক পরিবর্তন করা হয়।" }, [
  { c: "পরীক্ষা করে নতুন জ্ঞান পাওয়ার এই পদ্ধতিকে বলে পরীক্ষণ।" },
  { c: "এর মূল কথা: সকল কিছু স্থির রেখে একটি মাত্র চলক পরিবর্তন করা।" }
], function (t, S) {
  let s = bg(NAVY), u = '';
  u += termCard('পরীক্ষণ', 'Experiment', S.P(0, 0.1, 0.35), 1, 960, 360, 0.95);
  if (t >= S.A(1)) u += `<div class="abs" style="left:210px;top:620px;width:1500px;padding:40px 50px 30px;box-sizing:border-box;background:#1b2b5c;border:3px solid #33488c;border-radius:36px;text-align:center;opacity:${S.P(1, 0.05, 0.2).toFixed(2)}">` +
    `<span style="font-size:64px;font-weight:700;color:#fff">সকল কিছু স্থির রেখে </span><span style="font-size:64px;font-weight:700;color:${Y};opacity:${t >= S.A(1) + 1.6 ? 1 : 0.35}">একটি মাত্র চলক পরিবর্তন</span></div>`;
  return { svg: s, ui: u };
});
