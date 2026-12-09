/* ১খ: the opening, part 2. Days pass on the calendar; both grow a white, then black-headed, cotton-like layer. Where did it come from? */
part('s01_p02', { scene: 1, label: '১খ', title: "ধাঁধা: তুলার মতো আস্তরণ এল কোথা থেকে?",
  screen: "ক্যামেরা স্যান্ডেল থেকে পিছিয়ে ঘর দেখায়: ক্যালেন্ডারের তারিখ ১ থেকে ৭ শ্রাবণে বদলায়। আবার স্যান্ডেলে জুম: সাদা তুলার মতো আস্তরণ, মাথায় কালো দানা। তারপর রুটির বাক্সের ঢাকনা ওঠে, ক্যামেরা ওপর থেকে রুটি দেখে: একই আস্তরণ। প্রশ্ন-কার্ড।" }, [
  { c: "কয়েক দিন পরে দেখো, দুটোর গায়েই সাদা-কালো তুলার মতো আস্তরণ!" },
  { c: "কেউ তো কিছু লাগায়নি। তাহলে এই তুলার মতো জিনিসটা এল কোথা থেকে?", d: 8.0 }
], function (t, S) {
  const pass = S.P(0, 0.05, 0.5), day = 1 + Math.floor(6 * pass + 1e-6), mould = ease(S.P(0, 0.1, 0.75));
  const lid = t < S.A(1) ? 0 : ease(S.P(1, 0, 0.25));
  const C3 = CV72.rSandal(), C4 = CV72.rTop(0.3);
  const mid = { pos: [N1.X - 0.45, 1.25, 0.9], look: [N1.X - 0.4, 1.0, -1.4], fov: 52, level: true };
  let cam;
  if (t < S.A(1)) cam = S.P(0) < 0.55 ? W3.mix(C3, mid, ease(S.P(0, 0, 0.12))) : W3.mix(mid, C3, ease(S.P(0, 0.55, 0.75)));
  else cam = W3.mix(C3, C4, ease(S.P(1, 0, 0.3)));
  const P = W3.frame({ cam, v72: { room: { t, day, mould, lid } } });
  let u = '';
  if (t < S.A(1) && S.P(0) < 0.56) { const [x, y] = P(N1.X - 0.25, 1.78, -N1.D / 2 + 0.05); u += labK(x, y - 40, `${BN(day)} শ্রাবণ`, 'y', S.P(0, 0.08, 0.14) * (1 - S.P(0, 0.5, 0.56)), 48); }
  if (t < S.A(1) && S.P(0) > 0.78) { const [x, y] = P(N1.X + N1.AX, 0.1, -N1.D / 2 + 0.5); u += labK(x, y - 130, 'তুলার মতো আস্তরণ', 'w', S.P(0, 0.8, 0.9), 46); }
  if (t >= S.A(1)) u += card('এই তুলার মতো জিনিসটা এল কোথা থেকে?', S.P(1, 0.3, 0.45), 1, 150, 1300, 62);
  return { gl: true, ui: u };
});
