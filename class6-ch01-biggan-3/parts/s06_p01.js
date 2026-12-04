/* ৬ক: can a hand on the forehead tell how hot? Then the weather news on TV: ঢাকা ৩২ °সে. Camera: from the TV screen out to the room */
part('s06_p01', { scene: 6, label: '৬ক', first: true, title: "কতটা গরম, হাতে বোঝা যায়?",
  screen: "প্রশ্ন-কার্ড। বসার ঘরে টিভির পর্দা খুব কাছ থেকে: আবহাওয়ার খবর, ঢাকা ৩২ °সে; ক্যামেরা পেছনে সরে পুরো ঘর, নিচু কেবিনেটে টিভি, পাশে রেডিও। টার্ম কার্ড তাপমাত্রা / Temperature।" }, [
  { c: "জ্বর হলে কপালে হাত দিয়ে দেখি। কিন্তু হাত দিয়ে কি বলা যায়, ঠিক কতটা গরম?", d: 7.0 },
  { c: "যায় না। তাই মাপতে হয় তাপমাত্রা।" },
  { c: "টিভি বা রেডিওর খবরে শোনো: আজ ঢাকার তাপমাত্রা বত্রিশ ডিগ্রি সেলসিয়াস।" }
], function (t, S) {
  const close = { pos: [K8.X, K8.TVY, K8.TVZ + 0.9], look: [K8.X, K8.TVY, K8.TVZ], fov: 50, level: true };
  const room = { pos: [K8.X + 0.5, 1.25, 1.4], look: [K8.X + 0.1, 0.75, K8.TVZ], fov: 46, level: true };
  const cam = t < S.A(2) ? close : W3.mix(close, room, ease(S.P(2, 0.05, 0.6)));
  const P = W3.frame({ cam, v3: { tv: true } });
  let u = '';
  if (t < S.A(1) + 0.4) u += card('হাত দিয়ে কি বলা যায়, ঠিক কতটা গরম?', S.P(0, 0.4, 0.55), 1 - S.P(1, 0, 0.1), 150, 1200, 60);
  if (t >= S.A(1) && t < S.A(2) + 1.5) u += termCardW('তাপমাত্রা', 'Temperature', S.P(1, 0.25, 0.45), 1 - S.P(2, 0.05, 0.15), 960, 700, 0.95);
  if (t >= S.A(2)) { const [x, y] = P(K8.X + 0.6, K8.CH + 0.2, K8.TVZ + 0.05); u += labQ(x + 40, y - 120, 'রেডিও', Q3.num, S.P(2, 0.65, 0.8), 50);
    const [a, b] = P(K8.X, K8.TVY + K8.TVH / 2, K8.TVZ); u += labQ(a, b - 60, 'আজ ঢাকা: ৩২ °সে', Q3.temp, S.P(2, 0.75, 0.9), 54); }
  return { gl: true, svg: '', ui: u };
});
