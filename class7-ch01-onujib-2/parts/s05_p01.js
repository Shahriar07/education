/* ৫ক: a drop of pond water in the school lab, the microscope, then what the eye sees: a small thing that keeps changing shape: অ্যামিবা */
const amoLobesAt = t => AMO_LOBES.map(([a, h, w], i) => [a + 0.12 * Math.sin(t * 0.35 + i), h * (0.75 + 0.35 * Math.sin(t * 0.5 + i * 1.7)), w]);
part('s05_p01', { scene: 5, label: '৫ক', first: true, title: "অণুবীক্ষণে পুকুরের পানি: অ্যামিবা",
  screen: "স্কুলের বিজ্ঞানাগার, স্লাইডে পুকুরের পানির ফোঁটা। ক্যামেরা অণুবীক্ষণ যন্ত্রের চারপাশে আধা ঘুরে আইপিসের ওপরে ওঠে। তারপর অণুবীক্ষণের গোল দৃশ্য: হালকা নীল একটি এককোষী জীব, যার দেহের কিনারা বারবার আকার বদলায়। প্রশ্ন-কার্ড। টার্ম কার্ড অ্যামিবা / Amoeba। \"আকার অনুযায়ী নয়\"।" }, [
  { c: "আবার স্কুলের বিজ্ঞানাগারে চলো। স্লাইডে পুকুরের পানির এক ফোঁটা রাখা আছে।" },
  { c: "অণুবীক্ষণে চোখ রাখো। কী দেখছ?", d: 6.5 },
  { c: "ছোট্ট একটা জিনিস! এর আকার বারবার বদলাচ্ছে।" },
  { c: "এটা এককোষী একটা জীবের ছবি। এর নাম অ্যামিবা।" },
  { c: "এর কোনো নির্দিষ্ট আকার নেই।" }
], function (t, S) {
  let u = '', s = '';
  if (t < S.A(1) + 2.2) {
    let cam;
    if (t < S.A(1)) cam = S.P(0) < 0.2 ? W3.mix(CV71.lBench(0), CV71.lOrbit(-0.9), ease(S.P(0, 0, 0.2))) : CV71.lOrbit(-0.9 + 1.5 * ease(S.P(0, 0.2, 1)));
    else cam = W3.mix(CV71.lOrbit(0.6), CV71.lEye(0.05), ease(cl((t - S.A(1)) / 2.2)));
    const P = W3.frame({ cam, v71: { lab: { drop: true } } });
    if (t < S.A(1)) { const [x, y] = P(M2.X + M2.MX, M2.TY + M2.STAGE, M2.MZ); u += labK(x + 250, y - 40, 'পুকুরের পানির ফোঁটা', 'g', S.P(0, 0.3, 0.42), 44); }
  }
  if (t >= S.A(1) + 1.6) {
    const o = cl((t - S.A(1) - 1.6) / 0.6), R = 215;
    const fig = amoebaFig(960 + 40 * Math.sin(t * 0.2), 520 + 20 * Math.cos(t * 0.25), R, { lobes: amoLobesAt(t), t, cv: 0.5 + 0.5 * Math.sin(t * 1.4) });
    s += defs71() + eyeView(400, fig.s, o);
    u += notScale(1440, 900, o);
    if (t >= S.A(2) && t < S.A(3)) u += card('আকার বদলাচ্ছে!', S.P(2, 0.35, 0.5), 1, 130, 700, 56);
  }
  if (t >= S.A(3)) u += termK('অ্যামিবা', 'Amoeba', S.P(3, 0.45, 0.65), 1, 1500, 300);
  if (t >= S.A(4)) u += labK(420, 300, 'নির্দিষ্ট আকার নেই', 'amo', S.P(4, 0.3, 0.45), 48);
  return { gl: t < S.A(1) + 2.3, svg: s, ui: u };
});
