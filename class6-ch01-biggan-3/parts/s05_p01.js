/* ৫ক (চিত্র ১.৪): two 100 ml measuring cylinders side by side with 40 ml of water; a brick piece (2.5 x 2 x 4 cm) tied with a
   thread, held by a hand above the right one. First reading 40 ml, read with the eye level with the water */
const FIG14 = { xL: -0.1, xR: 0.1, V0: 40, TOP: 0.22 };
/* the hand holding the thread: the thread hangs from the inside of the hooked finger; the forearm comes from the front right */
const hookHand = (x, y, z) => ({ n: 'hook', at: [K6.X + x, K6.TY + y, K6.Z + z], y: [-0.75, -0.25, -0.6], z: [0.1, 1, -0.2] });
function fig14(t, yb, extra = {}) {
  const lvl = sinkLevel(100, FIG14.V0, PIECE.L * PIECE.W, PIECE.H, yb);
  const top = MC.Y0 + yb + PIECE.H, hy = Math.max(FIG14.TOP, top + 0.05);
  return Object.assign({ mc: [{ cap: 100, x: FIG14.xL, z: 0, ml: FIG14.V0 }, { cap: 100, x: FIG14.xR, z: 0, ml: levelMl(100, lvl) }],
    piece: { x: FIG14.xR, y: MC.Y0 + yb, z: 0 }, threads: [[[FIG14.xR, top, 0], [FIG14.xR, hy, 0]]], _hand: hookHand(FIG14.xR, hy, 0), _lvl: lvl }, extra);
}
part('s05_p01', { scene: 5, label: '৫ক', first: true, title: "চিত্র ১.৪: মাপচোঙে প্রথম পাঠ",
  screen: "বইয়ের চিত্রের মতো পাশ থেকে: টেবিলে দুটি মাপচোঙ, দুটোতেই পানি। সুতায় বাঁধা ইটের টুকরা, সুতা ধরা হাত, ডানের মাপচোঙের ওপরে। ক্যামেরা ডানের মাপচোঙের পানির দাগে জুম ইন: ৪০ মিলি (বেগুনি)। নীরব ট্যাগ: চিত্র ১.৪।" }, [
  { c: "এবার একটা পরীক্ষা করি। সুতা দিয়ে একটা ছোট আয়তাকার ইটের টুকরা বাঁধি।" },
  { c: "মাপচোঙে কিছু পানি নিই। চোখ পানির সমান রেখে পাঠ নিই: চল্লিশ মিলিলিটার।" }
], function (t, S) {
  const b = fig14(t, 0.15);
  const wide = CV3.bench(0, 0.75, 0.17, 34), cam = t < S.A(1) ? W3.mix(CV3.orbit(FIG14.xR, 0, 0.5, 0.4, 0.25, 0.2, 34), wide, ease(S.P(0, 0.4, 0.95))) : W3.mix(wide, CV3.mark(FIG14.xR, 0, 100, 40, 0.18, 30), ease(S.P(1, 0.3, 0.6)));
  const P = W3.frame({ cam, hands: [b._hand], v3: { bench: b } });
  let s = '', u = figTag('চিত্র ১.৪: মাপচোঙ', S.P(0, 0.05, 0.2));
  if (t >= S.A(1)) { const [x, y] = bq(P, FIG14.xR, MC.Y0 + mlH(100, 40), 0.022); u += labQ(x - 260, y, '৪০ মিলি', Q3.vol, S.P(1, 0.6, 0.75), 56); }
  return { gl: true, svg: s, ui: u };
});
