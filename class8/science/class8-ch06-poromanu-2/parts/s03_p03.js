/* ৩গ: the rule (the inner orbit fills first) and the short way of writing it; term card ইলেকট্রন বিন্যাস. The two models stay small at
   the sides (pattern 4). */
part('s03_p03', { scene: 3, label: '৩গ', last: true, title: "ইলেকট্রন বিন্যাস",
  screen: "নেভি পর্দা, দুই পাশে ছোট দুটি পরমাণু (বইয়ের ধাঁচে: কেন্দ্রে প্রতীক, সবুজ বলয়ে ইলেকট্রন): বাঁয়ে Li (২, ১), ডানে C (২, ৪)। মাঝে নিয়ম: আগে ভেতরের কক্ষপথ ভরে, তারপর বাইরেরটা। লেখা ওঠে: লিথিয়াম ২, ১; কার্বন ২, ৪ (সংখ্যা সবুজ)। টার্ম কার্ড \"ইলেকট্রন বিন্যাস / Electron configuration\"।" }, [
  { c: "নিয়মটা হলো, আগে ভেতরের কক্ষপথ ভরে, তারপর বাইরেরটা।" },
  { c: "এটা সংক্ষেপে লেখা যায়। লিথিয়াম: দুই, এক। কার্বন: দুই, চার।" },
  { c: "কোন কক্ষপথে কয়টি ইলেকট্রন আছে, তাকে বলে ইলেকট্রন বিন্যাস।" }
], function (t, S) {
  let s = bg2() + defs71(), u = '';
  const ph = t * 0.5, dim = t >= S.A(2) ? 0.5 : 1;
  s += batom(330, 470, { s: 'Li', sh: [2, 1], R: [100, 170], r0: 46, re: 18, ph, hi: t < S.A(1) ? Math.floor(S.P(0, 0, 1) * 2) : -1 }, dim);
  s += batom(1590, 470, { s: 'C', sh: [2, 4], R: [100, 170], r0: 46, re: 18, ph: -ph, hi: t < S.A(1) ? Math.floor(S.P(0, 0, 1) * 2) : -1 }, dim);
  u += labK(960, 230, 'আগে ভেতরের কক্ষপথ, তারপর বাইরেরটা', 'y', S.P(0, 0.05, 0.2), 48);
  if (t >= S.A(1)) { const g = c => `<span style="color:${C82.e}">${c}</span>`;
    u += `<div class="abs" style="left:560px;width:800px;top:380px;text-align:center;font-weight:700;font-size:64px;line-height:1.6;color:#fff;opacity:${(S.P(1, 0.1, 0.25) * dim).toFixed(2)}">লিথিয়াম: ${g('২, ১')}<br><span style="opacity:${S.P(1, 0.5, 0.65).toFixed(2)}">কার্বন: ${g('২, ৪')}</span></div>`; }
  u += labK(330, 720, 'লিথিয়াম', 'w', 1, 44) + labK(1590, 720, 'কার্বন', 'w', 1, 44);
  if (t >= S.A(2)) u += termCardW('ইলেকট্রন বিন্যাস', 'Electron configuration', S.P(2, 0, 0.12), 1, 960, 860, 0.85);
  u += scaleNoteK(1440, 30, 1);
  return { svg: s, ui: u };
});
