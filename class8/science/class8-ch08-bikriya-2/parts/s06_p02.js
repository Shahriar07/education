/* ৬খ: the four kinds as four cases, one at a time, four cards of one size; each with its letter pattern, balls and today's example. */
part('s06_p02', { scene: 6, label: '৬খ', title: "চার রকম বিক্রিয়া",
  screen: "চারটি একই মাপের কার্ড একে একে, আগেরগুলো ম্লান: ১ সংযোজন (সবুজ) A + B → AB, উদাহরণ Fe + S → FeS; ২ দহন (কমলা) পদার্থ + O₂ → তাপ ও আলো, উদাহরণ S + O₂ → SO₂; ৩ প্রতিস্থাপন (নীল) A + BC → AC + B, উদাহরণ Fe + CuSO₄; ৪ বিযোজন (গোলাপি) AB → A + B, উদাহরণ CaCO₃ → CaO + CO₂। শেষে চারটিই পাশাপাশি উজ্জ্বল।" }, [
  { c: "এবার চার রকম বিক্রিয়া পাশাপাশি দেখি।" },
  { c: "সংযোজন: দুটি জুড়ে একটি, A যোগ B থেকে AB।" },
  { c: "দহন: কোনো পদার্থ অক্সিজেনে পুড়ে তাপ আর আলো দেয়।" },
  { c: "প্রতিস্থাপন: একটি মৌল অন্যটিকে সরিয়ে তার জায়গা নেয়।" },
  { c: "বিযোজন: একটি যৌগ ভেঙে দুই বা তার বেশি পদার্থ।" }
], function (t, S) {
  let s = bg2(), u = '';
  const C = [['সংযোজন', `A + B → AB`, `${fm8('Fe')} + ${fm8('S')} → ${fm8('FeS')}`, 'g'], ['দহন', `পদার্থ + ${fm8('O2')} →<br>তাপ ও আলো`, `${fm8('S')} + ${fm8('O2')} → ${fm8('SO2')}`, 'o'],
    ['প্রতিস্থাপন', `A + BC → AC + B`, `${fm8('Fe')} + ${fm8('CuSO4')}<br>→ ${fm8('FeSO4')} + ${fm8('Cu')}`, 'b'], ['বিযোজন', `AB → A + B`, `${fm8('CaCO3')}<br>→ ${fm8('CaO')} + ${fm8('CO2')}`, 'p']];
  const all = t >= S.A(4) + 3;
  C.forEach(([nm, pat, ex, k], i) => { if (t < S.A(i + 1)) return; const b = all || t < S.A(i + 2) ? 1 : 0.85;
    const x = 80 + i * 450, y = 230, c = K2C[k];
    u += `<div class="abs" style="left:${x}px;top:${y}px;width:410px;height:560px;box-sizing:border-box;border-radius:30px;background:${c.f};border:5px solid ${c.b};opacity:${(S.P(i + 1, 0, 0.15) * b).toFixed(2)};padding:26px 22px;text-align:center;color:${c.t};font-weight:700">
      <div style="display:inline-flex;width:80px;height:80px;border-radius:50%;background:${c.b};color:#fff;align-items:center;justify-content:center;font-size:50px">${BN(i + 1)}</div>
      <div style="font-size:54px;margin-top:14px">${nm}</div><div style="font-size:46px;margin-top:30px;line-height:1.35">${pat}</div>
      <div style="font-size:40px;margin-top:40px;line-height:1.45;font-weight:600">${ex}</div></div>`; });
  return { svg: s, ui: u };
});
