/* ৩গ: a village pond (algae, protozoa: kingdom 3) and a city flat (দই with bacteria: kingdom 2) */
part('s03_p03', { scene: 3, label: '৩গ', last: true, title: "গ্রামের পুকুর, শহরের দই",
  screen: "3D গ্রামের ডোবা: সবুজাভ পানি, ঘাট, পেছনে টিনের ঘর; ক্যামেরা বাঁ থেকে ডানে চলে পানির ওপর জুম ইন; কমলা ট্যাগ \"শৈবাল, প্রোটোজোয়া: রাজ্য ৩\"। তারপর শহরের ফ্ল্যাট: ফ্রিজের পাশে টেবিলে দইয়ের হাঁড়ি, জুম ইন; টিল ট্যাগ \"ব্যাকটেরিয়া: রাজ্য ২\"। শেষে কোণে ছোট করে তিন রাজ্যের চিত্র, রাজ্য ১ বেগুনি।" }, [
  { c: "গ্রামের পুকুরের সবুজ পানিতে থাকে শৈবাল আর প্রোটোজোয়া। এরা রাজ্য তিনের।" },
  { c: "শহরের ফ্ল্যাটে ফ্রিজের পাশে রাখা দইয়ের হাঁড়িতে আছে ব্যাকটেরিয়া। এরা রাজ্য দুইয়ের।" },
  { c: "আর ভাইরাস থাকে রাজ্য একে। গ্রাম হোক বা শহর, অণুজীব আছে আমাদের চারপাশে।" }
], function (t, S) {
  let u = '', s = '';
  if (t < S.A(1)) {
    const k = S.P(0, 0, 1), cam = k < 0.55 ? CV71.pond(-3 + 5 * ease(k / 0.55)) : W3.mix(CV71.pond(2), CV71.pondIn(1.2, 1.4, 1.6), ease((k - 0.55) / 0.45));
    const P = W3.frame({ cam, v71: { pond: true } }); void P;
    u += labK(960, 760, 'শৈবাল, প্রোটোজোয়া: রাজ্য ৩', 'o', S.P(0, 0.55, 0.7), 48);
    return { gl: true, ui: u };
  }
  if (t < S.A(2)) {
    const k = S.P(1, 0, 1), cam = W3.mix(CV71.fWide(), CV71.fPot(0.6), ease(cl((k - 0.15) / 0.6)));
    W3.frame({ cam, v71: { flat: true } });
    u += labK(960, 300, 'ব্যাকটেরিয়া: রাজ্য ২', 't', S.P(1, 0.6, 0.75), 48);
    return { gl: true, ui: u };
  }
  s += bg2(); const r = kingChart(220, [1, 1, 1, 1, 1], [1, 0.5, 0.5], 1); s += r.s; u += r.u;
  u += `<div class="abs" style="left:${960 - 560 - 290}px;top:${220 + 172}px;width:580px;height:350px;border:8px solid #8C7AE6;border-radius:44px;opacity:${S.P(2, 0.1, 0.3).toFixed(2)}"></div>`;
  return { svg: s, ui: u };
});
