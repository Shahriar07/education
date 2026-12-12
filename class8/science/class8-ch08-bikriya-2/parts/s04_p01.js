/* ৪ক: the wrong belief: the candle only melts and drips. A burning candle in a village room at load-shedding; two hours later it is
   much shorter, yet only a little wax lies on the plate. Lengths: 12 cm → 5 cm, the drips only a thin pool. */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "মোম কোথায় যায়",
  screen: "গ্রামের ঘর, লোডশেডিং, অন্ধকারে স্টিলের থালায় জ্বলন্ত মোমবাতি, পাশে লাল 'অনেকে ভাবে' কার্ড: মোম শুধু গলে নিচে পড়ে যায়। সময় এগোয় (ঘড়ি-লেবেল ০ → ২ ঘণ্টা): মোম ১২ সেমি থেকে ৫ সেমি, থালায় গলা মোম অল্প; ডানে দুটি দণ্ড: 'ছোট হয়েছে ৭ সেমি' বনাম 'থালায় পড়েছে অল্প'; লাল ক্রস।" }, [
  { c: "লোডশেডিংয়ে গ্রামের ঘরে মোমবাতি জ্বলছে।" },
  { c: "অনেকে ভাবে, মোম শুধু গলে নিচে পড়ে যায়।" },
  { c: "দুই ঘণ্টা পর দেখো। মোম ১২ সেন্টিমিটার থেকে ৫ সেন্টিমিটার হয়েছে, অথচ থালায় পড়েছে অল্প একটু মোম।" },
  { c: "তাহলে গলে পড়াটাই সব নয়। বাকি মোম কোথায় গেল?", d: 5 }
], function (t, S) {
  let s = '', u = '';
  const g = S.P(2, 0.05, 0.6), h = 0.12 - 0.07 * g;
  const P = W3.frame({ cam: CV88.vroom([0.05, 1.0, 0.3], [0.0, 0.82, -0.5], 40), v88: { vroom: { h, lit: true, t, drips: 0.15 + 0.35 * g, shelf: false, amb: 0.35 } } });
  if (t >= S.A(1)) u += prow(150, null, `অনেকে ভাবে: মোম ${cq8('শুধু গলে নিচে পড়ে', 'r')}`, 'r', S.P(1, 0.05, 0.2) * (t >= S.A(3) ? 0.85 : 1), 160, 1000, 46);
  if (t >= S.A(2)) { u += labK(1500, 280, `${BN(Math.round(2 * g * 10) / 10)} ঘণ্টা পরে`, 'w', S.P(2, 0, 0.1), 46);
    u += fpanel(1260, 360, 520, 420, S.P(2, 0.55, 0.65));
    const bar = (y, w, k, txt) => `<div class="abs" style="left:1300px;top:${y}px;width:${F(w)}px;height:46px;border-radius:12px;background:${K2C[k].b};opacity:${S.P(2, 0.6, 0.7).toFixed(2)}"></div><div class="abs" style="left:1300px;top:${y + 54}px;color:${K2C[k].t};font-weight:700;font-size:40px;opacity:${S.P(2, 0.6, 0.7).toFixed(2)}">${txt}</div>`;
    u += bar(410, 420, 'o', 'মোম ছোট হয়েছে ৭ সেমি') + bar(580, 60, 'r', 'থালায় পড়েছে অল্প'); }
  if (t >= S.A(3)) s += crossBig(1520, 860, S.P(3, 0.1, 0.25));
  return { gl: true, svg: s, ui: u };
});
