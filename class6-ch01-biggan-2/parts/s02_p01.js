/* ২ক: what we measure is a quantity */
part('s02_p01', { scene: 2, label: '২ক', first: true, title: "রাশি",
  screen: "পড়ার ঘরের টেবিল। সবুজ তীর: টেবিলের দৈর্ঘ্য আর উচ্চতা; গোলাপি লেবেল: ভর। টার্ম কার্ড রাশি / Quantity।" }, [
  { c: "তোমার পড়ার টেবিলটা কত লম্বা? কত উঁচু? কত ভারী? এগুলো সবই মাপা যায়।" },
  { c: "যা কিছু আমরা মাপি, তাকে বলে রাশি। দৈর্ঘ্য একটা রাশি, ভরও একটা রাশি।" }
], function (t, S) {
  const R = ROAD.ROOM, T = R.TABLE, X = R.X + T[0], Z = R.Z === undefined ? T[2] : T[2];
  const P = W3.frame({ cam: W3.roomTable(), room: { sec: 1250 + t } });
  let s = '', u = '';
  const a1 = S.P(0, 0.15, 0.35), a2 = S.P(0, 0.4, 0.6), a3 = S.P(0, 0.65, 0.85);
  s += path3(P, [[X - 0.65, T[1] + 0.04, T[2] + 0.36], [X + 0.65, T[1] + 0.04, T[2] + 0.36]], K2C.g.b, 8, '', a1);
  const [lx, ly] = P(X, T[1] + 0.04, T[2] + 0.36); u += labK(lx, ly + 55, 'দৈর্ঘ্য', 'g', a1);
  s += path3(P, [[X + 0.67, 0, T[2] + 0.33], [X + 0.67, T[1], T[2] + 0.33]], K2C.g.b, 8, '', a2);
  const [hx, hy] = P(X + 0.67, T[1] / 2, T[2] + 0.33); u += labK(Math.min(hx + 120, 1700), Math.min(hy, 880), 'উচ্চতা', 'g', a2);
  const [mx, my] = P(X - 0.3, T[1] + 0.25, T[2]); u += labK(mx, my, 'ভর', 'p', a3);
  if (t >= S.A(1)) u += termK('রাশি', 'Quantity', S.P(1, 0.2, 0.4), 1, 960, 330, 0.85);
  return { gl: true, svg: s, ui: u };
});
