/* ৯গ: the puzzle that leads to the next video, and the next-video card */
part('s09_p03', { scene: 9, label: '৯গ', last: true, title: "পরের ভিডিও",
  screen: "সোডিয়াম পরমাণুর ছবি: নিউক্লিয়াসের চারপাশে ১১টি সবুজ ইলেকট্রন এলোমেলো ঘুরছে, সঙ্গে প্রশ্নবোধক। প্রশ্ন-কার্ড: সোডিয়ামের ১১টি ইলেকট্রন কি সব একই কক্ষপথে ঘোরে? তারপর \"পরের ভিডিও\" কার্ড: ইলেকট্রন বিন্যাস, আয়ন, ক্যাটায়ন ও অ্যানায়ন।" }, [
  { c: "সোডিয়ামের এগারোটা ইলেকট্রন কি সব একই কক্ষপথে ঘোরে?", d: 5.5 },
  { c: "পরের ভিডিওতে জানব ইলেকট্রন বিন্যাস, আর আয়ন কীভাবে তৈরি হয়।" }
], function (t, S) {
  let s = bg2() + defs71(), u = '';
  const x = 640, y = 560, ph = t * 0.8;
  s += nuc2(x, y, 11, 12, 14, 1, 0.6);
  for (let i = 0; i < 11; i++) { const a = ph * (0.8 + (i % 3) * 0.25) + i * 0.57, r = 130 + (i * 37) % 170; s += part2(x + r * Math.cos(a), y + r * Math.sin(a), 18, 'e', 1); }
  s += `<text x="${x + 260}" y="${y - 200}" font-family="Hind Siliguri" font-weight="700" font-size="140" fill="#1F6B2E">?</text>`;
  u += labK(x, 200, 'সোডিয়াম: ১১টি ইলেকট্রন', 'g', 1, 48);
  u += card(`<div style="font-size:52px">সব কি একই কক্ষপথে?</div>`, S.P(0, 0.3, 0.45), t < S.A(1) ? 1 : 0, 300, 700, 52).replace('left:0;width:1920px', 'left:700px;width:1180px');
  if (t >= S.A(1)) u += `<div class="abs" style="left:1060px;top:330px;width:780px;opacity:${S.P(1, 0, 0.15).toFixed(2)};transform:scale(${back(S.P(1, 0, 0.15)).toFixed(3)})"><div style="background:#DDF4F1;border:6px solid #3FB8A8;border-radius:40px;padding:30px 40px 24px;text-align:center;color:#145C54;box-shadow:0 14px 30px rgba(15,27,61,.14)">` +
    `<div style="font-weight:700;font-size:56px">পরের ভিডিও</div><div style="font-weight:700;font-size:52px;line-height:1.35;margin-top:10px">ইলেকট্রন বিন্যাস,<br>আয়ন, ক্যাটায়ন ও অ্যানায়ন</div></div></div>`;
  u += scaleNote(1440, 30, 1);
  return { svg: s, ui: u };
});
