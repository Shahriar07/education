/* ৬গ: both cases side by side (made in one place, work in far cells: coordination); then the opening question again in full with the
   money plant on screen, and its answer */
part('s06_p03', { scene: 6, label: '৬গ', last: true, title: "শুরুর প্রশ্নের উত্তর",
  screen: "দুটি একই মাপের কার্ড পাশাপাশি: সবুজ ১ অক্সিন: আগায় তৈরি, বাঁকা বৃদ্ধি; গোলাপি ২ ফ্লোরিজেন: পাতায় তৈরি, পত্রমূলে ফুল। নিচে টিল কার্ড \"তৈরি এক জায়গায়, কাজ দূরের কোষে: এটাই সমন্বয়\"। তারপর জানালার পাশের মানিপ্ল্যান্ট আবার, প্রশ্ন-কার্ড পুরো প্রশ্নসহ। উত্তরে জানালা দিয়ে হলুদ রশ্মি \"আলো: উদ্দীপক\", ডগায় সবুজ অক্সিনের বিন্দু, ডগা জানালার দিকে; লেবেল \"আলোকমুখী চলন\"।" }, [
  { c: "দুটো ক্ষেত্রেই হরমোন তৈরি হয় এক জায়গায়, আর কাজ করে দূরের কোষে।" },
  { c: "এভাবেই উদ্ভিদের নানা অংশের কাজে সমন্বয় হয়।" },
  { c: "এবার সেই প্রশ্ন। চোখ নেই, মস্তিষ্ক নেই, তবু জানালার পাশের মানিপ্ল্যান্টের ডগা আলোর দিকে বাঁকে কীভাবে?", d: 10 },
  { c: "আলো এখানে উদ্দীপক। ডগার অক্সিন ডগাকে আলোর দিকে বাঁকিয়ে বাড়ায়। এটাই আলোকমুখী চলন।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(2)) {
    s += bg2();
    u += caseCard(180, 230, 740, 200, BN(1), hw('অক্সিন', 'aux'), 'আগায় তৈরি, বাঁকা বৃদ্ধি', 'g', S.P(0, 0, 0.15));
    u += caseCard(1000, 230, 740, 200, BN(2), hw('ফ্লোরিজেন', 'flo'), 'পাতায় তৈরি, পত্রমূলে ফুল', 'p', S.P(0, 0.08, 0.23));
    u += caseCard(360, 520, 1200, 200, '✓', 'তৈরি এক জায়গায়, কাজ দূরের কোষে', 'এটাই উদ্ভিদে ' + hw('সমন্বয়', 'y'), 't', t >= S.A(1) ? S.P(1, 0.05, 0.25) : 0);
    return { svg: s, ui: u };
  }
  const bend = t >= S.A(3) ? 1 : 1, side = CV85.rmSide(), wide = CV85.rmWide(0);
  const cam = t < S.A(3) ? W3.mix(wide, side, ease(S.P(2, 0.3, 0.9))) : side;
  const P = W3.frame({ cam, sun: Q85.SUN_RM, v85: { rm: true, plant: { turn: Math.PI, bend, old: 1, grow: 1 } } });
  if (t < S.A(3)) u += qcard2('চোখ নেই, মস্তিষ্ক নেই, তবু ডগা আলোর দিকে বাঁকে কীভাবে?', S.P(2, 0.05, 0.2), 1, 130, 1500, 54);
  else { const o = S.P(3, 0.05, 0.2); CV85.rays().forEach(r => { s += path3(P, r, '#FFC83D', 7, '', 0.9 * o); });
    const r0 = CV85.rays()[0], [rx, ry] = P(...r0[0]); u += labK(cl(rx + 220, 260, 1600), cl(ry + 60, 200, 800), 'আলো: উদ্দীপক', 'y', o, 46);
    const ox = S.P(3, 0.3, 0.45); V85.vines.forEach(vn => { const [px, py] = P(vn.tipP.x + Q85.RM.X, vn.tipP.y, vn.tipP.z); s += `<circle cx="${F(px)}" cy="${F(py)}" r="12" fill="#7CE38B" stroke="#fff" stroke-width="4" opacity="${ox.toFixed(2)}"/>`; });
    const T = CV85.tips(), [tx, ty] = P(...T.p); u += labK(tx + 40, ty - 110, 'অক্সিন', 'g', ox, 44);
    u += labK(1500, 860, 'আলোকমুখী চলন', 'g', S.P(3, 0.7, 0.85), 48); }
  return { gl: true, svg: s, ui: u };
});
