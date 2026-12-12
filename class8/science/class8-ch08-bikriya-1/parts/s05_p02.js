/* ৫খ: the definition in the book's words, term by term; the example Zn + H₂SO₄ → ZnSO₄ + H₂ with names under each; term card. */
part('s05_p02', { scene: 5, label: '৫খ', title: "রাসায়নিক সমীকরণ",
  screen: "নেভি প্যানেলে সংজ্ঞা অংশে অংশে: বিক্রিয়কদ্রব্য (নীল) ও উৎপন্ন দ্রব্যকে (সবুজ) প্রতীক, সংকেত ও চিহ্নের (+, → বা =) সাহায্যে সংক্ষেপে প্রকাশ করা = রাসায়নিক সমীকরণ। নিচে উদাহরণ পদে পদে: Zn + H₂SO₄ → ZnSO₄ + H₂, প্রতিটির নিচে নাম (জিংক, সালফিউরিক এসিড, জিংক সালফেট, হাইড্রোজেন)। টার্ম কার্ড: রাসায়নিক সমীকরণ / Chemical equation।" }, [
  { c: "বিক্রিয়ক আর উৎপন্ন পদার্থকে প্রতীক, সংকেত আর চিহ্ন দিয়ে সংক্ষেপে লেখাকে বলে রাসায়নিক সমীকরণ।" },
  { c: "চিহ্নগুলো হলো যোগ, তীর, কখনো সমান।" },
  { c: "যেমন, জিংক আর সালফিউরিক এসিড থেকে তৈরি হয় জিংক সালফেট আর হাইড্রোজেন।" },
  { c: "লেখা হয় Zn + H₂SO₄ → ZnSO₄ + H₂।" }
], function (t, S) {
  let s = bg2(), u = '';
  const b0 = t >= S.A(2) ? 0.85 : 1, D = [['বিক্রিয়কদ্রব্য ও', 'b', 0], ['উৎপন্ন দ্রব্যকে', 'g', 0.12], ['প্রতীক, সংকেত ও', 'y', 0.3], ['চিহ্নের সাহায্যে', 'p', 0.45], ['সংক্ষেপে প্রকাশ করা', 'w', 0.6]];
  u += fpanel(160, 150, 1600, 260, S.P(0, 0, 0.1));
  u += `<div class="abs" style="left:190px;top:185px;width:1540px;display:flex;flex-wrap:wrap;justify-content:center;gap:16px 18px">` + D.map(([w, k, p]) => { const q = S.P(0, p, p + 0.12); return q > 0 ? `<span style="opacity:${(cl(q) * b0).toFixed(2)}">${chip2(w, k, 52)}</span>` : ''; }).join('') + `</div>`;
  if (t >= S.A(1)) u += fline(160, 1600, 425, [['+', S.P(1, 0.1, 0.25)], ['&nbsp;&nbsp;&nbsp;&nbsp;', 1], ['→', S.P(1, 0.3, 0.45)], ['&nbsp;&nbsp;&nbsp;&nbsp;', 1], ['=', S.P(1, 0.55, 0.7)]].map(([h, p]) => [`<span style="color:${C88('p')}">${h}</span>`, p, b0]), 1, 76);
  if (t >= S.A(2)) { count88(['Zn', 'H2SO4'], ['ZnSO4', 'H2']);
    const T = [['Zn', 'b', 'জিংক', 0.1], ['+', 0, '', 0.25], ['H2SO4', 'b', 'সালফিউরিক এসিড', 0.3], ['→', 0, '', 0.55], ['ZnSO4', 'g', 'জিংক সালফেট', 0.6], ['+', 0, '', 0.75], ['H2', 'g', 'হাইড্রোজেন', 0.8]];
    const sx = [330, 520, 760, 1010, 1240, 1450, 1620];
    T.forEach(([f, k, nm, p], i) => { const q = i < 4 ? S.P(2, p * 0.9, p * 0.9 + 0.12) : S.P(2, p * 0.9, p * 0.9 + 0.12); if (q <= 0) return;
      u += `<div class="abs" style="left:${sx[i] - 160}px;top:540px;width:320px;text-align:center;color:${INKG};font-weight:700;font-size:84px;opacity:${cl(q).toFixed(2)}">${k ? cq8(fm8(f), k) : f}</div>`;
      if (nm) u += `<div class="abs" style="left:${sx[i] - 160}px;top:660px;width:320px;text-align:center;color:${C88(k)};font-weight:700;font-size:40px;line-height:1.2;opacity:${cl(q).toFixed(2)}">${nm}</div>`; }); }
  if (t >= S.A(3)) u += termK('রাসায়নিক সমীকরণ', 'Chemical equation', S.P(3, 0.15, 0.4), 1, 960, 790);
  return { svg: s, ui: u };
});
