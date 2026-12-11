/* ১ক: the opening puzzle, one thread only (2026-12-12: no salt, no water, no helium here). A city bathroom: the toothpaste tube,
   its label সোডিয়াম ফ্লোরাইড (NaF). This is a যৌগ: a sodium and a fluorine atom, two different elements, side by side, then
   held together. The question card: why do the two atoms stay together, and how do they make a compound? */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "টুথপেস্টে সোডিয়াম ফ্লোরাইড",
  screen: "শহরের ফ্ল্যাটের বাথরুম: সাদা টাইলের দেয়াল, ধূসর মেঝে, বেসিন, আয়না, কাচের তাকে মগে ব্রাশ আর একটা টুথপেস্টের টিউব (কোনো ব্র্যান্ড নয়)। ক্যামেরা টিউবের লেখায় নামে: \"উপাদান: সোডিয়াম ফ্লোরাইড (NaF)\"। তারপর নেভি পর্দায় দুটি পরমাণু, সোডিয়াম (Na) আর ফ্লোরিন (F), দুই দিক থেকে এসে পাশাপাশি জোড়া লাগে; ওপরে \"যৌগ: সোডিয়াম + ফ্লোরিন\"। শেষে প্রশ্ন-কার্ড: দুটি পরমাণু একসঙ্গে থাকে কেন? কীভাবে জোড়া লেগে যৌগ গড়ে?" }, [  { c: "ধরো, সকালে দাঁত মাজতে গিয়ে দেখলে, টুথপেস্টের টিউবে লেখা: সোডিয়াম ফ্লোরাইড।" },
  { c: "এটা একটা যৌগ। এতে দুটি ভিন্ন মৌলের পরমাণু জোড়া লেগে আছে, সোডিয়াম আর ফ্লোরিন।" },
  { c: "কিন্তু এই দুটি পরমাণু একসঙ্গে থাকে কেন? আর কীভাবে জোড়া লেগে যৌগ গড়ে?", d: 5.5 }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1) + 0.6) {
    const k = ease(S.P(0, 0.15, 0.7));
    const cam = k < 0.5 ? W3.mix(CV82.baWide(), CV82.baShelf(0.5, 0.2, -0.05), ease(k * 2)) : W3.mix(CV82.baShelf(0.5, 0.2, -0.05), CV82.baTube(0.15, 0.1), ease(k * 2 - 1));
    const P = W3.frame({ cam, v82: { ba: true } });
    const [tx, ty] = P(Q82.BA.X - 0.08, Q82.BA.SH + 0.03, V82.shelfZ);
    u += labK(tx, ty - 150, 'টুথপেস্টের টিউব', 'y', S.P(0, 0.08, 0.2) * (1 - S.P(0, 0.62, 0.7)), 44);
    if (k > 0.95) u += labK(960, 880, 'সোডিয়াম ফ্লোরাইড (NaF)', 'y', S.P(0, 0.8, 0.9), 50);
    const fade = t >= S.A(1) ? S.P(1, 0, 0.12) : 0;
    if (fade > 0) s += `<rect width="1920" height="1080" fill="${NAVY}" opacity="${fade.toFixed(2)}"/>`;
    return { gl: true, svg: s, ui: u };
  }
  s = bg2() + defs71();
  const ph = t * 0.6, q = t >= S.A(2);
  /* Na from the left, F from the right; they come together (gap 0) while the sentence names them */
  const m = ease(S.P(1, 0.15, 0.6)), sc = q ? 0.8 : 1, ay = q ? 640 : 560;
  const ax = 960 - (240 + 340 * (1 - m)) * sc, bx = 960 + (200 + 340 * (1 - m)) * sc;
  s += batom(ax, ay, { s: 'Na', sh: [2, 8, 1], R: [90 * sc, 145 * sc, 200 * sc], r0: 46 * sc, re: 16 * sc, ph }, S.P(1, 0, 0.12));
  s += batom(bx, ay, { s: 'F', sh: [2, 7], R: [90 * sc, 145 * sc], r0: 46 * sc, re: 16 * sc, ph: -ph }, S.P(1, 0, 0.12));
  u += labK(ax, ay + 250 * sc, 'সোডিয়াম (Na)', 'w', S.P(1, 0.1, 0.2), 46) + labK(bx, ay + 250 * sc, 'ফ্লোরিন (F)', 'w', S.P(1, 0.1, 0.2), 46);
  if (!q) u += labK(960, 230, 'যৌগ: সোডিয়াম + ফ্লোরিন = সোডিয়াম ফ্লোরাইড', 'y', S.P(1, 0.65, 0.75), 48);
  if (q) u += card(`<div style="font-size:58px;line-height:1.5">দুটি পরমাণু একসঙ্গে থাকে <span style="color:#b8860b">কেন</span>?<br>কীভাবে জোড়া লেগে <span style="color:#b8860b">যৌগ</span> গড়ে?</div>`, S.P(2, 0, 0.12), 1, 150, 1200, 58);
  return { svg: s, ui: u };
});
