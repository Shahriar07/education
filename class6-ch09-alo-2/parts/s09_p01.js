/* ৯ক: recap: three numbered rows, each with a small moving picture (the same drawings as before) */
part('s09_p01', { scene: 9, label: '৯ক', first: true, title: "আজ যা শিখলাম",
  screen: "নেভি পটভূমি, ব্যানার \"আজ যা শিখলাম\"। তিনটি নম্বর দেওয়া সারি, প্রতিটির ডানে ছোট চলমান ছবি: মসৃণ ও কোঁচকানো তলে রশ্মি; অভিলম্বের দুই পাশে সমান কোণে রশ্মি; দর্পণের সামনে বস্তু আর পেছনে সমান দূরে প্রতিবিম্ব।" }, [
  { c: "আজ যা শিখলাম।" },
  { c: "এক, আলো বাধা পেয়ে ফিরে এলে প্রতিফলন, ফিরে না এলে শোষণ। মসৃণ তলে নিয়মিত, অমসৃণ তলে বিক্ষিপ্ত প্রতিফলন।", d: 9.0 },
  { c: "দুই, আপতন কোণ সমান প্রতিফলন কোণ।" },
  { c: "তিন, দর্পণে প্রতিবিম্ব বস্তুর সমান, দর্পণের পেছনে সমান দূরে, আর তাতে পার্শ্ব পরিবর্তন হয়।", d: 7.6 }
], function (t, S) {
  let s = bg(NAVY), u = banner('আজ যা শিখলাম', S.P(0, 0.05, 0.3), 1, 130);
  const rows = [`ফিরে এলে ${yel9('প্রতিফলন')}, না ফিরলে ${yel9('শোষণ')};<br>মসৃণে ${yel9('নিয়মিত')}, অমসৃণে ${yel9('বিক্ষিপ্ত')}`, `${yel9('আপতন কোণ = প্রতিফলন কোণ')}`, `প্রতিবিম্ব ${yel9('সমান')}, পেছনে ${yel9('সমান দূরে')},<br>${yel9('পার্শ্ব পরিবর্তন')}`];
  rows.forEach((r, i) => { const p = S.P(i + 1, 0, 0.15); if (p <= 0) return; const top = 300 + i * 220, cx = 1660, cy = top + 88;
    u += `<div class="abs rrow" style="left:70px;width:1380px;top:${top}px;opacity:${cl(p * 2).toFixed(2)};transform:translateX(${F(-80 * (1 - ease(p)))}px)"><div class="num">${BN(i + 1)}</div><div>${r}</div></div>`;
    let d = `<rect x="${cx - 190}" y="${cy - 95}" width="380" height="190" rx="26" fill="#1b2b5c" stroke="#33488c" stroke-width="3"/>`; const c = (t % 3) / 3;
    if (i === 0) d += case1(cx - 95, cy + 45, false, { k: 0.26, outP: Math.min(1, c * 2) }) + case1(cx + 95, cy + 45, true, { k: 0.26, outP: Math.min(1, c * 2) });
    if (i === 1) { const th = 20 + 25 * (0.5 + 0.5 * Math.sin(t * 1.2)), a = th * Math.PI / 180, O = [cx, cy + 70], L = 130;
      d += `<line x1="${cx - 150}" y1="${O[1]}" x2="${cx + 150}" y2="${O[1]}" stroke="${COL9B.mirror}" stroke-width="7"/>` + D9.dash(cx, O[1], cx, O[1] - 150, 1, '#fff', 5);
      d += arc9b(O[0], O[1], 55, -a, COL9B.inc) + arc9b(O[0], O[1], 55, a, COL9B.ref) + ray9b(O[0] - L * Math.sin(a), O[1] - L * Math.cos(a), O[0], O[1], 1, Y, 7) + ray9b(O[0], O[1], O[0] + L * Math.sin(a), O[1] - L * Math.cos(a), 1, Y, 7); }
    if (i === 2) { const dx = 60 + 40 * Math.sin(t * 1.1);
      d += `<line x1="${cx}" y1="${cy - 80}" x2="${cx}" y2="${cy + 80}" stroke="${COL9B.mirror}" stroke-width="7"/>`;
      d += `<rect x="${F(cx + dx - 14)}" y="${cy - 40}" width="28" height="80" rx="8" fill="#1f6f8b" stroke="#fff" stroke-width="3"/><rect x="${F(cx - dx - 14)}" y="${cy - 40}" width="28" height="80" rx="8" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/>`;
      d += `<line x1="${cx}" y1="${cy + 60}" x2="${F(cx + dx)}" y2="${cy + 60}" stroke="#6BD66B" stroke-width="6"/><line x1="${cx}" y1="${cy + 60}" x2="${F(cx - dx)}" y2="${cy + 60}" stroke="#6BD66B" stroke-width="6"/>`; }
    s += g(p, `<clipPath id="q${i}"><rect x="${cx - 190}" y="${cy - 95}" width="380" height="190" rx="26"/></clipPath><g clip-path="url(#q${i})">${d}</g>`); });
  return { svg: s, ui: u };
});
