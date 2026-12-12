/* ১ক: the opening question. A para grocery shop: the shopkeeper hangs a 1 kg rice packet on the spring balance (no person drawn: the
   packet appears on the hook); the pointer drops and settles at 1 kg (damped spring). Would it stop at the same place on the Moon? */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "চাঁদে কি ১ কেজি?",
  screen: "পাড়ার মুদি দোকান: তাকে চালের প্যাকেট, ডালের বয়াম, তেলের বোতল, সাবানের বাক্স, মেঝেতে বস্তা; কাউন্টারের উপর হুকে স্প্রিং নিক্তি। ক্যামেরা নিক্তির দিকে এগোয়; ১ কেজির চালের প্যাকেট ঝোলে, কাঁটা নেমে দুলে ১ কেজিতে থামে। প্রশ্ন-কার্ড: চাঁদে নিয়ে গেলে কাঁটা কোথায় থামবে?" }, [
  { c: "ধরো, তুমি পাড়ার মুদি দোকানে চাল কিনতে গেলে। দোকানি এক কেজির একটা প্যাকেট নিক্তিতে ঝোলালেন।" },
  { c: "নিক্তির কাঁটা নেমে এক কেজিতে থামল।" },
  { c: "এবার ভাবো, এই প্যাকেটটা চাঁদে নিয়ে গিয়ে একই নিক্তিতে ঝোলালে কাঁটা কোথায় থামবে?", d: 7 }
], function (t, S) {
  const k = ease(S.P(0, 0, 0.9));
  const cam = W3.mix(CV87.shop([0.2, 1.7, 4.0], [0.5, 1.55, 0.5], 46), CV87.shop([1.15, 1.9, 2.1], [1.2, 1.9, 0.9], 40), k);
  const th = S.A(0) + (S.A(1) - S.A(0)) * 0.75, hung = t >= th;
  const u0 = hung ? t - th : 0;
  const ld = hung ? 1 - Math.exp(-2.2 * u0) * Math.cos(7 * u0) : 0;
  W3.frame({ cam, v87: { shop: { load: Math.max(0, ld), pack: hung } } });
  let u = '';
  if (t >= S.A(1) && t < S.A(2)) u += labK(1500, 420, '১ কেজি', 'p', S.P(1, 0.4, 0.55), 52);
  if (t >= S.A(2)) u += card(`<div style="font-size:56px">চাঁদে নিয়ে গেলে কাঁটা কোথায় থামবে?</div>`, S.P(2, 0.2, 0.35), 1, 170, 1300, 56);
  return { gl: true, svg: '', ui: u };
});
