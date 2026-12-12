/* ৭খ: the city: a mall lift. As it starts going up, you feel heavier (11.0 N on the balance); as it stops at the top (slowing down
   while going up, the acceleration is downward) you feel lighter (8.6 N). */
part('s07_p02', { scene: 7, label: '৭খ', title: "শহরের লিফটে",
  screen: "শপিং মলের লিফটের ভেতর থেকে, নিক্তিতে ১ কেজি। লিফট চলা শুরু: কাঁটা ১১.০, ট্যাগ 'ভারী লাগে'; উপরের তলায় থামার মুহূর্তে কাঁটা ৮.৬, ট্যাগ 'হালকা লাগে'; শেষে 'অনুভূত ওজন বদলায়, প্রকৃত ওজন একই'।" }, [
  { c: "শহরের মার্কেটের লিফটে চড়েছ? লিফট উপরে চলা শুরু করলে পা একটু ভারী লাগে।" },
  { c: "আর উপরের তলায় থামার মুহূর্তে শরীর হালকা লাগে।" },
  { c: "বদলায় শুধু অনুভূত ওজন। প্রকৃত ওজন একই থাকে।" }
], function (t, S) {
  const ph = t < S.A(1) ? 1 : 2;
  const rd = t >= S.A(2) ? 9.8 : ph === 1 ? 9.8 + 1.2 * ease(S.P(0, 0.4, 0.55)) : 9.8 - 1.2 * ease(S.P(1, 0.1, 0.25));
  const y = ph === 1 ? 4.5 * ease(S.P(0, 0.3, 1)) * 0.5 : 2.25 + 2.25 * ease(S.P(1, 0, 0.8));
  const P = W3.frame({ cam: CV87.lift([-0.55, y + 2.05, -0.75], [0, y + 2.0, -1.2], 46), v87: { lift: { y, read: rd } } });
  let u = '';
  u += labK(1500, 220, `কাঁটা: ${BN(rd.toFixed(1))} N`, 'p', 1, 48);
  if (ph === 1) u += labK(460, 220, 'চলা শুরু: ভারী লাগে', 'b', S.P(0, 0.4, 0.55), 46);
  else u += labK(460, 220, 'থামার মুহূর্ত: হালকা লাগে', 'b', S.P(1, 0.1, 0.25), 46);
  if (t >= S.A(2)) u += labK(460, 800, 'অনুভূত ওজন বদলায়, প্রকৃত ওজন একই', 'w', S.P(2, 0.1, 0.25), 44);
  void P; return { gl: true, svg: '', ui: u };
});
