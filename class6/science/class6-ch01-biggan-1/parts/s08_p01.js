/* ৮ক: নিজে করো: ice, wrapped or open: materials and steps, and which is the variable */
part('s08_p01', { scene: 8, label: '৮ক', first: true, title: "নিজে করো: বরফের পরীক্ষা",
  screen: "ব্যানার নিজে করো। টেবিলে দুটি প্লেট, একই মাপের দুটি বরফের টুকরো, একটি গামছা। উপকরণের তালিকা; ধাপ: একটি বরফ গামছায় মোড়ানো হয়, অন্যটি খোলা; স্টপওয়াচ চালু। কার্ড: চলক = মোড়ানো কি না।" }, [
  { c: "নিজে করো। লাগবে একই মাপের দুটো বরফের টুকরো, দুটো প্লেট, একটা গামছা আর মোবাইলের স্টপওয়াচ।" },
  { c: "একটা বরফ গামছায় মুড়ে দাও, অন্যটা খোলা রাখো। দুটোই একই জায়গায় রেখে স্টপওয়াচ চালু করো।" },
  { c: "এখানে চলক কোনটি? মোড়ানো কি না। বাকি সব একই।" }
], function (t, S) {
  const wrap = ease(S.P(1, 0.1, 0.45));
  const P = W3.frame({ cam: C1.table(0.12), k1: { ice: [{ x: -0.1, z: 0, s: 0.035 }, { x: 0.12, z: 0, s: 0.035, wrap }] } });
  let u = banner('নিজে করো', S.P(0, 0, 0.1), t < S.A(1) ? 1 : 0, 110);
  if (t < S.A(1)) u += `<div class="abs" style="left:60px;top:260px;width:620px;background:rgba(15,27,61,.9);border:3px solid #33488c;border-radius:30px;padding:24px 30px;box-sizing:border-box;color:#fff;font-size:46px;font-weight:700;line-height:1.55;opacity:${S.P(0, 0.15, 0.3).toFixed(2)}">উপকরণ<br>• একই মাপের ২টি বরফ<br>• ২টি প্লেট<br>• ১টি গামছা<br>• মোবাইলের স্টপওয়াচ</div>`;
  else { const [ax, ay] = kp(P, -0.1, 0.0, 0.08), [bx, by] = kp(P, 0.12, 0.0, 0.08);
    u += lab(ax, ay + 50, 'খোলা', 'name', 1) + lab(bx, by + 50, 'গামছায় মোড়ানো', 'name', S.P(1, 0.4, 0.5));
    u += phoneWatch(1300, 560, Math.max(0, t - (S.A(1) + 0.7 * (S.A(2) - S.A(1)))), false, S.P(1, 0.65, 0.75)); }
  if (t >= S.A(2)) u += `<div class="abs" style="left:0;width:1920px;top:150px;display:flex;justify-content:center;opacity:${S.P(2, 0.3, 0.45).toFixed(2)}"><div style="background:rgba(15,27,61,.94);border:3px solid #33488c;border-radius:30px;padding:18px 40px 12px;font-size:58px;font-weight:700;color:#fff">চলক: <span style="color:${Q1.len}">মোড়ানো কি না</span></div></div>`;
  return { gl: true, ui: u };
});
