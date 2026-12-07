/* ৪খ: Rutherford's experiment (beyond the book, approved): most particles go straight through, some turn a little, very few
   come back. Turns computed: θ = 2 atan(D / 2b) (zones81.js RU_P). Dots of light gather on the screen; red cross on the solid ball */
part('s04_p02', { scene: 4, label: '৪খ', title: "রাদারফোর্ডের পরীক্ষা",
  screen: "একই পরীক্ষাগার। উৎস থেকে হলুদ কণা একে একে সোনার পাতের দিকে; পাত পেরিয়ে প্রায় সব সোজা গিয়ে পর্দার পেছন দিকে আলোর বিন্দু জ্বালায়, কিছু একটু বেঁকে যায়, খুব অল্প কয়েকটি ফিরে উৎসের দিকের পর্দায় পড়ে। ক্যামেরা পাশ থেকে ধীরে উপরে উঠে পুরো গোল পর্দা দেখায়। শেষে লেন্সের নিরেট বলের ছবিতে লাল ক্রস।" }, [
  { c: "রাদারফোর্ড ও তাঁর সহকর্মীরা এমন একটা পরীক্ষা করলেন।" },
  { c: "পাতের চারপাশের পর্দায় যেখানে কণা এসে পড়ে, সেখানে একটা আলোর বিন্দু জ্বলে ওঠে।" },
  { c: "দেখো, প্রায় সব কণা সোজা পাত পেরিয়ে গেল। কিছু একটু বেঁকে গেল। আর খুব অল্প কয়েকটা ফিরে এল!" },
  { c: "তাহলে পরমাণু নিরেট বল নয়।" }
], function (t, S) {
  const t0 = S.A(1) - 1.0, tt = Math.max(0, t - t0), gap = 0.36;
  const n = Math.min(RU_P.length, Math.floor(tt / gap) + 1);
  const rise = ease(S.P(2, 0, 0.6));
  const cam = W3.mix(CV81.ru(-0.95, 1.05, 0.62, 40), CV81.ruTop(1.15, 46), rise);
  const P = W3.frame({ cam, v81: { ru: { n: t >= t0 ? n : 0, t: tt, gap, dark: true } } });
  let s = '', u = '';
  const R = Q8.RU, X = R.X;
  /* tracks of the particles in flight, with a short fading trail */
  for (let i = 0; i < n; i++) { const u0 = tt - i * gap; if (u0 <= 0) continue; const st = ruPos(RU_P[i], u0); const tail = ruPos(RU_P[i], Math.max(0, u0 - 0.35));
    const life = u0 - (R.R - R.SRC) / RU_SPD; if (life > 0.4) continue;
    const pts = []; [tail, ...(tail.out !== st.out ? [{ p: [0, V81.ruY0, R.TZ] }] : []), st].forEach(q => pts.push([X + q.p[0], q.p[1], q.p[2]]));
    s += path3(P, pts, '#FFC83D', 6, '', 1 - cl(life / 0.4)); if (!st.hit) s += dot3(P, pts[pts.length - 1], '#FFC83D', 9, 1); }
  /* labels: straight on, a little turned, came back */
  if (t >= S.A(2)) { const [ax, ay] = P(X + R.R, V81 ? V81.ruY0 : R.TY + 0.12, R.TZ), [bx, by] = P(X + R.R * Math.cos(0.5), R.TY + 0.12, R.TZ + R.R * Math.sin(0.5)), [cx, cy] = P(X - R.R * 0.9, R.TY + 0.12, R.TZ - R.R * 0.4);
    u += labK(ax + 60, ay - 40, 'প্রায় সব: সোজা', 'g', S.P(2, 0.15, 0.25), 44); u += labK(bx + 60, by + 30, 'কিছু: একটু বাঁকা', 'y', S.P(2, 0.45, 0.55), 44); u += labK(cx - 20, cy - 70, 'খুব অল্প: ফিরে এল', 'r', S.P(2, 0.75, 0.85), 44); }
  if (t < S.A(1)) { const [fx, fy] = P(X, R.TY + 0.16, R.TZ); u += labK(fx, fy - 110, 'সোনার পাত', 'y', 1, 44); u += labK(960, 200, 'ধনাত্মক আধানের খুব ছোট কণা', 'y', S.P(0, 0.3, 0.45), 46); }
  /* the solid-ball picture, small, with a red cross */
  if (t >= S.A(3)) { let inner = ''; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) inner += ballSvg(1640 + i * 46 + (j % 2) * 23, 270 + j * 40, 22, '#e3c46a', '#8a6a1c', 1, 'gc' + (i + 3) + (j + 3));
    s += lens(1640, 270, 140, inner, S.P(3, 0, 0.15), 'lru2') + crossBig(1640, 270, S.P(3, 0.25, 0.45)); u += labK(1330, 270, 'নিরেট বল নয়', 'r', S.P(3, 0.35, 0.45), 46); }
  return { gl: true, svg: s, ui: u };
});
