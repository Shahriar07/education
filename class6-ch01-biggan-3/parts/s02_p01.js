/* ২ক: the study table from the side (its top is a thin line), then from straight above (its whole top). The question */
part('s02_p01', { scene: 2, label: '২ক', first: true, title: "টেবিলে কয়টা বই ধরবে?",
  screen: "শহরের ফ্ল্যাটে পড়ার ঘর। পড়ার টেবিল পাশ থেকে চোখের সমান: ওপরটা সরু রেখা। ক্যামেরা ধীরে ওপরে উঠে সোজা নিচে তাকায়: টেবিলের পুরো পিঠ। একটা গণিত বই টেবিলে নামে। প্রশ্ন-কার্ড।" }, [
  { c: "এটা তোমার পড়ার টেবিল। পাশ থেকে দেখলে এর ওপরটা একটা সরু রেখার মতো।" },
  { c: "এবার ওপর থেকে দেখো। টেবিলের পুরো পিঠটা দেখা যাচ্ছে।" },
  { c: "তোমার গণিত বই টেবিলে পাশাপাশি রাখলে কয়টা ধরবে? একটু ভেবে বলো।", d: 7.5 }
], function (t, S) {
  const k = t < S.A(1) ? 0 : ease(S.P(1, 0, 0.75));
  const cam = k <= 0 ? CV3.tSide() : k >= 1 ? CV3.tTop() : W3.mix(CV3.tSide(), CV3.tTop(), k);
  const drop = t < S.A(2) ? null : 0.12 * (1 - ease(S.P(2, 0.05, 0.25)));
  const P = W3.frame({ cam, v3: { room: { books: drop === null ? 0 : 1, drop: drop || 0 } } });
  let s = '', u = '';
  if (t < S.A(1)) { const [x1, y1] = P(K5.X - K5.TW / 2, K5.TY, K5.TZ + K5.TD / 2), [x2, y2] = P(K5.X + K5.TW / 2, K5.TY, K5.TZ + K5.TD / 2);
    s += `<line x1="${F(x1)}" y1="${F(y1)}" x2="${F(x2)}" y2="${F(y2)}" stroke="${Q3.area}" stroke-width="10" stroke-linecap="round" opacity="${S.P(0, 0.4, 0.55).toFixed(2)}"/>`;
    u += labQ((x1 + x2) / 2, y1 - 90, 'সরু রেখা', Q3.area, S.P(0, 0.45, 0.6), 52); }
  if (t >= S.A(2)) u += card('গণিত বই পাশাপাশি রাখলে টেবিলে কয়টা ধরবে?', S.P(2, 0.3, 0.45), 1, 130, 1300, 58);
  return { gl: true, svg: s, ui: u };
});
