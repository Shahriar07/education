/* ১ক: the opening puzzle */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "ধাঁধা: শরবত আর চা",
  screen: "খাবার টেবিলে শরবতের গ্লাস আর চায়ের কাপ। চামচ থেকে চিনি শরবতে পড়ে তলায় জমে থাকে; চায়ের ওপর পড়া চিনি মিলিয়ে যায়। প্রশ্ন-কার্ড।" }, [
  { c: "ধরো, তুমি এক গ্লাস লেবুর শরবত বানালে। চামচে করে এক চামচ চিনি দিলে।" },
  { c: "কিন্তু চিনিটা গ্লাসের তলায় সাদা হয়ে জমে রইল।" },
  { c: "পাশে চায়ের কাপে একই চামচ চিনি দিতেই মিলিয়ে গেল।" },
  { c: "একই চিনি। শরবতে জমে থাকে, চায়ে মিলিয়ে যায়। কেন?", d: 6.5 }
], function (t, S) {
  /* table positions (m, from the table centre): sherbet glass x -0.11, tea cup x +0.12, sugar bowl behind them.
     The spoon (pivot = tip of its bowl, bowl centre 0.019 m along it) carries one heap from the bowl, tips it, and the grains fall. */
  const GX = -0.11, CX = 0.12, BX = 0.0, BZ = -0.16, GH = 0.105;
  const mv1 = ease(S.P(0, 0.15, 0.45)), tip1 = ease(S.P(0, 0.5, 0.65)), fall1 = S.P(0, 0.55, 0.9);
  const mv2 = ease(S.P(2, 0.0, 0.3)), tip2 = ease(S.P(2, 0.32, 0.45)), fall2 = S.P(2, 0.36, 0.6), melt = S.P(2, 0.55, 0.95);
  let sp;
  const lerp = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const atBowl = [BX - 0.019, 0.06, BZ], overGlass = [GX - 0.019, 0.17, 0], overCup = [CX - 0.019, 0.11, 0];
  if (t < S.A(2)) sp = { at: lerp(atBowl, overGlass, mv1), tilt: 1.25 * tip1, yaw: 0, heap: 1 - cl(fall1 * 1.4) };
  else sp = { at: lerp(lerp(overGlass, atBowl, cl(mv2 * 2)), overCup, cl(mv2 * 2 - 1)), tilt: 1.25 * tip2, yaw: 0, heap: mv2 < 0.5 ? 1 - cl(mv2 * 2) * 0 : 1 - cl(fall2 * 1.4) };
  if (t >= S.A(2) && mv2 < 0.5) sp.heap = cl(mv2 * 2);                         // refilled at the bowl
  const pour = t < S.A(2) ? (fall1 > 0 && fall1 < 1 ? { a: [GX, 0.165, 0], b: [GX, 0.02, 0], p: fall1 } : null)
                          : (fall2 > 0 && fall2 < 1 ? { a: [CX, 0.105, 0], b: [CX, 0.056, 0], p: fall2 } : null);
  const sugarG = t < S.A(2) ? cl(fall1 * 1.2) : 1, sugarC = t < S.A(2) ? undefined : cl(fall2 * 1.3) * (1 - ease(melt));
  const near = t < S.A(1) ? 0 : t < S.A(2) ? ease(S.P(1, 0, 0.35)) : 1 - ease(S.P(2, 0, 0.25));
  const cam = near > 0 ? W3.mix(C1.table(0.0), C1.glass(GX), near) : C1.table(0.0);
  const P = W3.frame({ cam, k1: { glasses: [{ x: GX, z: 0, h: GH, sugar: sugarG }], cup: { x: CX, z: 0, sugar: sugarC, rot: -0.4 }, bowl: { x: BX, z: BZ }, spoon: sp, pour } });
  let s = '', u = '';
  const [cx, cy] = kp(P, CX, 0.07, 0);
  s += steam(cx, cy, t, near < 0.5 ? 1 : 0);
  const [gx, gy] = kp(P, GX, 0.0, 0.04), [gtx, gty] = kp(P, GX, 0.15, 0);
  u += lab(gx - 150, gy - 120, 'শরবত', 'name', S.P(0, 0.05, 0.15) * (1 - near));
  u += lab(cx, cy - 150, 'চা', 'name', S.P(0, 0.1, 0.2) * (1 - near));
  if (t >= S.A(1) && t < S.A(2)) u += lab(gx, gy + 60, 'তলায় জমে থাকা চিনি', 'move', S.P(1, 0.35, 0.5));
  if (t >= S.A(3)) u += card('একই চিনি। শরবতে জমে থাকে, চায়ে মিলিয়ে যায়। <span style="color:#c0392b">কেন?</span>', S.P(3, 0.05, 0.2), 1, 150, 1400, 64);
  return { gl: true, svg: s, ui: u };
});
