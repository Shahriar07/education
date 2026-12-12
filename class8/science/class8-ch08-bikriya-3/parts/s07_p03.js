/* ৭গ: the question: lemon juice instead of vinegar on lime? Pause. Answer: lemon juice is an acid too, so it is neutralization; warm. */
part('s07_p03', { scene: 7, label: '৭গ', last: true, title: "প্রশ্ন: লেবুর রস দিলে?",
  screen: "ল্যাব বেঞ্চে চুনের বিকার, ড্রপারে এবার লেবুর রস (হলুদ ফোঁটা); প্রশ্ন-কার্ড: চুনে ভিনেগারের বদলে লেবুর রস দিলে কী হবে? থামা। তারপর উত্তর-সারি: লেবুর রসও অম্ল, তাই এটাও প্রশমন; থার্মোমিটার ওঠে।" }, [
  { c: "একটা প্রশ্ন: চুনে ভিনেগারের বদলে লেবুর রস দিলে কী হবে?", d: 6 },
  { c: "লেবুর রসও অম্ল। তাই এটাও প্রশমন বিক্রিয়া, আর বিকারটা একইভাবে গরম হয়।" }
], function (t, S) {
  let s = '', u = '';
  const tp = t - S.A(1), T = 25 + 9 * cl(tp / 6);
  const P = W3.frame({ cam: CV88.lab([-0.15, 1.2, 0.6], [-0.15, 1.0, -0.05], 38), v88: { lab: { show: ['beaker', 'dropper'], bkColor: '#f3f0d8', bkLev: t >= S.A(1) ? 0.01 + 0.01 * cl(tp / 6) : 0, powder: 1, bkT: T, drop: t >= S.A(1) ? (tp % 0.9) * 0.5 : undefined, t } } });
  if (t < S.A(1)) u += card(`<div style="font-size:52px">চুনে ভিনেগারের বদলে<br>লেবুর রস দিলে কী হবে?</div>`, S.P(0, 0.05, 0.2), 1, 720, 1100, 52);
  else { const r = tag3(P, [Q88.LAB - 0.15, 1.08, -0.05], 320, -40, 'লেবুর রস: অম্ল', 'o', S.P(1, 0.05, 0.2), 44); s += r.s; u += r.u;
    u += readout(260, 650, 'থার্মোমিটার', `${BN(Math.round(T))} °সে`, S.P(1, 0.2, 0.35)); u += prow(820, null, `এটাও ${cq8('প্রশমন', 'g')}: বিকার গরম হয়`, 'g', S.P(1, 0.4, 0.55), 460, 1000, 46); }
  return { gl: true, svg: s, ui: u };
});
