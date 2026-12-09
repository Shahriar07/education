/* ৪ক: how the metre was fixed: two marks on a platinum-iridium bar, at 0 °C */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "মিটার",
  screen: "জাদুঘরে আলোকিত পেডেস্টালে প্লাটিনাম-ইরিডিয়াম দণ্ড; দুই প্রান্তের কাছে দুটি দাগে তীর; দাগ দুটির মাঝে সবুজ মাপের রেখা '১ মিটার'; পাশে থার্মোমিটার ০ °সে।" }, [
  { c: "মিটার কত লম্বা, তা ঠিক করতে আঠারোশো পঁচাত্তর সালে নানা দেশের বিজ্ঞানীরা একসাথে বসেন।" },
  { c: "প্লাটিনাম-ইরিডিয়াম ধাতুর একটা দণ্ডের দুই প্রান্তের কাছে দুটি দাগ দেওয়া হলো।" },
  { c: "শূন্য ডিগ্রি সেলসিয়াস তাপমাত্রায় এই দাগ দুটির দূরত্বই এক মিটার।" }
], function (t, S) {
  const P = W3.frame({ cam: { pos: [K4.X + 1.0, 1.32, 0.15], look: [K4.X + 1.0, 1.06, -1.0], fov: 52, level: true }, v2: { museum: true } });
  let s = '', u = '';
  const [ax, ay] = P(K4.X + 0.5, 1.071, -1.0), [bx, by] = P(K4.X + 1.5, 1.071, -1.0);
  if (t >= S.A(1)) { s += arrow2(ax, ay - 120, ax, ay - 14, S.P(1, 0.4, 0.55), K2C.y.b) + arrow2(bx, by - 120, bx, by - 14, S.P(1, 0.5, 0.65), K2C.y.b); u += labK(ax, ay - 150, 'দাগ', 'y', S.P(1, 0.45, 0.6)) + labK(bx, by - 150, 'দাগ', 'y', S.P(1, 0.55, 0.7)); }
  if (t >= S.A(2)) { const a = S.P(2, 0.3, 0.5); s += `<line x1="${F(ax)}" y1="${F(ay + 50)}" x2="${F(ax + (bx - ax) * ease(a))}" y2="${F(ay + 50)}" stroke="${K2C.g.b}" stroke-width="10" stroke-linecap="round"/>`;
    u += labK((ax + bx) / 2, ay + 110, '১ মিটার', 'g', S.P(2, 0.5, 0.65)); s += `<g opacity="${S.P(2, 0.05, 0.2).toFixed(2)}">${thermo(1760, 560, 300, 0.12)}</g>`; u += labK(1760, 760, '০ °সে', 'b', S.P(2, 0.1, 0.25)); }
  return { gl: true, svg: s, ui: u };
});
