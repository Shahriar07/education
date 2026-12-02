/* ২খ: the seven fundamental quantities and their units */
part('s02_p02', { scene: 2, label: '২খ', title: "মৌলিক একক",
  screen: "ক্রিম পটভূমি; সাতটি রাশি একে একে কার্ডে (দৈর্ঘ্য সবুজ, ভর গোলাপি, সময় নীল, বাকিগুলো সাদা)। টার্ম কার্ড মৌলিক একক / Fundamental unit।" }, [
  { c: "কিছু রাশির একক দিয়ে কোনো কিছু সরাসরি মাপা যায়, যেমন দৈর্ঘ্য মিটারে।" },
  { c: "এমন রাশি সাতটি: দৈর্ঘ্য, ভর, সময়, তাপমাত্রা, বিদ্যুৎ প্রবাহ, আলোক ঔজ্জ্বল্য, আর পদার্থের পরিমাণ।" },
  { c: "এদের একককে বলে মৌলিক একক।" }
], function (t, S) {
  let s = bg2(), u = '';
  const Q = [['দৈর্ঘ্য', 'g'], ['ভর', 'p'], ['সময়', 'b'], ['তাপমাত্রা', 'w'], ['বিদ্যুৎ প্রবাহ', 'w'], ['আলোক ঔজ্জ্বল্য', 'w'], ['পদার্থের পরিমাণ', 'w']];
  Q.forEach(([w, k], i) => { const p = t < S.A(1) ? (i === 0 ? S.P(0, 0.3, 0.5) : 0) : S.P(1, 0.08 + i * 0.12, 0.2 + i * 0.12); if (p <= 0) return;
    const row = i < 4 ? 0 : 1, col = i < 4 ? i : i - 4, n = row ? 3 : 4, x = 960 + (col - (n - 1) / 2) * 430, y = 260 + row * 190;
    u += `<div class="abs" style="left:${x - 200}px;top:${y}px;width:400px;display:flex;justify-content:center;opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})">${chip2(`${BN(i + 1)}. ${w}`, k, 48)}</div>`; });
  if (t >= S.A(2)) u += termK('মৌলিক একক', 'Fundamental unit', S.P(2, 0.1, 0.3), 1, 960, 780, 0.8);
  return { svg: s, ui: u };
});
