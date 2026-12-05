/* ৩ক: how to group so many microorganisms? From the five kingdoms of class six to the three kingdoms of today */
part('s03_p01', { scene: 3, label: '৩ক', first: true, title: "এত অণুজীব, কীভাবে ভাগ করবে?",
  screen: "প্রশ্ন-কার্ড। তারপর ষষ্ঠ শ্রেণির পাঁচ রাজ্যের পাঁচটি চিপ; তার মধ্যে মনেরা, প্রোটিস্টা, ফানজাই উজ্জ্বল হয়, বাকি দুটি ম্লান। শেষে বড় করে \"এখন: তিন রাজ্য\"।" }, [
  { c: "এত রকম অণুজীব। এদের কীভাবে ভাগ করবে?", d: 5.5 },
  { c: "ষষ্ঠ শ্রেণিতে তুমি জীবজগতের পাঁচটি রাজ্যের কথা পড়েছ।" },
  { c: "সেখানে অণুজীবরা ছিল মনেরা, প্রোটিস্টা আর ফানজাই রাজ্যে।" },
  { c: "এখন অণুজীব বিজ্ঞানীরা অণুজীব জগৎকে তিনটি রাজ্যে ভাগ করেন।" }
], function (t, S) {
  let s = bg2(), u = '';
  u += card('এত রকম অণুজীব। এদের কীভাবে ভাগ করবে?', S.P(0, 0.05, 0.2), 1 - 0.6 * S.P(1, 0, 0.1), 140, 1300, 60);
  const K5 = ['মনেরা', 'প্রোটিস্টা', 'ফানজাই', 'উদ্ভিদ', 'প্রাণী'], mic = [1, 1, 1, 0, 0];
  if (t >= S.A(1)) K5.forEach((n, i) => { const p = S.P(1, 0.1 + i * 0.1, 0.25 + i * 0.1), lit = t >= S.A(2) ? (mic[i] ? 1 : 1 - 0.65 * S.P(2, 0.1, 0.3)) : 1;
    u += `<div class="abs" style="left:${170 + i * 330}px;top:430px;width:290px;text-align:center;opacity:${(cl(p * 2) * lit * (1 - 0.6 * S.P(3, 0, 0.2))).toFixed(2)}"><span style="display:inline-block;background:${mic[i] && t >= S.A(2) ? '#FFF4D6' : '#fff'};border:5px solid ${mic[i] && t >= S.A(2) ? '#E9B12E' : '#e6dcc6'};color:${mic[i] && t >= S.A(2) ? '#6E4C00' : '#0f1b3d'};border-radius:28px;font-weight:700;font-size:52px;line-height:1.2;padding:18px 30px 10px">${n}</span></div>`; });
  if (t >= S.A(1)) u += `<div class="abs" style="left:0;width:1920px;top:330px;text-align:center;opacity:${(S.P(1, 0, 0.15) * (1 - 0.6 * S.P(3, 0, 0.2))).toFixed(2)}"><span style="font-weight:700;font-size:48px;color:#55607a">ষষ্ঠ শ্রেণি: জীবজগতের পাঁচ রাজ্য</span></div>`;
  if (t >= S.A(3)) u += `<div class="abs" style="left:0;width:1920px;top:640px;text-align:center;opacity:${S.P(3, 0.3, 0.5).toFixed(2)};transform:scale(${back(S.P(3, 0.3, 0.6)).toFixed(3)})"><span style="display:inline-block;background:#DDF4F1;border:6px solid #3FB8A8;color:#145C54;border-radius:40px;font-weight:700;font-size:80px;line-height:1.2;padding:24px 60px 14px">এখন: অণুজীব জগতের তিন রাজ্য</span></div>`;
  return { svg: s, ui: u };
});
