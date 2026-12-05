/* ৩গ: the scientific attitude */
part('s03_p03', { scene: 3, label: '৩গ', last: true, title: "বিজ্ঞানমনস্ক দৃষ্টিভঙ্গি",
  screen: "তিনটি সারি, প্রতিটিতে সবুজ টিক: যৌক্তিকভাবে চিন্তা করা, অপরের মতামতের মূল্য দেওয়া, নিজের ভুল স্বীকার করা। তারপর টার্ম কার্ড বিজ্ঞানমনস্ক দৃষ্টিভঙ্গি / Scientific attitude।" }, [
  { c: "এভাবে যুক্তি দিয়ে ভাবা, অন্যের মতের মূল্য দেওয়া, আর নিজের ভুল মেনে নেওয়া," },
  { c: "একে বলে বিজ্ঞানমনস্ক দৃষ্টিভঙ্গি। বিজ্ঞানে এটাই সবচেয়ে গুরুত্বপূর্ণ।" }
], function (t, S) {
  let s = bg(NAVY), u = '';
  const rows = ['যৌক্তিকভাবে চিন্তা করা', 'অপরের মতামতের মূল্য দেওয়া', 'নিজের ভুল স্বীকার করা'], at = [0.05, 0.35, 0.65];
  const dim = t >= S.A(1) ? 1 - 0.55 * S.P(1, 0, 0.15) : 1;
  rows.forEach((w, i) => { const p = S.P(0, at[i], at[i] + 0.15); if (p <= 0) return;
    u += `<div class="abs rrow" style="top:${190 + i * 150}px;opacity:${(cl(p * 3) * dim).toFixed(2)}"><div class="num" style="background:#2a9d5c;color:#fff">✓</div>${w}</div>`; });
  if (t >= S.A(1)) u += termCardW('বিজ্ঞানমনস্ক দৃষ্টিভঙ্গি', 'Scientific attitude', S.P(1, 0.05, 0.25), 1, 960, 760, 0.8);
  return { svg: s, ui: u };
});
