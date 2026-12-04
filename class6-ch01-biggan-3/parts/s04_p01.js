/* ৪ক: the wrong belief played out: two equal glasses (200 ml each); one is poured into a tall narrow glass, the water stands
   much higher. h = V / (pi r²): wide (r 3.75 cm) 4.53 cm, narrow (r 2.5 cm) 10.19 cm */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "লম্বা গ্লাসে পানি বেশি?",
  screen: "টেবিলে পাশ থেকে চোখের সমান: দুটি একই চওড়া গ্লাসে সমান পানি; পাশে খালি সরু লম্বা গ্লাস। ক্যামেরা বাঁ থেকে ডানে। একটা চওড়া গ্লাস উঠে কাত হয়ে সরু গ্লাসে ঢালে; সরু গ্লাসে পানি অনেক উঁচুতে ওঠে। লেবেল: লম্বা গ্লাসে পানি বেশি?" }, [
  { c: "দুটো একই রকম গ্লাসে সমান পানি।" },
  { c: "এবার একটা গ্লাসের পানি পাশের সরু লম্বা গ্লাসে ঢালি।" },
  { c: "দেখো, পানি অনেক উঁচুতে উঠল। অনেকে ভাবে, লম্বা গ্লাসে পানি বেশি।", d: 6.5 }
], function (t, S) {
  /* pour: the second glass rises 0.16 m beside the narrow glass's rim and tips 80 degrees; its 200 ml goes over in the middle of the sentence */
  const f = t < S.A(1) ? 0 : S.P(1, 0.2, 0.95), lift = ease(cl(f * 4)), pour = cl((f - 0.25) / 0.6), back = cl((f - 0.85) / 0.15);
  const ml = 200 * (1 - ease(pour)), tip = (1.4 * ease(cl(f * 3)) - 1.4 * ease(back));
  const nx = 0.18, w2 = { x: -0.02 + (nx - 0.075 - -0.02) * lift * (1 - back), y: 0.16 * lift * (1 - back), z: 0.0, rz: -tip, ml };
  const cam = t < S.A(1) ? W3.mix(CV3.bench(-0.25, 0.6, 0.12), CV3.bench(0.0, 0.6, 0.12), ease(S.P(0, 0.1, 0.9))) : CV3.bench(0.02, 0.6, 0.13);
  const glasses = { wide: { x: -0.2, z: 0, ml: 200 }, wide2: w2, narrow: { x: nx, z: 0, ml: 200 - ml } };
  const bench = { glasses };
  if (pour > 0 && pour < 1) bench.stream = { a: [w2.x + 0.045, w2.y + 0.085, 0], b: [nx, 0.02 + (200 - ml) * 1e-6 / (Math.PI * 0.025 * 0.025), 0], w: 0.0035 };
  const P = W3.frame({ cam, v3: { bench } });
  let s = '', u = '';
  if (t >= S.A(2)) { const [x, y] = bq(P, nx, 0.115, 0); s += `<line x1="${F(x - 60)}" y1="${F(y)}" x2="${F(x + 60)}" y2="${F(y)}" stroke="${Q3.vol}" stroke-width="8" opacity="${S.P(2, 0.05, 0.2).toFixed(2)}"/>`;
    u += labQ(x, y - 260, 'লম্বা গ্লাসে পানি বেশি?', Q3.vol, S.P(2, 0.5, 0.65), 56); }
  return { gl: true, svg: s, ui: u };
});
