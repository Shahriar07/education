/* ৮খ: a mark every hour from 8 to 16 h (Dhaka, equinox: sunAt) makes the sundial */
part('s08_p02', { scene: 8, label: '৮খ', last: true, title: "সূর্যঘড়ি তৈরি",
  screen: "সময় সকাল ৮টা থেকে বিকেল ৪টা এগোয়, ছায়া ঘোরে; প্রতি ঘণ্টায় ছায়ার মাথায় হলুদ বিন্দু আর নীল সময়-লেবেল (৮টা … ৪টা)। শেষে প্রশ্ন-কার্ড: ছায়া ঘোরে কেন? কমেন্টে।" }, [
  { c: "প্রতি ঘণ্টা পরপর আবার ছায়ার মাথায় পাথর রাখো, আর সময় লেখো।" },
  { c: "দিনের শেষে তৈরি হলো তোমার সূর্যঘড়ি। এখন ছায়া দেখেই সময় বলতে পারবে।" },
  { c: "ছায়াটা ঘোরে কেন? উত্তরটা কমেন্টে লিখে জানাও।" }
], function (t, S) {
  const h = 8 + 8 * (t < S.A(1) ? S.P(0, 0.05, 1) * 0.75 : t < S.A(2) ? 0.75 + 0.25 * S.P(1, 0, 0.5) : 1);
  const sn = sunAt(h), P = W3.frame({ cam: { pos: [ST1.X, 3.6, ST1.Z + 2.3], look: [ST1.X, 0.0, ST1.Z - 0.55], fov: 50 }, stick: true, sun: sn.sun });
  let s = '', u = figTag('চিত্র ১.৩: সূর্যঘড়ি');
  const L = ['৮টা', '৯টা', '১০টা', '১১টা', '১২টা', '১টা', '২টা', '৩টা', '৪টা'];
  for (let k = 0; k <= 8 && 8 + k <= h + 1e-6; k++) { const m = sunAt(8 + k), [x, y] = P(...m.tip);
    s += dot3(P, [m.tip[0], 0.01, m.tip[2]], K2C.y.b, 13, 1); u += labK(x, y + (k % 2 ? 62 : -62), L[k], 'b', 1, 34); }   /* on the equinox the shadow tips lie on one east-west line: labels above and below it in turn */
  if (t >= S.A(2)) u += card('ছায়াটা ঘোরে কেন? কমেন্টে লিখে জানাও', S.P(2, 0.05, 0.2), 1, 180, 1150, 54);
  return { gl: true, svg: s, ui: u };
});
