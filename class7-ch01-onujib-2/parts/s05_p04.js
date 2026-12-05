/* ৫ঘ: how অ্যামিবা moves and eats: a finger-like bulge pushes out in front and the body flows into it (ক্ষণপদ);
   the body's area stays the same while the lobe grows (R scaled by sqrt(A0 / A)); two ক্ষণপদ close round a food bit, which ends in a food vacuole. */
part('s05_p04', { scene: 5, label: '৫ঘ', last: true, title: "ক্ষণপদ: চলা আর খাওয়া",
  screen: "নেভি পটভূমি। প্রশ্ন-কার্ড। অ্যামিবার সামনের দিকে আঙুলের মতো একটা অংশ বেরোয়, বাকি দেহ সেদিকে গড়িয়ে যায়; দুই ধাপে অ্যামিবা ডানে সরে (দেহের মাপ একই থাকে)। হালকা নীল তীর চলার দিক দেখায়। টার্ম কার্ড ক্ষণপদ / Pseudopodium। তারপর সামনে হলুদ-সবুজ খাবারের কণা: দুটি ক্ষণপদ দুপাশ দিয়ে ঘিরে ধরে, কণাটি দেহের ভেতরে খাদ্য গহ্বরে চলে যায়।" }, [
  { c: "অ্যামিবা চলে কীভাবে? এর তো পা নেই!", d: 6.5 },
  { c: "দেহের একদিক আঙুলের মতো বেরিয়ে আসে। বাকি দেহ সেদিকে গড়িয়ে যায়।" },
  { c: "এই আঙুলের মতো অংশের নাম ক্ষণপদ।" },
  { c: "ক্ষণপদ দিয়ে অ্যামিবা খাবার ঘিরে ধরে, তারপর দেহের ভেতরে নিয়ে নেয়।" }
], function (t, S) {
  let s = defs71() + bg2(), u = '';
  const R0 = 250, base = [[1.9, 0.18, 0.35], [-2.0, 0.18, 0.3], [-1.3, 0.12, 0.3]], A0 = amoArea(base);
  /* walking: two steps during segment 1, then a third, slower one under segment 2 */
  const w = t < S.A(1) ? 0 : cl((t - S.A(1)) / (S.A(3) - S.A(1))) * 3, step = Math.min(2, Math.floor(w)), f = w - step;
  const grow = w >= 3 ? 0 : Math.sin(Math.PI * Math.min(1, f * 1.15)) * 0.7, flow = ease(f);
  let cx = 520 + step * 230 + (w >= 3 ? 230 : flow * 230) - grow * 80, cy = 560;
  let L = [...base, [0.0, grow, 0.42]], food = [];
  /* eating: two lobes at ±0.55 rad reach round the bit, which slides into a food vacuole */
  const fx = 1480, fy = 560;
  if (t >= S.A(3)) { const e = S.P(3, 0.05, 0.8), g = Math.sin(Math.PI * Math.min(1, e * 1.1));
    cx = 520 + 690 + 100 * ease(e); L = [...base, [0.55, 0.85 * g, 0.3], [-0.55, 0.85 * g, 0.3], [0.0, 0.25 * g, 0.5]];
    if (e > 0.55) food = [[0, 0.62 - 0.25 * ease((e - 0.55) / 0.45), 0.12]]; }
  const R = R0 * Math.sqrt(A0 / amoArea(L));
  const fig = amoebaFig(cx, cy, R, { lobes: L, t, cv: 0.5 + 0.5 * Math.sin(t * 1.6), food });
  s += fig.s;
  if (t >= S.A(3) && !food.length) s += foodBit(fx, fy, 30);
  if (t >= S.A(1) && t < S.A(3)) s += `<g opacity="${S.P(1, 0.2, 0.35).toFixed(2)}"><line x1="${F(cx + R * 1.2)}" y1="300" x2="${F(cx + R * 1.2 + 170)}" y2="300" stroke="${k1('amo')}" stroke-width="10" stroke-linecap="round"/><path d="M ${F(cx + R * 1.2 + 200)} 300 l -42 -24 v 48 z" fill="${k1('amo')}"/></g>`;
  if (t < S.A(1)) u += card('অ্যামিবা চলে কীভাবে?', S.P(0, 0.1, 0.25), 1, 140, 900, 60);
  if (t >= S.A(2) && t < S.A(3)) { const p = amoPt(cx, cy, R, L, 0, 0.95, 0, t); const q = labPt(p[0], p[1], p[0] + 60, 230, 'ক্ষণপদ', 'amo', S.P(2, 0.1, 0.25), 52); s += q.s; u += q.u;
    u += termK('ক্ষণপদ', 'Pseudopodium', S.P(2, 0.4, 0.6), 1, 400, 270); }
  if (t >= S.A(3)) u += labK(fx, 330, 'খাবারের কণা', 'y', S.P(3, 0, 0.12) * (1 - S.P(3, 0.75, 0.9)), 46) + labK(960, 900, 'খাদ্য গহ্বরে খাবার', 'y', S.P(3, 0.85, 0.95), 46);
  return { svg: s, ui: u };
});
