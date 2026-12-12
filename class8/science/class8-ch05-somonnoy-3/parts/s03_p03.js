/* ৩গ: another reflex: a torch turned on in a dark room; one eye (rule 04: a single eye may be drawn) shuts at once */
part('s03_p03', { scene: 3, label: '৩গ', last: true, title: "হঠাৎ আলো, চোখ বন্ধ",
  screen: "অন্ধকার ঘর; টেবিলে টর্চ, মুখ তোমার দিকে। টর্চ জ্বলে, আলোর ঝলক। ডানে একটা চোখের ছবি (লেবেল 'তোমার চোখ'), আলো পড়তেই পাতা সঙ্গে সঙ্গে নেমে আসে। লেবেল 'চোখের পাতা বন্ধ: প্রতিবর্ত ক্রিয়া'।" }, [
  { c: "আরেকটা উদাহরণ। অন্ধকার ঘরে হঠাৎ টর্চ জ্বলল, আলো সোজা চোখে।" },
  { c: "চোখের পাতা সঙ্গে সঙ্গে বন্ধ হয়ে গেল। তুমি ভাবারও সময় পাওনি।" },
  { c: "চোখে প্রখর আলো পড়ামাত্র পাতা বন্ধ হওয়াও প্রতিবর্ত ক্রিয়া।" }
], function (t, S) {
  let s = '', u = '';
  const ton = S.A(0) + 5.2, on = cl((t - ton) / 0.2), lid = ease(cl((t - ton - 0.12) / 0.15));
  const P = W3.frame({ cam: CV853.dark(ease(S.P(0, 0, 0.5))), v853: { dark: { torch: on } } });
  const R = Q853.DK, [tx, ty] = P(R.X + 0.05 + 0.08 * Math.sin(0.25), R.TY + 0.03, R.TZ + 0.05 + 0.08);
  if (on > 0) s += `<defs><radialGradient id="tg3"><stop offset="0" stop-color="#fffbe8" stop-opacity="1"/><stop offset=".35" stop-color="#fff3c0" stop-opacity=".6"/><stop offset="1" stop-color="#fff3c0" stop-opacity="0"/></radialGradient></defs><circle cx="${F(tx)}" cy="${F(ty)}" r="${F(260 * on)}" fill="url(#tg3)"/>`;
  s += panelNv(1240, 160, 600, 460, 1) + eye853(1540, 390, 1.15, lid, 1);
  u += labK(1540, 680, 'তোমার চোখ', 'w', 1, 44);
  if (t >= S.A(1)) u += labK(1540, 780, 'পাতা বন্ধ হলো', 'p', S.P(1, 0.05, 0.2), 46);
  if (t >= S.A(2)) u += labK(960, 900, 'চোখের পাতা বন্ধ: প্রতিবর্ত ক্রিয়া', 't', S.P(2, 0.3, 0.45), 48);
  return { gl: true, svg: s, ui: u };
});
