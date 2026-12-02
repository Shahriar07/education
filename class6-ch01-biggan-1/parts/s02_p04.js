/* ২ঘ: the definition of science, in the book's words, phrase by phrase */
part('s02_p04', { scene: 2, label: '২ঘ', last: true, title: "বিজ্ঞানের সংজ্ঞা",
  screen: "টার্ম কার্ড বিজ্ঞান / Science; তারপর নেভি প্যানেলে সংজ্ঞা অংশ অংশ করে, যে অংশ বলা হচ্ছে সেটা উজ্জ্বল, বাকিটা ম্লান।" }, [
  { c: "এবার বলা যায়, বিজ্ঞান কী।" },
  { c: "বিজ্ঞান হলো প্রকৃতি ও প্রাকৃতিক ঘটনা সম্পর্কে জ্ঞান," },
  { c: "যা পর্যবেক্ষণ ও পরীক্ষা থেকে পাওয়া, বা পরীক্ষা-নিরীক্ষা দ্বারা সমর্থিত," },
  { c: "এবং একটি বিজ্ঞানসম্মত দৃষ্টিভঙ্গি।" }
], function (t, S) {
  let s = bg(NAVY), u = '';
  u += termCard('বিজ্ঞান', 'Science', S.P(0, 0.05, 0.3), t < S.A(1) ? 1 : 1 - S.P(1, 0, 0.12), 960, 420);
  if (t >= S.A(1)) {
    const ph = [['বিজ্ঞান হলো ', '#fff', -1], ['প্রকৃতি ও প্রাকৃতিক ঘটনা সম্পর্কে জ্ঞান,', Y, 1], ['যা পর্যবেক্ষণ ও পরীক্ষা থেকে পাওয়া,', Q1.time, 2], ['বা পরীক্ষা-নিরীক্ষা দ্বারা সমর্থিত,', Q1.time, 2], ['এবং একটি বিজ্ঞানসম্মত দৃষ্টিভঙ্গি।', Q1.len, 3]];
    const cur = t < S.A(2) ? 1 : t < S.A(3) ? 2 : 3;
    u += `<div class="abs" style="left:170px;top:190px;width:1580px;padding:50px 60px;box-sizing:border-box;background:#1b2b5c;border:3px solid #33488c;border-radius:40px;opacity:${S.P(1, 0.05, 0.2).toFixed(2)}">` +
      ph.map(([w, c, sg]) => { const shown = sg < 0 || t >= S.A(sg); if (!shown) return ''; const b = sg < 0 || sg === cur ? 1 : 0.42;
        return `<div style="font-size:66px;font-weight:700;line-height:1.45;color:${c};opacity:${b}">${w}</div>`; }).join('') + `</div>`;
  }
  return { svg: s, ui: u };
});
