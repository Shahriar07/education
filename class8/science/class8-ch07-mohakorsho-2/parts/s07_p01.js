/* ৭ক: a hilltop in Bandarban (bare rock above the clouds, no trees): the same 1 kg on a spring balance reads a little less than at sea
   level (986 m: g falls by about 0.003 m/s², so 9.797 N; on this scale it looks the same, which is why the tag says "একটু"). */
part('s07_p01', { scene: 7, label: '৭ক', first: true, title: "পাহাড়চূড়ায়",
  screen: "বান্দরবানের উঁচু পাহাড়ের চূড়া, নিচে মেঘ, দূরে নীল পাহাড়; চূড়ার সাইনবোর্ডে উচ্চতা। একটা স্ট্যান্ডে স্প্রিং নিক্তি আর ১ কেজি; ক্যামেরা বাঁ থেকে ডানে ঘুরে নিক্তিতে আসে। ট্যাগ 'উঁচুতে g একটু কম', 'ওজন একটু কম'।" }, [
  { c: "ধরো, তুমি বান্দরবানের একটা উঁচু পাহাড়ের চূড়ায় এক কেজি নিয়ে গেলে।" },
  { c: "এখানে তুমি পৃথিবীর কেন্দ্র থেকে একটু বেশি দূরে। তাই g একটু কম, ওজনও একটু কম।" },
  { c: "তবে পার্থক্যটা এত ছোট যে দোকানের নিক্তিতে ধরা পড়ে না।" }
], function (t, S) {
  const k = ease(S.P(0, 0.1, 1));
  const cam = W3.mix(CV87.hill([3.5, 2.6, 5.5], [0.2, 0.6, -0.4], 50), CV87.hill([0.7, 1.75, 1.8], [-0.35, 1.15, 0], 46), k);
  W3.frame({ cam, v87: { hill: { read: 9.797 } } });
  let u = '';
  if (t >= S.A(1)) u += labK(380, 260, 'উঁচুতে g একটু কম', 'r', S.P(1, 0.2, 0.35), 46) + labK(380, 370, 'ওজন একটু কম', 'p', S.P(1, 0.55, 0.7), 46);
  if (t >= S.A(2)) u += labK(380, 480, 'পার্থক্য খুব ছোট', 'w', S.P(2, 0.1, 0.25), 44);
  return { gl: true, svg: '', ui: u };
});
