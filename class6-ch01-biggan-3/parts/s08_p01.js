/* ৮ক: নিজে করো with the kitchen measuring jug (inner radius 3.0 cm): 150 ml stands 5.31 cm; a 50 cm³ stone on a thread lowered in.
   Fully under water it lifts the level by 50e-6 / (pi 0.03²) = 1.77 cm, to the 200 ml mark */
const JR = 0.030, jugH = ml => ml * 1e-6 / (Math.PI * JR * JR);
/* the water's height while the stone's bottom is yb above the jug floor: the part of the stone under water pushes the water up
   (stone taken as a prism of height KST.H for this; one fixed-point step from the level without the stone) */
function jugLevel(ml, yb) { let h = jugH(ml); for (let i = 0; i < 4; i++) { const f = cl((h - yb) / KST.H); h = jugH(ml) + (KST.V * f) / (Math.PI * JR * JR); } return h; }
const k1Hook = (x, y, z) => ({ n: 'hook', at: [K1.X + x, K1.TY + y, K1.Z + z], y: [-0.75, -0.25, -0.6], z: [0.1, 1, -0.2] });
function jugSet(yb) { const h = jugLevel(150, yb), top = Math.max(0.2, yb + KST.H + 0.05);
  return { k1: { jug: { x: 0, z: 0, h } }, v3: { kst: { x: 0, y: 0.004 + yb, z: 0, top } }, hands: [k1Hook(0, top, 0)], h }; }
part('s08_p01', { scene: 8, label: '৮ক', first: true, title: "নিজে করো: পাথরের আয়তন",
  screen: "ব্যানার নিজে করো। খাবার টেবিলে রান্নাঘরের দাগ কাটা মাপের জগ, পাশে সুতায় বাঁধা ছোট পাথর হাতে ঝোলানো। উপকরণের তালিকা। ধাপ ১: জগে পানি, দাগে জুম ইন: ১৫০ মিলি। ধাপ ২: পাথর আস্তে ডোবে, পানি ওঠে; জুম আউট।" }, [
  { c: "নিজে করো। লাগবে রান্নাঘরের দাগ কাটা মাপের জগ, পানি, সুতা আর একটা ছোট পাথর।" },
  { c: "জগে পানি নাও। চোখ পানির সমান রেখে পাঠ নাও: দেড়শো মিলিলিটার।" },
  { c: "এবার পাথরটা সুতায় বেঁধে আস্তে পানিতে ডোবাও।" }
], function (t, S) {
  const yb = t < S.A(2) ? 0.13 : 0.13 - 0.125 * ease(S.P(2, 0.1, 0.8)), J = jugSet(yb);
  const wide = { pos: [K1.X + 0.05, K1.TY + 0.2, K1.Z + 0.68], look: [K1.X + 0.05, K1.TY + 0.17, K1.Z], fov: 34, level: true };
  const mark = { pos: [K1.X, K1.TY + 0.004 + J.h, K1.Z + 0.2], look: [K1.X, K1.TY + 0.004 + J.h, K1.Z], fov: 30, near: 0.02 };
  /* while the stone goes in, the jug and the hand both in the picture: 0.6 m away, the frame spans about 0 to 0.30 m above the table */
  const low = { pos: [K1.X + 0.05, K1.TY + 0.16, K1.Z + 0.6], look: [K1.X + 0.05, K1.TY + 0.13, K1.Z], fov: 34, level: true };
  const cam = t < S.A(1) ? wide : t < S.A(2) ? W3.mix(wide, mark, ease(S.P(1, 0.3, 0.6))) : W3.mix(mark, low, ease(S.P(2, 0, 0.35)));
  const P = W3.frame(Object.assign({ cam }, J));
  let u = banner('নিজে করো', S.P(0, 0, 0.1), t < S.A(1) ? 1 : 0, 110), s = '';
  if (t < S.A(1)) u += `<div class="abs" style="left:60px;top:260px;width:600px;background:rgba(15,27,61,.92);border:3px solid #33488c;border-radius:30px;padding:24px 30px;box-sizing:border-box;color:#fff;font-size:46px;font-weight:700;line-height:1.55;opacity:${S.P(0, 0.15, 0.3).toFixed(2)}">উপকরণ<br>• দাগ কাটা মাপের জগ<br>• পানি<br>• সুতা<br>• ছোট একটা পাথর</div>`;
  else { u += stepTag(t < S.A(2) ? 1 : 2, t < S.A(2) ? 'পানি নিয়ে পাঠ' : 'পাথর ডোবাও', 1);
    if (t < S.A(2)) { const [x, y] = P(K1.X, K1.TY + 0.004 + jugH(150), K1.Z + JR); u += labQ(x - 300, y, '১৫০ মিলি', Q3.vol, S.P(1, 0.55, 0.7), 56); } }
  return { gl: true, svg: s, ui: u };
});
