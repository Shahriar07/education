/* ৫গ: time: one turn of the Earth is one day (2D space scene: the Sun on the left, the lit half facing it) */
part('s05_p03', { scene: 5, label: '৫গ', title: "সময়: এক দিন",
  screen: "মহাকাশ (গাঢ় পটভূমি, তারা): বাঁয়ে সূর্য, ডানে পৃথিবী, সূর্যের দিকের অর্ধেক আলোকিত। পৃথিবী নিজ অক্ষে এক পাক ঘোরে, একটি হলুদ বিন্দু (তোমার জায়গা) দিন থেকে রাত হয়ে আবার দিনে; গোল তীর; লেবেল '১ দিন' (নীল)।" }, [
  { c: "সময়ের একক সেকেন্ড। কিন্তু প্রতিদিন আমরা মিনিট, ঘণ্টা, দিন বেশি বলি।" },
  { c: "পৃথিবী নিজ অক্ষে একবার ঘুরে আগের অবস্থায় ফিরে আসতে যে সময় লাগে, তা হলো এক দিন।" }
], function (t, S) {
  /* the Sun is far to the left, so the Earth's left half is lit; the spot turns once (360°) during sentence 2 */
  const rot = t < S.A(1) ? 0 : 360 * ease(S.P(1, 0.1, 0.9));
  /* not to scale: the Sun is drawn much larger than the Earth (really 109 times its diameter), the distance much shorter */
  let s = `<rect width="1920" height="1080" fill="#0b1430"/>` + stars(t, 70, 2) + sun(240, 540, 200, t, 1);
  const R = 90, EX = 1250, EY = 560;
  s += litSphere(EX, EY, R, earthFace(R, rot), 'ea');
  const a = (rot + 270) * Math.PI / 180, vis = Math.cos(a), sx = EX + Math.sin(a) * R * 0.9;
  if (vis > 0) s += `<circle cx="${F(sx)}" cy="${EY - 16}" r="10" fill="${K2C.y.b}" stroke="#fff" stroke-width="4"/>`;
  if (t >= S.A(1)) { s += `<g opacity="${S.P(1, 0.05, 0.2).toFixed(2)}" transform="rotate(${F(rot)} ${EX} ${EY - R - 70})">${turnArrow(EX, EY - R - 70, 50, K2C.b.b)}</g>`; u2 = 0; }
  let u = t >= S.A(1) ? labK(EX, EY + R + 80, 'এক পাক = ১ দিন', 'b', S.P(1, 0.85, 0.95)) : '';
  u += `<div class="abs" style="left:130px;top:790px;width:220px;text-align:center;opacity:.9"><span style="color:#ffe9a8;font-size:42px;font-weight:700">সূর্য</span></div>`;
  u += `<div class="abs" style="right:60px;top:40px"><span style="color:#fff;font-size:40px;font-weight:700;background:rgba(255,255,255,.12);padding:12px 24px 8px;border-radius:24px">স্কেল অনুযায়ী নয়</span></div>`;
  return { svg: s, ui: u };
});
var u2 = 0;
