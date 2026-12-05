/* ৫ঙ: চিত্র ১.৪ কমা (red) and চিত্র ১.৫ স্পাইরিলাম (pink); then all four side by side */
part('s05_p05', { scene: 5, label: '৫ঙ', last: true, title: "চিত্র ১.৪ কমা, চিত্র ১.৫ স্পাইরিলাম",
  screen: "বাঁয়ে লাল কমা: বাঁকা দণ্ড, একটা লেজ নেড়ে সাঁতার; নিচে \"কলেরা\"। ডানে গোলাপি স্পাইরিলাম: প্যাঁচানো, ঘুরতে ঘুরতে চলে। শেষে চারটি গোল দৃশ্য পাশাপাশি: কক্কাস, ব্যাসিলাস, কমা, স্পাইরিলাম, যার যার রঙে। নীরব ট্যাগ চিত্র ১.৪, ১.৫।" }, [
  { c: "তৃতীয়, কমা। বাঁকা দণ্ডের মতো, ঠিক যেন একটা কমা চিহ্ন।" },
  { c: "মানুষের কলেরা রোগের ব্যাকটেরিয়া এ রকম।" },
  { c: "চতুর্থ, স্পাইরিলাম। এদের আকার প্যাঁচানো।" },
  { c: "চারটি আকার পাশাপাশি দেখো: গোল, দণ্ড, কমা আর প্যাঁচ।" }
], function (t, S) {
  let s = defs71() + bg2(), u = '';
  const cy = 540, R = 280;
  if (t < S.A(3)) {
    const cx = 520; let a = '';
    [[-0.3, -0.45, 0.3], [0.4, -0.25, -0.5], [0.25, 0.4, 0.4], [-0.4, 0.25, -0.3]].forEach(([p, q, ang], i) => { const sw = 12 * Math.sin(t * 0.8 + i); a += comma(cx + p * R + sw, cy + q * R, 110, ang, t + i, 1); });
    s += micView(cx, cy, R, a, S.P(0, 0, 0.15), 'mk');
    u += figTag('চিত্র ১.৪: কমা', S.P(0, 0, 0.15)).replace('left:0;width:1920px', `left:${cx - 400}px;width:800px`);
    u += labK(cx, cy + R + 50, 'কলেরা', 'r', S.P(1, 0.2, 0.35), 48);
    const bx = 1400; let b = '';
    [[-0.3, -0.35, 0.3], [0.2, 0.05, -0.2], [-0.2, 0.45, 0.1]].forEach(([p, q, ang], i) => b += spirillum(bx + p * R, cy + q * R, 300, 22, ang, t + i * 2, 1));
    s += micView(bx, cy, R, b, S.P(2, 0, 0.2), 'ms');
    u += figTag('চিত্র ১.৫: স্পাইরিলাম', S.P(2, 0, 0.2)).replace('left:0;width:1920px', `left:${bx - 400}px;width:800px`);
    return { svg: s, ui: u };
  }
  const N = ['কক্কাস', 'ব্যাসিলাস', 'কমা', 'স্পাইরিলাম'], K = ['g', 'b', 'r', 'p'], W = ['গোল', 'দণ্ড', 'কমা', 'প্যাঁচ'];
  N.forEach((n, i) => { const x = 280 + i * 453, p = S.P(3, i * 0.1, i * 0.1 + 0.15);
    const inner = i === 0 ? cocChain(x - 70, 470, 4, 24, 0.3, 1) + cocCluster(x + 30, 560, 22, 1) : i === 1 ? bacillus(x - 30, 480, 120, 40, 0.4) + bacillus(x + 40, 580, 120, 40, -0.3) : i === 2 ? comma(x, 500, 120, 0.3, t) + comma(x + 20, 590, 100, -0.4, t + 1) : spirillum(x, 520, 280, 20, -0.2, t);
    s += micView(x, 520, 190, inner, p, 'q' + i); u += labK(x, 770, n, K[i], p, 46); u += `<div class="abs" style="left:${x - 150}px;width:300px;top:830px;text-align:center;opacity:${p.toFixed(2)};font-weight:700;font-size:48px;color:${K2C[K[i]].t}">${W[i]}</div>`; });
  return { svg: s, ui: u };
});
