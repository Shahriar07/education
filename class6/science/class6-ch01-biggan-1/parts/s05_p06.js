/* ৫চ: the result: time bars, no numbers (my decision, 2026-12-03); the khata's time cells are left blank */
part('s05_p06', { scene: 5, label: '৫চ', title: "পরীক্ষার ফল",
  screen: "দ্রুত করে দেখানো: স্টপওয়াচের অঙ্ক ঝাপসা হয়ে ঘোরে। দুই গ্লাসের সবুজ সময়-দণ্ড একই গতিতে বাড়ে; গরম গ্লাসের চিনি শেষ হলে তার দণ্ড থামে, ঠান্ডারটা অনেক লম্বা হয়ে তবে থামে। খাতার ছকে সময়ের ঘর ফাঁকা।" }, [
  { c: "সময়টা দ্রুত এগিয়ে দেখি। গরম পানির গ্লাসে চিনি আগে মিলিয়ে গেল।" },
  { c: "ঠান্ডা পানির গ্লাসে লাগল অনেক বেশি সময়।" },
  { c: "তুমিও বাসায় করে দেখো। তোমার দুটো সময় কমেন্টে লিখে জানাও।" }
], function (t, S) {
  /* one clock for picture and bars (rule 08, pattern 3): k = time since the sugar went in, in units of the warm glass's time.
     The cold glass is drawn needing 4 units: "অনেক বেশি", no number is shown or said */
  const k = t < S.A(1) ? 1.15 * S.P(0, 0.25, 0.85) : 1.15 + 2.85 * S.P(1, 0.0, 0.8), KC = 4;
  const rw = 1 - cl(k), rc = 1 - cl(k / KC);
  const P = W3.frame({ cam: C1.tableLow(0.12), k1: twoGlasses(t, rc, rw) });
  const L = twoLabels(P, t);
  let s = L.svg, u = L.ui + stepTag(5, 'পরীক্ষা', 1) + flowMini([4], 4) + speedNote('দ্রুত করে দেখানো', t < S.A(2) ? 1 : 0);
  /* the time bars: same speed, each stops when its glass's sugar is gone */
  const X0 = 300, PX = 230, bw = Math.min(k, 1) * PX, bc = Math.min(k, KC) * PX;
  u += `<div class="abs" style="left:60px;top:250px;width:1320px;height:230px;background:rgba(15,27,61,.88);border:3px solid #33488c;border-radius:30px"></div>`;
  u += `<div class="abs" style="left:90px;top:282px;color:${Q1.cold};font-size:44px;font-weight:700">ঠান্ডা</div><div class="abs" style="left:90px;top:382px;color:${Q1.warm};font-size:44px;font-weight:700">গরম</div>`;
  u += `<div class="abs" style="left:${X0}px;top:290px;width:${F(bc)}px;height:52px;border-radius:12px;background:${Q1.time}"></div><div class="abs" style="left:${X0}px;top:390px;width:${F(bw)}px;height:52px;border-radius:12px;background:${Q1.time}"></div>`;
  u += `<div class="abs" style="left:${X0 + 930}px;top:235px;color:${Q1.time};font-size:40px;font-weight:700">সময়</div>`;
  u += phoneWatch(1300, 690, 0, k < KC, 1);
  if (t >= S.A(2)) u += `<div class="abs" style="left:250px;top:560px;width:760px;background:#fffdf4;border-radius:14px;padding:20px 30px;box-sizing:border-box;color:#1a1a2e;font-size:44px;font-weight:700;line-height:1.6;box-shadow:0 10px 0 rgba(0,0,0,.25);opacity:${S.P(2, 0.05, 0.2).toFixed(2)}">` +
    `<div style="border-bottom:3px solid #c0392b">আমার খাতা</div><div>ঠান্ডা পানিতে সময়: ........</div><div>গরম পানিতে সময়: ........</div></div>`;
  return { gl: true, svg: s, ui: u };
});
