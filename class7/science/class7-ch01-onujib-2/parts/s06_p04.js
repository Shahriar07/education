/* ৬ঘ: the three states side by side in three cards of one size; where it lives (names only, nothing drawn); এমিবিক আমাশয়; a doctor's advice */
part('s06_p04', { scene: 6, label: '৬ঘ', last: true, title: "তিন অবস্থা পাশাপাশি, এমিবিক আমাশয়",
  screen: "তিনটি একই মাপের কার্ড পাশাপাশি: ১ সাধারণ অবস্থা (এন্টামিবা), ২ সিস্ট, ৩ স্পোরুলেশন। তারপর কার্ড ম্লান হয়, নিচে নামের পিল (কোনো ছবি নয়): মানুষ, বানর, বিড়াল, কুকুর, শুকর, ইঁদুর, আর \"বৃহদন্ত্রে থাকে\"। টার্ম কার্ড এমিবিক আমাশয় / Amoebic dysentery। শেষে সবুজ ট্যাগ \"চিকিৎসকের পরামর্শে ওষুধ\"।" }, [
  { c: "তাহলে এন্টামিবার তিনটি অবস্থা দেখলাম: সাধারণ অবস্থা, সিস্ট আর স্পোরুলেশন।" },
  { c: "এরা পরজীবী। মানুষ, বানর, বিড়াল, কুকুর, শুকর আর ইঁদুরের বৃহদন্ত্রে থাকে।" },
  { c: "মানুষের এক ধরনের আমাশয় এরা ঘটায়, নাম এমিবিক আমাশয়।" },
  { c: "চিকিৎসকের পরামর্শে ঠিকমতো ওষুধ খেলে এ রোগ সেরে যায়।" }
], function (t, S) {
  let s = defs71() + bg2(), u = '';
  const dimC = t >= S.A(1) ? 1 - 0.55 * S.P(1, 0, 0.1) : 1;
  const C = [[330, '১', 'সাধারণ অবস্থা'], [960, '২', 'সিস্ট'], [1590, '৩', 'স্পোরুলেশন']];
  C.forEach(([x, n, nm], i) => { const o = S.P(0, 0.15 + i * 0.22, 0.27 + i * 0.22) * dimC; if (o <= 0) return;
    s += `<rect x="${x - 270}" y="150" width="540" height="520" rx="30" fill="#1b2b5c" stroke="#33488c" stroke-width="4" opacity="${o.toFixed(2)}"/>`;
    s += i === 0 ? entaFig(x, 400, 140, { t, lobes: entLobesAt(t), o }).s : i === 1 ? cystPic(x, 400, 110, 1, 1, o) : fissionPic(x, 400, 120, 2, t, o).s;
    u += `<div class="abs" style="left:${x - 260}px;width:520px;top:585px;display:flex;justify-content:center;align-items:center;gap:16px;opacity:${o.toFixed(2)}"><span style="display:inline-flex;align-items:center;justify-content:center;width:62px;height:62px;border-radius:50%;background:${Y};color:#1a1a2e;font-weight:700;font-size:44px">${n}</span><span style="color:#fff;font-weight:700;font-size:46px">${nm}</span></div>`; });
  if (t >= S.A(1)) { const dn = t >= S.A(2) ? 0.5 : 1;
    ['মানুষ', 'বানর', 'বিড়াল', 'কুকুর', 'শুকর', 'ইঁদুর'].forEach((n, i) => u += labK(340 + i * 248, 760, n, 'w', S.P(1, 0.2 + i * 0.08, 0.28 + i * 0.08) * dn, 44));
    u += labK(960, 860, 'এদের বৃহদন্ত্রে থাকে', 'ent', S.P(1, 0.75, 0.88) * dn, 46); }
  if (t >= S.A(2) && t < S.A(3)) u += termK('এমিবিক আমাশয়', 'Amoebic dysentery', S.P(2, 0.5, 0.7), 1, 960, 400);
  if (t >= S.A(3)) u += labK(960, 400, 'চিকিৎসকের পরামর্শে ওষুধ', 'alg', S.P(3, 0.3, 0.45), 54);
  return { svg: s, ui: u };
});
