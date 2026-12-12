/* ১ক: the opening puzzle. A load-shedding evening in a village room: a hurricane lamp lights the table and an open book. Your hand
   (3D, push pose, palm down) turns towards the page next to the lamp; its side touches the hot glass chimney and, before any thought,
   it jerks back up and away (0.15 s). Heat shimmer rises from the chimney. Then the question card. */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "হারিকেনের গরম চিমনি",
  screen: "গ্রামের ঘর, লোডশেডিংয়ের সন্ধ্যা, অন্ধকার; টেবিলে হারিকেন জ্বলছে (লাল ট্যাংক, কাচের চিমনি, শিখা), পাশে খোলা বই। চিমনির উপরে তাপের ঢেউ (লাল)। তোমার হাত (3D) পাতা ওল্টাতে বাঁয়ে যায়, চিমনিতে লাগে, লাল ঝলক, হাত ঝট করে সরে আসে। লেবেল 'গরম চিমনি', 'হাত সরে এল'। শেষে প্রশ্ন-কার্ড।" }, [
  { c: "ধরো, লোডশেডিংয়ের সন্ধ্যা। টেবিলে হারিকেন জ্বলছে, তুমি পড়ছ।" },
  { c: "পাতা ওল্টাতে গিয়ে হাতটা গরম চিমনিতে লেগে গেল।" },
  { c: "আর ভাবার আগেই হাতটা ঝট করে সরে এল।" },
  { c: "তুমি ভাবার আগেই হাতটা সরে গেল। হুকুমটা দিল কে?", d: 7 }
], function (t, S) {
  const R = Q8.VR, lx = R.X + Q853.LAMP[0], lz = R.TZ + Q853.LAMP[1];
  /* the hand: rests on the right page, slides left to the page's left edge (towards the lamp), touches at tc, jerks back in 0.15 s */
  const tc = S.A(1) + 2.6, slide = ease(cl((t - S.A(1) - 0.6) / 2.0)), back = ease(cl((t - tc) / 0.15)), hold = t >= tc;
  const x0 = R.X + Q853.BOOK[0] + 0.12, xT = lx + 0.085;
  let hx = x0 + (xT - x0) * slide, hy = R.TY + 0.012, hz = R.TZ + Q853.BOOK[1] + 0.02;
  if (hold) { hx = xT + 0.16 * back; hy = R.TY + 0.03 + 0.14 * back; hz = hz + 0.14 * back; }
  const hands = [{ n: 'pad', at: [hx, hy, hz], y: [-0.25, -0.45, -1], z: [0, 1, -0.4] }];
  const P = W3.frame({ cam: CV853.lamp(ease(S.P(0, 0.2, 0.9)) * 0.6), hands, v81: { vr: { tip: 0, fill: 0 } }, v853: { lamp: { on: 1, dark: 1, t } } });
  let s = '', u = '';
  /* heat rising from the top of the chimney: wavy red lines that drift up */
  const [ax, ay] = P(lx, R.TY + 0.27, lz), [bx, by] = P(lx, R.TY + 0.09, lz), sc = Math.abs(ay - by) / 0.18;
  for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1, y0 = ay - ph * 0.12 * sc, xo = (i - 1) * 0.025 * sc;
    let d = ''; for (let j = 0; j <= 12; j++) { const yy = y0 - j * 0.006 * sc; d += (j ? 'L' : 'M') + F(ax + xo + 0.008 * sc * Math.sin(j * 1.2 + t * 6)) + ' ' + F(yy); }
    s += `<path d="${d}" fill="none" stroke="${NL('heat')}" stroke-width="7" stroke-linecap="round" opacity="${(0.8 * (1 - ph) * S.P(0, 0.4, 0.6)).toFixed(2)}"/>`; }
  if (t >= S.A(1)) { const r = ptLab(bx + 0.05 * sc, (ay + by) / 2, bx - 260, (ay + by) / 2 - 120, 'গরম চিমনি', 'heat', S.P(1, 0.05, 0.2), 44); s += r.s; u += r.u; }
  /* the touch: a red flash where the hand meets the glass */
  if (t >= tc - 0.05 && t < tc + 1.0) { const [px, py] = P(lx + 0.06, R.TY + 0.12, lz + 0.02), k = 1 - cl((t - tc) / 1.0);
    s += `<circle cx="${F(px)}" cy="${F(py)}" r="${F(30 + 70 * (1 - k))}" fill="none" stroke="${NL('heat')}" stroke-width="10" opacity="${k.toFixed(2)}"/>`; }
  if (t >= S.A(2)) { const [px, py] = P(hx, hy + 0.05, hz); u += labK(cl(px + 120, 300, 1650), cl(py - 90, 220, 820), 'হাত সরে এল', 'p', S.P(2, 0.1, 0.25), 46); }
  if (t >= S.A(3)) u += card(`<div style="font-size:60px">তুমি ভাবার আগেই হাতটা সরে গেল।<br>হুকুমটা দিল কে?</div>`, S.P(3, 0, 0.1), 1, 300, 1300, 60);
  return { gl: true, svg: s, ui: u };
});
