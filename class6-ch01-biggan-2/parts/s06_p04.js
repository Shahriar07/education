/* ৬ঘ: the stack read off the ruler: 10 coins, 20 mm, so one coin 20 ÷ 10 = 2 mm */
part('s06_p04', { scene: 6, label: '৬ঘ', title: "চিত্র ১.২: একটি মুদ্রার পুরুত্ব",
  screen: "মুদ্রার স্তূপের ওপর দিয়ে রুলারে সবুজ রেখা ২০ মিমি-তে। ডানে প্যানেলে বইয়ের ছক পদ পদ করে: মুদ্রার সংখ্যা = ১০ (হলুদ), মোট উচ্চতা = ২০ মিমি (সবুজ), একটি মুদ্রার পুরুত্ব = ২০ ÷ ১০ = ২ মিমি (সবুজ)।" }, [
  { c: "স্কেলে স্তূপের উচ্চতা বিশ মিলিমিটার।" },
  { c: "তাহলে একটা মুদ্রার পুরুত্ব, বিশ ভাগ দশ, মানে দুই মিলিমিটার।" },
  { c: "অনেকগুলো একসাথে মেপে ভাগ করলে, খুব পাতলা জিনিসও মাপা যায়।" }
], function (t, S) {
  const P = W3.frame({ cam: { pos: [K1.X + 0.06, K1.TY + 0.05, K1.Z + 0.17], look: [K1.X + 0.06, K1.TY + 0.016, K1.Z + 0.02], fov: 30, level: true }, k1: {}, v2: { coins: 10 } });
  let s = '', u = figTag('চিত্র ১.২: পয়সার পুরুত্ব নির্ণয়');
  const [ax, ay] = kp(P, 0.02 + COIN.R, 10 * COIN.T, 0.02), [bx, by] = kp(P, 0.02 - COIN.R - 0.003, 10 * COIN.T, 0.02 + RUL.T);
  s += `<line x1="${F(ax)}" y1="${F(ay)}" x2="${F(bx - 10)}" y2="${F(by)}" stroke="${K2C.g.b}" stroke-width="7" opacity="${S.P(0, 0.1, 0.3).toFixed(2)}"/>`;
  u += panel(1140, 200, 720, 560, 1);
  const L = [['মুদ্রার সংখ্যা', chip2('১০', 'y', 48), 0, 0.0], ['মোট উচ্চতা', chip2('২০ মিমি', 'g', 48), 0, 0.4]];
  L.forEach(([a, b, sg, at], i) => u += `<div class="abs" style="left:1180px;top:${240 + i * 110}px;width:640px;display:flex;align-items:center;gap:20px;opacity:${S.P(sg, at, at + 0.15).toFixed(2)}"><span style="font-size:44px;font-weight:700;color:#0f1b3d">${a} =</span>${b}</div>`);
  if (t >= S.A(1)) { u += `<div class="abs" style="left:1180px;top:470px;width:640px;font-size:44px;font-weight:700;color:#0f1b3d;opacity:${S.P(1, 0, 0.1).toFixed(2)}">একটি মুদ্রার পুরুত্ব =</div>`;
    u += eqRow(560, [[chip2('২০ মিমি', 'g', 48), S.P(1, 0.3, 0.4)], [op2('÷'), S.P(1, 0.4, 0.45)], [chip2('১০', 'y', 48), S.P(1, 0.45, 0.55)], [op2('='), S.P(1, 0.6, 0.65)], [chip2('২ মিমি', 'g', 52), S.P(1, 0.7, 0.85)]], 1, 1140, 720); }
  return { gl: true, svg: s, ui: u };
});
