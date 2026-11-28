/* ২ক: reflection and absorption. The hook's dark room: the torch on the mirror sends the light back to the wall
   (প্রতিফলন); the same light on a black cloth in the same place does not come back (শোষণ). Book's definitions, p. 75. */
part('s02_p01', { scene: 2, label: '২ক', first: true, title: "প্রতিফলন ও শোষণ",
  screen: "হুকের অন্ধকার ঘর। প্রশ্ন, ভাবার বিরতি। টর্চের আলো আয়নায় পড়ে ফিরে দেয়ালে উজ্জ্বল দাগ ফেলে; শব্দ-কার্ড: প্রতিফলন। তারপর আয়নার জায়গায় কালো কাপড়: আলো পড়ে, কিন্তু দেয়ালে কিছুই ফেরে না; শব্দ-কার্ড: শোষণ।" }, [
  { c: "আলো কোনো কিছুতে পড়লে আলোটা কোথায় যায়? একটু ভাবো।", d: 5.2 },
  { c: "আয়নায় পড়া আলো বাধা পেয়ে ফিরে আসে। এই ঘটনাকে বলে প্রতিফলন।" },
  { c: "এবার একটা কালো কাপড়ে আলো ফেলো। আলো প্রায় ফেরেই না, কাপড় আলোটা নিয়ে নেয়।" },
  { c: "আলো পড়ে যদি ফিরে না আসে, তখন বলি আলোর শোষণ হয়েছে।" }
], function (t, S) {
  const cloth = t >= S.A(2) + 0.3, y = ST.top + 0.026;
  const lens = [ST.X + TOR1.x + 0.13, y, TOR1.z], M = [ST.X + MIR1.x, y, MIR1.z], W = [ST.X + MIR1.x, y, -2.0 + 0.004];
  const rays = [{ a: lens, b: M, r: 0.003, head: false }]; if (!cloth && t >= S.A(1)) rays.push({ a: M, b: W, r: 0.003, head: false });
  const spotR = (0.37 + 0.65) * Math.tan(7 * Math.PI / 180);
  const st = { night: true, bulb: 0, desk: false, torch: { x: TOR1.x, z: TOR1.z, yaw: 0, on: 1 }, mirror: cloth ? undefined : MIR1, paper: cloth ? Object.assign({ black: true }, MIR1) : undefined,
    spot: !cloth && t >= S.A(1) ? { p: [W[0], W[1] + 0.04, W[2]], n: [0, 0, 1], r: spotR } : undefined };
  const P = W3.frame({ cam: CAM1(), t, dim: 1, bg: 'night', st, rays });
  let s = `<rect width="1920" height="1080" fill="#000" opacity="0.3"/>`, u = '';
  const [mx, my] = P(...M), [wx, wy] = P(...W);
  if (!cloth) { u += lab(mx + 40, my + 110, 'আয়না', 'name', S.P(1, 0, 0.15)); u += lab(wx, wy - 150, 'আলো ফিরে এল', 'move', S.P(1, 0.3, 0.45)); }
  else { u += lab(mx + 40, my + 110, 'কালো কাপড়', 'name', S.P(2, 0.2, 0.35)); u += lab(wx, wy - 150, 'আলো ফিরল না', 'name', S.P(2, 0.6, 0.75)); }
  u += termCard('প্রতিফলন', 'Reflection', S.P(1, 0.7, 0.82), 1 - S.P(2, 0, 0.1), 960, 420, 0.9);
  u += termCard('শোষণ', 'Absorption', S.P(3, 0.55, 0.68), 1, 960, 420, 0.9);
  return { gl: true, svg: s, ui: u };
});
