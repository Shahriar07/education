/* ৬খ: case 2, different places on the Earth's surface: the Earth is not perfectly round (flattened at the poles) and it spins. 1 kg:
   pole 9.83 N, tropics 9.79 N, equator 9.78 N (the book's values), on three spring balances side by side. */
part('s06_p02', { scene: 6, label: '৬খ', title: "কেস ২: ভূপৃষ্ঠের নানা জায়গায়",
  screen: "কেস ব্যানার '২ ভূপৃষ্ঠের নানা জায়গায়'। বাঁয়ে মেরুর দিকে একটু চাপা, ঘুরন্ত পৃথিবী (স্কেল অনুযায়ী নয়), তিনটি বিন্দু: মেরু, ক্রান্তীয় অঞ্চল, বিষুব। ডানে তিনটি একই রকম স্প্রিং নিক্তি, প্রতিটিতে ১ কেজি; কাঁটার পাঠ একে একে: ৯.৮৩, ৯.৭৯, ৯.৭৮ নিউটন।" }, [
  { c: "এবার পৃথিবীর নানা জায়গায় একই এক কেজি ঝোলাই।" },
  { c: "পৃথিবী পুরো গোল নয়, আর নিজের অক্ষে ঘুরছে। তাই সব জায়গায় g সমান নয়।" },
  { c: "মেরুতে ওজন ৯.৮৩ নিউটন, ক্রান্তীয় অঞ্চলে ৯.৭৯, আর বিষুবে ৯.৭৮ নিউটন।" }
], function (t, S) {
  let s = bg2(), u = banner2('কেস ২: নানা জায়গায়', S.P(0, 0, 0.1), 1, 110, '২');
  const cx = 470, cy = 650, r = 280;
  s += earth2D(cx, cy, r, Math.PI, 0.08, t * 0.4, 1, 'e62');
  const ry = r * 0.92, PL = [['মেরু', 90, 9.83], ['ক্রান্তীয়', 23.5, 9.79], ['বিষুব', 0, 9.78]];
  PL.forEach(([nm, lat, g], i) => { const a = lat * Math.PI / 180, x = cx + r * Math.cos(a), y = cy - ry * Math.sin(a), o = S.P(0, 0.2 + i * 0.2, 0.35 + i * 0.2);
    s += `<circle cx="${F(x)}" cy="${F(y)}" r="14" fill="#E9B12E" stroke="#fff" stroke-width="4" opacity="${o.toFixed(2)}"/>`;
    u += labK(i === 0 ? x + 140 : x + 130, i === 0 ? y - 40 : y, nm, 'w', o, 42);
    const bx = 1060 + i * 290, oo = t >= S.A(2) ? S.P(2, i * 0.28, 0.12 + i * 0.28) : 0;
    s += sbal2D(bx, 390, g * ease(oo), 20, 'N', o, 300);
    s += `<g opacity="${o.toFixed(2)}"><rect x="${bx - 60}" y="${390 + 300 + 96}" width="120" height="70" rx="12" fill="#2f3337"/><text x="${bx}" y="${390 + 300 + 142}" text-anchor="middle" font-family="Hind Siliguri" font-weight="700" font-size="32" fill="#fff">১ কেজি</text></g>`;
    u += labK(bx, 345, nm, 'w', o, 42);
    if (oo > 0) u += labK(bx, 905, `${BN(g.toFixed(2))} N`, 'p', oo, 46); });
  if (t >= S.A(1)) u += labK(300, 280, 'g সব জায়গায় সমান নয়', 'r', S.P(1, 0.4, 0.55), 44);
  u += labK(1740, 120, 'স্কেল অনুযায়ী নয়', 'w', 1, 40);
  return { svg: s, ui: u };
});
