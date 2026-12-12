/* ২ঙ: the three divisions as three cards of one size; then the central one as a glowing model in a dark studio: the brain and the
   spinal cord in a see-through backbone (চিত্র ৫.৫ by its parts, rule 04). The camera goes round the model. */
part('s02_p05', { scene: 2, label: '২ঙ', last: true, title: "স্নায়ুতন্ত্রের তিন ভাগ",
  screen: "তিনটি একই মাপের কার্ড: ১ কেন্দ্রীয়, ২ প্রান্তীয়, ৩ স্বয়ংক্রিয় স্নায়ুতন্ত্র। তারপর অন্ধকার স্টুডিওতে জ্বলজ্বলে মডেল: উপরে গোলাপি ভাঁজওয়ালা মস্তিষ্ক, নিচে স্বচ্ছ নীল মেরুদণ্ডের ভেতরে জ্বলন্ত মেরুরজ্জু, দুই পাশে স্নায়ু, একটা হাতের স্নায়ু আঙুল পর্যন্ত। ক্যামেরা মডেলের চারপাশে ঘোরে। লেবেল: মস্তিষ্ক (দেহে করোটির ভেতরে), মেরুরজ্জু (মেরুদণ্ডের ভেতরে)।" }, [
  { c: "স্নায়ুতন্ত্রের তিনটি ভাগ: কেন্দ্রীয়, প্রান্তীয় আর স্বয়ংক্রিয় স্নায়ুতন্ত্র।" },
  { c: "কেন্দ্রীয় স্নায়ুতন্ত্র হলো মস্তিষ্ক আর মেরুরজ্জু।" },
  { c: "এই মডেলে উপরে মস্তিষ্ক। দেহে এটা থাকে মাথার খুলি বা করোটির ভেতরে।" },
  { c: "আর মেরুরজ্জু থাকে মেরুদণ্ডের ভেতরে, পিঠ বরাবর।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1)) { s += bg2();
    u += banner2('স্নায়ুতন্ত্রের তিন ভাগ', S.P(0, 0, 0.15), 1, 150, '✦');
    u += `<div class="abs cards" style="top:380px">` + ['কেন্দ্রীয়', 'প্রান্তীয়', 'স্বয়ংক্রিয়'].map((w, i) => { const p = S.P(0, 0.12 + i * 0.18, 0.3 + i * 0.18); return `<div class="card" style="height:300px;width:520px;opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div style="text-align:center;font-size:56px;line-height:1.3"><span style="color:${i ? '#fff' : Y}">${w}</span><br>স্নায়ুতন্ত্র</div></div>`; }).join('') + `</div>`;
    return { svg: s, ui: u }; }
  /* the model: orbit from the front-left to the side, then down the backbone */
  const a = t < S.A(3) ? -0.5 + 0.5 * ease(S.P(1, 0, 1) * 0.4 + S.P(2, 0, 1) * 0.6) : 0;
  const X = Q852.CNS.X, Z = Q852.CNS.Z, YM = CNSY852;
  const d = 0.95, look = t < S.A(3) ? [X, YM - 0.12 + 0.12 * S.P(2, 0, 0.5), Z] : [X, YM - 0.12 - 0.2 * ease(S.P(3, 0, 0.6)), Z];
  const cam = { pos: [X + d * Math.sin(a) - 0.02, look[1] + 0.12, Z + d * Math.cos(a)], look, fov: 40, near: 0.02 };
  const P = W3.frame({ cam, sun: [-6, 20, 14], v852: { cns: { men: 0, hi: { cord: t >= S.A(3) ? S.P(3, 0.2, 0.4) : 0, cer: t >= S.A(2) && t < S.A(3) ? S.P(2, 0.5, 0.7) : 0 } } } });
  u += whoTag('কেন্দ্রীয় স্নায়ুতন্ত্র: মডেল', 1, 1);
  const [bx, by] = P(X, YM + 0.05, Z), [cx, cy] = P(X, YM - 0.4, Z - 0.03);
  if (t >= S.A(2) && t < S.A(3)) { const l = ptLab(bx, by, bx - 520, by + 60, 'মস্তিষ্ক (দেহে করোটির ভেতরে)', 'cer', S.P(2, 0.65, 0.78), 44); s += l.s; u += l.u; }
  if (t >= S.A(3)) { const l = ptLab(cx, cy, cx + 360, cy - 40, 'মেরুরজ্জু', 'cord', S.P(3, 0.4, 0.55), 44); s += l.s; u += l.u; }
  return { gl: true, svg: s, ui: u };
});
