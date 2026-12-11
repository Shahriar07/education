/* ৬গ case 3: sodium's outer electron goes to fluorine on a computed arc; Na⁺ and F⁻ pull each other (acceleration ∝ 1/r², integrated
   step by step, so they speed up as they come close) and stop when they touch; the book's three lines, the third under a rule:
   Na + F → Na⁺F⁻ বা NaF; "a compound forms this way"; the class 7 water molecule and salt beside. */
const _A63 = (() => { /* r(t) for two ions released at rest 900 px apart, touching at 300 px (outer orbits 172 + 124 px, with a small gap): r'' = −K / r², K so that it takes 2.2 s */
  const r0 = 900, rt = 300; let K = 1, out = null;
  for (let it = 0; it < 40; it++) { let r = r0, v = 0, T = 0; const dt = 0.002; while (r > rt) { v -= K / (r * r) * dt; r += v * dt; T += dt; } K *= (T / 2.2) ** 2; }
  { let r = r0, v = 0; const dt = 0.002, a = [r]; for (let T = 0; r > rt; T += dt) { v -= K / (r * r) * dt; r += v * dt; a.push(Math.max(rt, r)); } out = a; }
  return T => out[Math.min(out.length - 1, Math.max(0, Math.round(T / 0.002)))];
})();
part('s06_p03', { scene: 6, label: '৬গ', title: "কেস ৩: যৌগ তৈরি",
  screen: "কেস ৩ শিরোনাম। বাঁয়ে সোডিয়াম (২, ৮, ১), ডানে ফ্লোরিন (২, ৭)। সোডিয়ামের বাইরের ইলেকট্রনটা বাঁকা পথে উড়ে ফ্লোরিনের খালি জায়গায় বসে; Na⁺ (গোলাপি +) আর F⁻ (নীল −)। দুটো পরস্পরের দিকে এগোয়, কাছে এলে দ্রুত, ছুঁয়ে থামে; মাঝে লেবেল \"বৈদ্যুতিক আকর্ষণ\"। নিচে বইয়ের মতো তিন লাইন, তৃতীয়টা রেখার নিচে: Na + F → Na⁺F⁻ বা NaF। পাশে ছোট পানির অণু আর লবণ: সপ্তম শ্রেণিতে জেনেছ পরমাণু মিলে যৌগ হয়; আজ জানলে কেন আর কীভাবে।" }, [  { c: "কেস তিন। সোডিয়ামের বাইরের ইলেকট্রনটা চলে গেল ফ্লোরিনে।" },
  { c: "সোডিয়াম আয়ন ধনাত্মক, ফ্লোরাইড আয়ন ঋণাত্মক। বিপরীত আধান একে অন্যকে টানে।" },
  { c: "এভাবে তারা জোড়া লাগে, তৈরি হয় সোডিয়াম ফ্লোরাইড।" },
  { c: "এভাবে ভিন্ন মৌলের পরমাণু থেকে যৌগ তৈরি হয়। সপ্তম শ্রেণিতে এটুকু জেনেছিলে, আজ জানলে কেন আর কীভাবে।" }
], function (t, S) {
  let s = bg2() + defs71(), u = '';
  u += caseHd(960, 110, '৩', 'সোডিয়াম দেয়, ফ্লোরিন নেয়', 1, 48);
  const ph = t * 0.35, fly = t < S.A(0) ? 0 : ease(S.P(0, 0.4, 0.9)), moved = fly >= 1;
  /* from sentence 3 the joined pair moves up and gets smaller, so the book's three lines fit under it */
  const k2 = t < S.A(2) ? 0 : ease(S.P(2, 0, 0.25)), sc = 0.75 - 0.33 * k2, cx = 960, y = 440 - 150 * k2;
  const T = t < S.A(1) ? 0 : Math.max(0, t - S.A(1) - 1.0), r = _A63(T) * sc / 0.75;
  const ax = cx - r / 2, bx = cx + r / 2;
  const NaA = { s: 'Na', sh: moved ? [2, 8] : [2, 8, 1], R: [100 * sc, 165 * sc, 230 * sc], r0: 46 * sc, re: 15 * sc, ph, n: moved ? 10 : 10 + (fly > 0 ? 0 : 1), q: moved ? '+' : '', qo: S.P(0, 0.9, 1) };
  const FA = { s: 'F', sh: moved ? [2, 8] : [2, 7], R: [100 * sc, 165 * sc], r0: 46 * sc, re: 15 * sc, ph: -ph, q: moved ? '−' : '', qo: S.P(0, 0.9, 1) };
  s += batom(ax, y, NaA, 1) + batom(bx, y, FA, 1);
  if (fly > 0 && !moved) { const a = -Math.PI / 2 + ph * 0.75, p0 = [ax + 230 * sc * Math.cos(a), y + 230 * sc * Math.sin(a)];
    const a2 = -Math.PI / 2 + 7 * 2 * Math.PI / 8 - ph * 0.75, p1 = [bx + 165 * sc * Math.cos(a2), y + 165 * sc * Math.sin(a2)];
    const p = arcPt(p0, p1, fly, 160); s += el2(p[0], p[1], 20, 1, 1); }
  if (t >= S.A(1) && t < S.A(2) && r > 310) { const x1 = ax + 200, x2 = bx - 150, m = (x1 + x2) / 2;
    s += `<g opacity="${S.P(1, 0.1, 0.25).toFixed(2)}"><line x1="${F(x1)}" y1="${y}" x2="${F(m - 20)}" y2="${y}" stroke="${Y}" stroke-width="8"/><polygon points="${F(m - 2)},${y} ${F(m - 24)},${y - 14} ${F(m - 24)},${y + 14}" fill="${Y}"/>` +
      `<line x1="${F(x2)}" y1="${y}" x2="${F(m + 20)}" y2="${y}" stroke="${Y}" stroke-width="8"/><polygon points="${F(m + 2)},${y} ${F(m + 24)},${y - 14} ${F(m + 24)},${y + 14}" fill="${Y}"/></g>`; }
  if (t >= S.A(1) && t < S.A(2)) u += labK(cx, y + 300, 'বৈদ্যুতিক আকর্ষণ', 'y', S.P(1, 0.2, 0.35), 44);
  if (t < S.A(1)) u += labK(ax, y + 230, 'সোডিয়াম', 'w', 1, 42) + labK(bx, y + 230, 'ফ্লোরিন', 'w', 1, 42);
  else if (t < S.A(2)) u += labK(ax, y + 230, ionS('Na', '+'), 'p', 1, 46) + labK(bx, y + 230, ionS('F', '−'), 'b', 1, 46);
  /* the book's three lines: the first two as in cases 1 and 2, a rule, then the third */
  if (t >= S.A(2)) { const p = i => S.P(2, 0.15 + i * 0.1, 0.25 + i * 0.1), d = t >= S.A(3) ? 0.45 : 1;
    u += eqK(400, [[sym('Na'), '#fff', p(0), d], ['→', null, p(0), d], [ionS('Na', '+'), C82.cat, p(0), d], ['+', null, p(0), d], [ionS('e', '−'), C82.e, p(0), d]], 1, 50);
    u += eqK(490, [[sym('F'), '#fff', p(1), d], ['+', null, p(1), d], [ionS('e', '−'), C82.e, p(1), d], ['→', null, p(1), d], [ionS('F', '−'), C82.an, p(1), d]], 1, 50);
    s += `<line x1="560" y1="590" x2="1360" y2="590" stroke="#cfd8ee" stroke-width="5" opacity="${(p(2) * 0.8).toFixed(2)}"/>`;
    u += eqK(610, [[sym('Na'), '#fff', p(3)], ['+', null, p(3)], [sym('F'), '#fff', p(3)], ['→', null, p(4)], [ionS('Na', '+') + ionS('F', '−'), Y, p(5)], ['বা', null, p(6)], [sym('NaF'), Y, p(6)]], 1, 58); }
  if (t >= S.A(3)) { u += labK(960, 830, 'দুই বা ততোধিক ভিন্ন মৌলের পরমাণু থেকে যৌগ', 'y', S.P(3, 0.05, 0.18), 46);
    s += water7(200, 520, 0.9, S.P(3, 0.55, 0.7)) + salt7(1720, 520, 0, S.P(3, 0.55, 0.7), 40);
    u += labK(200, 400, 'সপ্তম শ্রেণি', 'b', S.P(3, 0.55, 0.7), 40) + labK(1720, 400, 'সপ্তম শ্রেণি', 'b', S.P(3, 0.55, 0.7), 40); }
  u += scaleNoteK(1440, 30, 1);
  return { svg: s, ui: u };
});
