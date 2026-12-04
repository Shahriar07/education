/* ৪ক: the wrong belief played out: two equal glasses (200 ml each); one is poured into a tall narrow glass (computed in pour3.js), the water stands
   much higher. h = V / (pi r²): wide (r 3.75 cm) 4.53 cm, narrow (r 2.5 cm) 10.19 cm */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "লম্বা গ্লাসে পানি বেশি?",
  screen: "টেবিলে পাশ থেকে চোখের সমান: দুটি একই চওড়া গ্লাসে সমান পানি; পাশে খালি সরু লম্বা গ্লাস। ক্যামেরা বাঁ থেকে ডানে। একটা চওড়া গ্লাস উঠে কাত হয়ে সরু গ্লাসে ঢালে; সরু গ্লাসে পানি অনেক উঁচুতে ওঠে। লেবেল: লম্বা গ্লাসে পানি বেশি?" }, [
  { c: "দুটো একই রকম গ্লাসে সমান পানি।" },
  { c: "এবার একটা গ্লাসের পানি পাশের সরু লম্বা গ্লাসে ঢালি।" },
  { c: "দেখো, পানি অনেক উঁচুতে উঠল। অনেকে ভাবে, লম্বা গ্লাসে পানি বেশি।", d: 6.5 }
], function (t, S) {
  /* pour (pour3.js): the second glass is lifted and tipped over the narrow glass; its water stays level, gathers at the lip and leaves it on a
     falling curve; the narrow glass fills as the wide one empties, 200 ml in all */
  const nx = 0.18, F = pWin(S, 1, 0.2, 0.95);
  const ps = pourAt({ src: 'wide', V0: 200, d: 1, rest: { x: -0.02, z: 0 }, tgt: { x: nx, z: 0, top: GLS.narrow.H, ml0: 0, lvl: glLvl('narrow') } }, F(t), F(t - 1 / 30));
  const cam = t < S.A(1) ? W3.mix(CV3.bench(-0.25, 0.6, 0.12), CV3.bench(0.0, 0.6, 0.12), ease(S.P(0, 0.1, 0.9))) : CV3.bench(0.02, 0.6, 0.13);
  const glasses = { wide: { x: -0.2, z: 0, ml: 200 }, wide2: ps.pose, narrow: { x: nx, z: 0, ml: ps.poured } };
  const bench = { glasses }; if (ps.stream) bench.stream = ps.stream;
  const P = W3.frame({ cam, v3: { bench } });
  let s = '', u = '';
  if (t >= S.A(2)) { const [x, y] = bq(P, nx, 0.115, 0); s += `<line x1="${F(x - 60)}" y1="${F(y)}" x2="${F(x + 60)}" y2="${F(y)}" stroke="${Q3.vol}" stroke-width="8" opacity="${S.P(2, 0.05, 0.2).toFixed(2)}"/>`;
    u += labQ(x, y - 260, 'লম্বা গ্লাসে পানি বেশি?', Q3.vol, S.P(2, 0.5, 0.65), 56); }
  return { gl: true, svg: s, ui: u };
});
