/* ১ক: the opening puzzle. A city bathroom: the toothpaste tube on the shelf, its label (সোডিয়াম ফ্লোরাইড, NaF); a sodium and a
   fluorine atom come up beside it; one line on যৌগ with the water molecule; the question card. */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "টুথপেস্টে সোডিয়াম ফ্লোরাইড",
  screen: "শহরের ফ্ল্যাটের বাথরুম: সাদা টাইলের দেয়াল, ধূসর মেঝে, বেসিন, আয়না, কাচের তাকে মগে ব্রাশ আর একটা টুথপেস্টের টিউব (কোনো ব্র্যান্ড নয়)। ক্যামেরা টিউবের লেখায় নামে: \"উপাদান: সোডিয়াম ফ্লোরাইড (NaF)\"। তারপর নেভি পর্দায় দুটি পরমাণু, Na আর F; পাশে লবণ (NaCl) মনে করানো। এক লাইনে যৌগ: পানির অণু, একটা অক্সিজেন আর দুটো হাইড্রোজেন। শেষে প্রশ্ন-কার্ড।" }, [  { c: "ধরো, সকালে দাঁত মাজতে গিয়ে দেখলে, টুথপেস্টের টিউবে লেখা: সোডিয়াম ফ্লোরাইড।" },
  { c: "সোডিয়াম ক্লোরাইড মানে লবণ, সপ্তম শ্রেণিতে পড়েছ। এটা সোডিয়ামের সঙ্গে ফ্লোরিন।" },
  { c: "ভিন্ন মৌলের পরমাণু জোড়া লেগেই যৌগ হয়, যেমন পানি।" },
  { c: "তাহলে পরমাণুরা জোড়া লাগে কেন, আর কীভাবে? হিলিয়াম কেন লাগে না?", d: 5.5 }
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
  const ph = t * 0.6, two = t < S.A(2);
  /* Na and F, side by side */
  const ax = two ? 620 : 470, bx = two ? 1300 : 1450, ay = two ? 560 : 520, sc = two ? 1 : 0.72;
  s += batom(ax, ay, { s: 'Na', sh: [2, 8, 1], R: [90 * sc, 145 * sc, 200 * sc], r0: 46 * sc, re: 16 * sc, ph }, S.P(1, 0.1, 0.25) * (t >= S.A(3) ? 0.25 : 1));
  s += batom(bx, ay, { s: 'F', sh: [2, 7], R: [90 * sc, 145 * sc], r0: 46 * sc, re: 16 * sc, ph: -ph }, S.P(1, 0.2, 0.35) * (t >= S.A(3) ? 0.25 : 1));
  u += labK(ax, ay + 250 * sc, 'সোডিয়াম', 'w', S.P(1, 0.15, 0.3), 46) + labK(bx, ay + 250 * sc, 'ফ্লোরিন', 'w', S.P(1, 0.25, 0.4), 46);
  if (two) { u += labK(960, 190, 'সোডিয়াম ক্লোরাইড = লবণ', 'b', S.P(1, 0.05, 0.15), 46) + labK(960, 290, 'সোডিয়াম ফ্লোরাইড = সোডিয়াম + ফ্লোরিন', 'y', S.P(1, 0.5, 0.6), 46); }
  if (t >= S.A(2) && t < S.A(3)) { s += water7(960, 470, 1.3, S.P(2, 0.3, 0.45));
    u += labK(960, 250, 'যৌগ: ভিন্ন মৌলের পরমাণু জোড়া লেগে', 'y', S.P(2, 0, 0.12), 48) + labK(960, 680, 'পানির অণু', 'b', S.P(2, 0.45, 0.55), 46); }
  if (t >= S.A(3)) {
    u += card(`<div style="font-size:56px;line-height:1.45">পরমাণুরা জোড়া লাগে <span style="color:#b8860b">কেন</span>?<br>সোডিয়াম আর ফ্লোরিন জোড়া লাগে <span style="color:#b8860b">কীভাবে</span>?<br>হিলিয়াম কেন জোড়া লাগে না?</div>`, S.P(3, 0, 0.12), 1, 330, 1300, 56); }
  return { svg: s, ui: u };
});
