/* ২ক: চিত্র ৫.৫ by its parts (rule 04): the brain, the spinal cord in the backbone, the nerves out of it, on the glowing
   model of video 2. The question first, then the camera goes down the model from the brain to the lower backbone. */
part('s02_p01', { scene: 2, label: '২ক', first: true, title: "মস্তিষ্ক থেকে আঙুল: কোন পথে?",
  screen: "প্রশ্ন-কার্ড: মস্তিষ্ক থেকে হাত-পায়ের আঙুল পর্যন্ত খবর যায় কোন পথে? থামা। তারপর অন্ধকার স্টুডিওতে জ্বলজ্বলে স্নায়ুতন্ত্রের মডেল; ক্যামেরা মস্তিষ্ক থেকে নিচে মেরুদণ্ড বরাবর নামে। লেবেল একে একে: মস্তিষ্ক, মেরুরজ্জু (মেরুদণ্ডের ভেতরে, হলুদ জ্বলে), স্নায়ু (জোড়ায় জোড়ায়, জ্বলে)। ট্যাগ চিত্র ৫.৫।" }, [
  { c: "মস্তিষ্ক থেকে হাত-পায়ের আঙুল পর্যন্ত খবর যায় কোন পথে?", d: 5 },
  { c: "এই মডেলটা দেখো। উপরে মস্তিষ্ক, দেহে যা থাকে করোটির ভেতরে।" },
  { c: "মস্তিষ্কের নিচ থেকে মেরুদণ্ডের ভেতর দিয়ে নেমে গেছে মেরুরজ্জু।" },
  { c: "মেরুরজ্জু থেকে জোড়ায় জোড়ায় স্নায়ু বেরিয়ে হাত-পায়ে গেছে।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1)) { s += bg2(); u += card(`<div style="font-size:60px">মস্তিষ্ক থেকে হাত-পায়ের আঙুল পর্যন্ত<br>খবর যায় কোন পথে?</div>`, S.P(0, 0, 0.1), 1, 360, 1400, 60); return { svg: s, ui: u }; }
  const X = Q852.CNS.X, Z = Q852.CNS.Z, YM = CNSY852;
  const down = t < S.A(2) ? 0 : t < S.A(3) ? 0.22 * ease(S.P(2, 0.2, 0.9)) : 0.22 + 0.13 * ease(S.P(3, 0, 0.7));
  const a = -0.45 + 0.45 * ease(S.P(1, 0, 0.8));
  const look = [X, YM - 0.08 - down, Z], d = 0.85;
  const cam = { pos: [X + d * Math.sin(a) - 0.02, look[1] + 0.1, Z + d * Math.cos(a)], look, fov: 40, near: 0.02 };
  const P = W3.frame({ cam, sun: [-6, 20, 14], v852: { cns: { men: 0, hi: { cord: t >= S.A(2) ? S.P(2, 0.2, 0.4) : 0, nerve: t >= S.A(3) ? S.P(3, 0.1, 0.3) : 0 } } } });
  u += figTag('চিত্র ৫.৫', S.P(1, 0, 0.1));
  const [bx, by] = P(X, YM + 0.05, Z), [cx, cy] = P(X, YM - 0.3, Z - 0.03), [nx, ny] = P(X, YM - 0.4, Z + 0.07);
  if (t >= S.A(1)) { const l = ptLab(bx, by, bx - 430, by + 40, 'মস্তিষ্ক', 'cer', S.P(1, 0.4, 0.55), 44); s += l.s; u += l.u; }
  if (t >= S.A(2)) { const l = ptLab(cx, cy, cx + 380, cy - 60, 'মেরুরজ্জু', 'cord', S.P(2, 0.45, 0.6), 46); s += l.s; u += l.u; }
  if (t >= S.A(3)) { const l = ptLab(nx, ny, nx - 380, ny + 90, 'স্নায়ু: হাত-পায়ে', 'y', S.P(3, 0.35, 0.5), 44); s += l.s; u += l.u; }
  return { gl: true, svg: s, ui: u };
});
