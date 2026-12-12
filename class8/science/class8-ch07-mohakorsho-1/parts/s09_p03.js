/* ৯গ: the puzzle for the next video: a 1 kg rice packet on the shop's spring balance; would it still be 1 kg on the Moon? Then the
   next-video card. */
part('s09_p03', { scene: 9, label: '৯গ', last: true, title: "পরের ভিডিও",
  screen: "পাড়ার মুদি দোকান: হুকে ঝোলানো স্প্রিং নিক্তিতে ১ কেজির চালের প্যাকেট, কাঁটা ১ কেজিতে। প্রশ্ন-কার্ড: চাঁদে নিয়ে গেলে কি তখনও ১ কেজি থাকবে? তারপর হলুদ 'পরের ভিডিও' কার্ড: ভর, ওজন ও ওজনহীনতা।" }, [
  { c: "একটা ধাঁধা। দোকানের নিক্তিতে এক কেজির একটা চালের প্যাকেট।" },
  { c: "এটাকে চাঁদে নিয়ে গেলে কি তখনও এক কেজি থাকবে?", d: 6 },
  { c: "পরের ভিডিওতে জানব: ভর, ওজন ও ওজনহীনতা।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(2)) {
    const cam = W3.mix(CV87.shop([0.4, 1.7, 3.6], [0.6, 1.6, 0.5], 44), CV87.shop([1.15, 1.9, 2.3], [1.2, 1.9, 0.9], 40), ease(S.P(0, 0.1, 0.8)));
    W3.frame({ cam, v87: { shop: { load: 1 } } });
    if (t >= S.A(1)) u += card(`<div style="font-size:56px">চাঁদে নিয়ে গেলে কি তখনও ১ কেজি থাকবে?</div>`, S.P(1, 0, 0.12), 1, 170, 1300, 56);
    return { gl: true, svg: s, ui: u };
  }
  s = bg2(); u += nextCardN(460, 360, 1000, 'ভর, ওজন ও ওজনহীনতা', S.P(2, 0.05, 0.2));
  return { svg: s, ui: u };
});
