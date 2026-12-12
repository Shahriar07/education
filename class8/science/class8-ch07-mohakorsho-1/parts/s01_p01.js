/* ১ক: the opening question. A taped tennis ball thrown straight up in the village yard rises, stops, comes back (v₀ = 10 m/s,
   computed in TOSS87: 5.1 m higher, 2.17 s to the ground from 1.45 m). Shown slowed down, then again from the side with its path. */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "বলটা নামল কেন?",
  screen: "গ্রামের উঠান, টিনের ঘর, কলসি। তোমার সামনে টেপ মোড়ানো টেনিস বল সোজা উপরে ওঠে (ধীরগতিতে), থামে, আবার নামে। তারপর ক্যামেরা পাশে সরে: বলের পথ হলুদ বিন্দুরেখা, উচ্চতা ৫.১ মি। শেষে প্রশ্ন-কার্ড: কে বলটাকে নিচে টেনে নামাল?" }, [
  { c: "ধরো, বিকেলে উঠানে তুমি একটা টেপ মোড়ানো টেনিস বল সোজা উপরে ছুড়লে।" },
  { c: "বলটা উঠতে উঠতে ধীর হয়ে যায়, একসময় একদম থামে।" },
  { c: "তারপর আবার নিচে নেমে আসে, প্রথমে ধীরে, তারপর জোরে।" },
  { c: "পাশ থেকে আবার দেখো। বল সোজা উপরে উঠেছে, সোজা নিচে নেমেছে।" },
  { c: "কেউ তো বলটা ছুঁয়ে দেয়নি। তাহলে কে বলটাকে নিচে টেনে নামাল?", d: 7 }
], function (t, S) {
  const X = TOSS87.x, Z = TOSS87.z, up = Math.sqrt(1.45 * 0 + 0) , top = TOSS87.v0 / 9.8, T = TOSS87.T;
  void up;
  /* slowed down: the rise is spread over sentence 2, the fall over sentence 3; the same physics, only the clock is slower */
  let tp = -1;
  if (t >= S.A(1) && t < S.A(3)) tp = t < S.A(2) ? top * S.P(1, 0.05, 0.92) : top + (T - top) * S.P(2, 0.05, 0.9);
  if (t >= S.A(3)) tp = (T) * S.P(3, 0.1, 0.85);
  /* your eyes: 2.4 m from the ball, level, the frame following the ball up and down (a vertical pan) */
  const by = tp < 0 ? TOSS87.y0 : TOSS87.y(Math.min(tp, T)) + 0.034;
  const ly = t < S.A(1) ? 1.75 : Math.max(1.75, by);
  const cf = { pos: [X + 0.35, 1.45, Z + 2.4], look: [X, ly, Z], fov: 46, level: true, near: 0.05 };
  const cs = { pos: [X + 7.5, 3.6, Z + 1.5], look: [X - 1.0, 3.5, Z - 0.3], fov: 58, level: true, near: 0.05 };
  const cam = t < S.A(3) ? cf : W3.mix(cf, cs, ease(S.P(3, 0, 0.3)));
  const P = W3.frame({ cam, v87: { toss: tp } });
  let s = '', u = '';
  if (t < S.A(3)) { const [qx, qy] = P(X, by, Z); s += `<circle cx="${F(qx)}" cy="${F(qy)}" r="44" fill="none" stroke="${Y}" stroke-width="6" opacity=".9"/>`;
    u += readout(1380, 330, 'মাটি থেকে উচ্চতা', `${BNF(by - 0.034, 1)} মি`, 1); }
  if (t >= S.A(1) && t < S.A(3)) u += labK(1560, 230, 'ধীরগতিতে', 'w', 1, 42);
  if (t >= S.A(3)) { const k = S.P(3, 0.3, 0.45), pts = []; for (let i = 0; i <= 24; i++) pts.push([X, TOSS87.y0 + (TOSS87.v0 * TOSS87.v0 / 19.6 + 0.034) * i / 24, Z]);
    s += path3(P, pts, Y, 7, '3 14', k);
    const [ax, ay] = P(X, TOSS87.y0, Z), [bx, by] = P(X, TOSS87.y0 + TOSS87.v0 * TOSS87.v0 / 19.6, Z);
    s += arrow2(ax + 110, ay, bx + 110, by, k, '#7FD1FF') + arrow2(bx + 110, by, ax + 110, ay, k, '#7FD1FF');
    u += labK(ax + 230, (ay + by) / 2, `${BN('৫.১')} মি`, 'b', k, 46); }
  if (t >= S.A(4)) u += card(`<div style="font-size:60px">কে বলটাকে নিচে টেনে নামাল?</div>`, S.P(4, 0.35, 0.5), 1, 190, 1200, 60);
  return { gl: true, svg: s, ui: u };
});
