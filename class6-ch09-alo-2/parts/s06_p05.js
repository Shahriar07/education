/* ৬ঙ: the three cases side by side (small copies of the same drawings), one rule for all; then the answer to the hook: the
   mirror sends all the torch's light one way (one bright spot), the paper spreads it (no bright spot). */
part('s06_p05', { scene: 6, label: '৬ঙ', last: true, title: "তিন ঘটনা পাশাপাশি, শুরুর প্রশ্নের উত্তর",
  screen: "নেভি পটভূমি, তিনটি নম্বর দেওয়া কার্ডে তিন ঘটনার ছোট নকশা (মসৃণ ও কোঁচকানো তল, চিত্র ৯.৯, চিত্র ৯.১০); ওপরে \"আপতন কোণ = প্রতিফলন কোণ\"। তারপর কার্ডগুলো আবছা হয়, নিচে শুরুর প্রশ্নের উত্তর দুই সারিতে: আয়না: সব আলো এক দিকে, উজ্জ্বল দাগ; সাদা কাগজ: আলো চারদিকে ছড়ায়, দাগ নেই।" }, [
  { c: "তিনটি ঘটনা পাশাপাশি দেখো। সবখানে একটাই নিয়ম: আপতন কোণ সমান প্রতিফলন কোণ।", d: 7.6 },
  { c: "তাহলে আয়নায় টর্চ ফেললে দেয়ালে উজ্জ্বল দাগ পড়ে কেন? আয়না মসৃণ, তাই সব আলো এক দিকে ফেরে, এক জায়গায় পড়ে।", d: 9.2 },
  { c: "সাদা কাগজ অমসৃণ, আলো চারদিকে ছড়িয়ে দেয়। তাই দেয়ালের কোনো এক জায়গায় উজ্জ্বল দাগ পড়ে না।", d: 8.4 }
], function (t, S) {
  let s = bg(NAVY), u = '';
  const dim = 1 - 0.6 * S.P(1, 0, 0.2);
  u += `<div class="abs" style="left:0;width:1920px;top:150px;text-align:center;font-weight:700;font-size:58px;opacity:${S.P(0, 0.4, 0.6).toFixed(2)}"><span style="color:${COL9B.inc}">আপতন কোণ</span> <span style="color:#fff">=</span> <span style="color:${COL9B.ref}">প্রতিফলন কোণ</span></div>`;
  /* three cards, 580 × 420, with the drawings scaled to fit */
  [0, 1, 2].forEach(i => { const p = S.P(0, 0.05 + i * 0.1, 0.25 + i * 0.1); if (p <= 0) return; const x0 = 45 + i * 625, y0 = 225, o = cl(p * 2) * dim;
    s += `<rect x="${x0}" y="${y0}" width="580" height="390" rx="30" fill="#1b2b5c" stroke="#33488c" stroke-width="3" opacity="${o.toFixed(2)}"/>`;
    s += `<circle cx="${x0 + 50}" cy="${y0 + 50}" r="34" fill="${Y}" opacity="${o.toFixed(2)}"/>`; u += `<div class="abs" style="left:${x0 + 16}px;top:${y0 + 20}px;width:68px;text-align:center;font-size:46px;font-weight:700;color:#0f1b3d;opacity:${o.toFixed(2)}">${BN(i + 1)}</div>`;
    if (i === 0) { s += case1(x0 + 160, y0 + 330, false, { k: 0.36, o }); s += case1(x0 + 430, y0 + 330, true, { k: 0.36, o }); }
    if (i === 1) { const d = fig99({ o }, 0.42, x0 - 150, y0 - 40); s += d.svg; }
    if (i === 2) { const d = fig910({ o, I: 1, back: 1 }, 0.34, x0 - 70, y0 + 40); s += d.svg; } });
  /* the answer to the hook */
  const row = (i, txt, p) => p > 0 ? `<div class="abs rrow" style="left:160px;width:1560px;top:${640 + i * 135}px;opacity:${cl(p * 2).toFixed(2)};transform:translateX(${F(-60 * (1 - ease(p)))}px)">${txt}</div>` : '';
  u += row(0, `<b style="color:${Y}">আয়না:</b>&nbsp; সব আলো এক দিকে ফেরে, তাই উজ্জ্বল দাগ`, S.P(1, 0.15, 0.3));
  u += row(1, `<b style="color:${Y}">সাদা কাগজ:</b>&nbsp; আলো চারদিকে ছড়ায়, তাই দাগ নেই`, S.P(2, 0.15, 0.3));
  s += tick(1830, 700, 34, S.P(1, 0.7, 0.85)) + tick(1830, 835, 34, S.P(2, 0.7, 0.85));
  return { svg: s, ui: u };
});
