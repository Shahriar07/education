/* ৭ক: the toothpaste again; the opening puzzle asked again in full and answered (rule 02); tags আয়ন and পূর্ণ কক্ষপথ; the camera zooms
   out from the tube's label to the whole basin. */
part('s07_p01', { scene: 7, label: '৭ক', first: true, title: "টুথপেস্টের উত্তর",
  screen: "আবার বাথরুমের তাক: টিউবের লেখা \"সোডিয়াম ফ্লোরাইড (NaF)\" থেকে ক্যামেরা ধীরে পিছিয়ে পুরো বেসিন। ওপরে প্রশ্ন-কার্ড: সোডিয়াম আর ফ্লোরিন জোড়া লাগে কীভাবে? তারপর টিউবের পাশে ট্যাগ: Na⁺ (গোলাপি) আর F⁻ (নীল), \"আয়ন\"; শেষে হিলিয়ামের ছোট ছবি আর ট্যাগ \"পূর্ণ কক্ষপথ\"।" }, [  { c: "এবার সেই টুথপেস্টে ফিরি। সোডিয়াম আর ফ্লোরিন জোড়া লাগে কীভাবে?", d: 5 },
  { c: "সোডিয়াম একটি ইলেকট্রন দেয়, ফ্লোরিন নেয়। দুজনেরই শেষ কক্ষপথ পূর্ণ হয়।" },
  { c: "দুই আয়ন পরস্পরকে টেনে জোড়া লাগে। এটাই সোডিয়াম ফ্লোরাইড।" },
  { c: "আর হিলিয়াম জোড়া লাগে না, কারণ তার শেষ কক্ষপথ আগেই পূর্ণ।" }
], function (t, S) {
  const k = ease(S.P(0, 0.3, 1) * 0.4 + (t >= S.A(1) ? 0.6 * S.P(1, 0, 1) : 0) + (t >= S.A(2) ? 0.0 : 0));
  const cam = W3.mix(CV82.baTube(0.15, 0.1), CV82.baShelf(0.7, 0.22, 0.2), k);
  const P = W3.frame({ cam, v82: { ba: true } });
  let s = defs71(), u = '';
  if (t < S.A(1) + 0.5) u += card(`<div style="font-size:52px">সোডিয়াম আর ফ্লোরিনের পরমাণু<br>জোড়া লাগে কীভাবে?</div>`, S.P(0, 0, 0.12), 1 - (t >= S.A(1) ? S.P(1, 0, 0.1) : 0), 120, 1100, 52);
  const [tx, ty] = P(Q82.BA.X - 0.08, Q82.BA.SH + 0.03, V82.shelfZ);
  if (t >= S.A(1)) { s += `<rect x="1160" y="150" width="700" height="430" rx="36" fill="${NAVY}" opacity="${(0.92 * S.P(1, 0, 0.12)).toFixed(2)}" stroke="#33488c" stroke-width="3"/>`;
    const fly = ease(S.P(1, 0.1, 0.6)), sc = 0.55, ax = 1340, bx = 1680, y = 365;
    s += batom(ax, y, { s: 'Na', sh: fly >= 1 ? [2, 8] : [2, 8, 1], R: [100 * sc, 165 * sc, 230 * sc], r0: 46 * sc, re: 14 * sc, ph: t * 0.4, n: fly > 0 ? 10 : 11, q: fly >= 1 ? '+' : '' }, S.P(1, 0, 0.12));
    s += batom(bx, y, { s: 'F', sh: fly >= 1 ? [2, 8] : [2, 7], R: [100 * sc, 165 * sc], r0: 46 * sc, re: 14 * sc, ph: -t * 0.4, q: fly >= 1 ? '−' : '' }, S.P(1, 0, 0.12));
    if (fly > 0 && fly < 1) { const p = arcPt([ax + 127, y], [bx - 91, y], fly, 90); s += el2(p[0], p[1], 16, 1, 1); } }
  if (t >= S.A(1)) u += labK(tx, ty - 90, 'সোডিয়াম ফ্লোরাইড', 'y', S.P(1, 0.5, 0.65), 44);
  if (t >= S.A(2)) { u += labK(1510, 540, ionS('Na', '+') + ' আর ' + ionS('F', '−') + ': আয়ন', 'y', S.P(2, 0.2, 0.35), 46); }
  if (t >= S.A(3)) { s += `<rect x="1340" y="610" width="520" height="330" rx="36" fill="${NAVY}" opacity="${(0.92 * S.P(3, 0, 0.12)).toFixed(2)}" stroke="#33488c" stroke-width="3"/>`;
    s += batom(1600, 750, { s: 'He', sh: [2], R: [95], r0: 44, re: 18, ph: t * 0.5, hi: 0 }, S.P(3, 0.05, 0.2)); u += labK(1600, 890, 'পূর্ণ কক্ষপথ', 'g', S.P(3, 0.4, 0.55), 44); }
  return { gl: true, svg: s, ui: u };
});
