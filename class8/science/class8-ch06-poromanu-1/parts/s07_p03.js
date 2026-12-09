/* ৭গ: চিত্র ৬.৪: gamma rays on strawberries; a part made large in a round frame, bacteria dying; then a fossil bone whose age is
   found from the ratio of stable to unstable isotopes */
part('s07_p03', { scene: 7, label: '৭গ', title: "চিত্র ৬.৪: খাবার সংরক্ষণ, আর ফসিলের বয়স",
  screen: "টেবিলে স্বচ্ছ বাক্সে স্ট্রবেরি; বাঁ দিক থেকে তিনটি হলুদ ঢেউ খেলানো তীর \"গামা রশ্মি\"। ডানে স্ট্রবেরির একটি অংশ বড় করে গোল ফ্রেমে, তাতে ব্যাকটেরিয়ার রঙিন ছবি ধূসর হয়ে যায়: \"ব্যাকটেরিয়া মারা যাচ্ছে\"। তারপর জাদুঘরে কাচের বাক্সে উরুর হাড়ের ফসিল, ক্যামেরা বাঁ থেকে ডানে প্যান; লেবেল \"আইসোটোপ মেপে বয়স\"।" }, [
  { c: "খাবার সংরক্ষণেও কাজে লাগে। গামা রশ্মি ফেললে ফলের ব্যাকটেরিয়া মারা যায়, ফল অনেক দিন ভালো থাকে।" },
  { c: "আর মাটির নিচে পাওয়া এই পুরোনো হাড়ের ফসিল কত বছরের, তা জানা যায় এতে থাকা স্থায়ী আর অস্থায়ী আইসোটোপের অনুপাত মেপে।" }
], function (t, S) {
  let s = defs71(), u = '';
  if (t < S.A(1)) {
    const P = W3.frame({ cam: W3.mix(CV81.sb(0.55, 0.26), CV81.sb(0.4, 0.18), ease(S.P(0, 0, 0.6))), v81: { sb: true } });
    const [bx, by] = P(Q8.SB.X - 0.05, Q8.SB.TY + 0.04, Q8.SB.TZ);
    for (let i = 0; i < 3; i++) s += rayWave(60, by - 160 + i * 110, bx - 120, by - 80 + i * 50, S.P(0, 0.05, 0.3), t + i, 1, 18, 50, 9);
    u += labK(300, by - 250, 'গামা রশ্মি', 'y', S.P(0, 0.1, 0.2), 48);
    const die = S.P(0, 0.45, 0.85), g = die > 0.5 ? 'w' : 't', [ex, ey] = P(Q8.SB.X + 0.03, Q8.SB.TY + 0.05, Q8.SB.TZ + 0.03);
    const inner = `<rect x="1150" y="200" width="620" height="620" fill="#e9a0a0"/>` + [[1380, 420], [1520, 560], [1340, 620], [1580, 380]].map(([x, y], i) => i % 2 ? bacillus(x, y, 120, 40, 0.4 + i, 1, g) : coccus(x, y, 28, 1, g) + coccus(x + 50, y + 10, 28, 1, g)).join('') + `<rect x="1150" y="200" width="620" height="620" fill="#777" opacity="${(0.45 * die).toFixed(2)}"/>`;
    s += `<line x1="${F(ex)}" y1="${F(ey)}" x2="1260" y2="520" stroke="#55607a" stroke-width="6" stroke-dasharray="4 12" opacity="${S.P(0, 0.3, 0.4).toFixed(2)}"/>`;
    s += lens(1460, 510, 290, inner, S.P(0, 0.3, 0.42), 'sbl'); u += labK(1460, 880, 'ব্যাকটেরিয়া মারা যাচ্ছে', 'r', S.P(0, 0.55, 0.65), 46);
    u += `<div class="abs" style="left:60px;top:150px"><span class="fig">চিত্র ৬.৪</span></div>`;
    return { gl: true, svg: s, ui: u };
  }
  const P = W3.frame({ cam: W3.mix(CV81.mu(-0.6, 1.7), CV81.mu(0.1, 1.45), ease(S.P(1, 0, 0.7))), v81: { mu: true } });
  const [fx, fy] = P(Q8.MU.X, 1.1, -0.8);
  u += labK(fx, fy - 160, 'ফসিল: পুরোনো হাড়', 'w', S.P(1, 0.1, 0.2), 48); u += labK(1380, 330, 'আইসোটোপ মেপে বয়স জানা যায়', 'y', S.P(1, 0.6, 0.7), 48);
  return { gl: true, svg: s, ui: u };
});
