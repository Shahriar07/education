/* ৪গ: uses of শৈবাল: alginate in ice cream (city flat), iodine and potassium in sea weed (picture), food in fish farming (village pond) */
part('s04_p03', { scene: 4, label: '৪গ', title: "শৈবালের উপকার",
  screen: "শহরের ফ্ল্যাট: ক্যামেরা ফ্রিজের পাশের টেবিলে আইসক্রিমের কাপে জুম; সবুজ ট্যাগ \"অ্যালজিন: সামুদ্রিক শৈবাল থেকে\"। তারপর নেভি প্যানেলে সামুদ্রিক বাদামি শৈবালের ছবি, পাশে \"আয়োডিন\", \"পটাশিয়াম\"। শেষে গ্রামের ডোবা: পাড়ে \"মাছের খাবার\" বস্তা, পানিতে সবুজ শৈবাল; ট্যাগ \"মাছ চাষে খাদ্য\" (মাছ আঁকা নয়)।" }, [
  { c: "শৈবাল আমাদের কী কাজে লাগে?", d: 5.5 },
  { c: "আইসক্রিম তৈরিতে লাগে সামুদ্রিক শৈবাল থেকে পাওয়া অ্যালজিন।" },
  { c: "সামুদ্রিক শৈবাল আয়োডিন আর পটাশিয়ামের ভালো উৎস।" },
  { c: "আর মাছ চাষে শৈবাল মাছের খাবার হিসেবে কাজে লাগে।" }
], function (t, S) {
  let u = '', s = '';
  if (t < S.A(3)) {
    const cam = t < S.A(1) ? W3.mix(CV71.fWide(), CV72.ice(0.9), ease(S.P(0, 0.2, 1))) : W3.mix(CV72.ice(0.9), CV72.ice(0.42), ease(S.P(1, 0, 0.5)));
    W3.frame({ cam, v71: { flat: true }, v72: { ice: true } });
    if (t >= S.A(1)) u += labK(960, 230, 'অ্যালজিন: সামুদ্রিক শৈবাল থেকে', 'alg', S.P(1, 0.45, 0.6) * (t >= S.A(2) ? 1 - S.P(2, 0, 0.1) : 1), 50);
    if (t >= S.A(2)) { const o = S.P(2, 0, 0.2);
      s += `<rect width="1920" height="1080" fill="#000" opacity="${(0.45 * o).toFixed(2)}"/>`;
      s += `<g opacity="${o.toFixed(2)}"><rect x="560" y="180" width="800" height="660" rx="36" fill="#0f1b3d" fill-opacity=".96" stroke="${k1('alg')}" stroke-width="4"/><rect x="640" y="220" width="330" height="580" rx="24" fill="#eaf6fb"/></g>`;
      s += `<g opacity="${o.toFixed(2)}">${brownAlga(760, 780, 520, t)}${brownAlga(860, 790, 430, t + 1)}</g>`;
      u += labK(960, 150, 'সামুদ্রিক শৈবাল', 'alg', o, 48);
      u += labK(1160, 400, 'আয়োডিন', 'y', S.P(2, 0.3, 0.42), 52) + labK(1160, 560, 'পটাশিয়াম', 'y', S.P(2, 0.5, 0.62), 52);
    }
  } else {
    const A = CV71.pond(3.2, 1.2, 7.2, 0.0), B = { pos: [M4.X + 3.6, 1.05, M4.PR + 2.4], look: [M4.X + 2.0, 0.0, M4.PR - 0.6], fov: 44 };
    W3.frame({ cam: W3.mix(A, B, ease(S.P(3, 0, 0.5))), v71: { pond: true }, v72: { alg: 0.3, sack: true } });
    u += labK(960, 230, 'মাছ চাষে খাদ্য', 'alg', S.P(3, 0.4, 0.55), 52);
  }
  return { gl: true, svg: s, ui: u };
});
