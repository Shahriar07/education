/* ২ক: how do we know that what the eye cannot see is there? The school lab, the microscope, a drop of pond water on a slide */
part('s02_p01', { scene: 2, label: '২ক', first: true, title: "বিজ্ঞানাগারে অণুবীক্ষণ যন্ত্র",
  screen: "স্কুলের বিজ্ঞানাগার। ক্যামেরা টেবিল ধরে বাঁ থেকে ডানে: পুকুরের পানির বোতল, অণুবীক্ষণ যন্ত্র, স্লাইডের বাক্স। তারপর অণুবীক্ষণ যন্ত্রের চারপাশে আধা পাক। ড্রপার বোতল থেকে এক ফোঁটা পানি এনে মঞ্চের স্লাইডে রাখে।" }, [
  { c: "যা চোখে দেখা যায় না, তা যে আছে, আমরা কীভাবে জানব?", d: 6.0 },
  { c: "এসো, স্কুলের বিজ্ঞানাগারে যাই। টেবিলে একটা অণুবীক্ষণ যন্ত্র।" },
  { c: "এটা খুব ছোট জিনিসকে অনেক বড় করে দেখায়।" },
  { c: "ড্রপার দিয়ে পুকুরের পানির এক ফোঁটা কাচের স্লাইডে রাখো।" }
], function (t, S) {
  let cam;
  if (t < S.A(2)) cam = CV71.lBench(-0.55 + 0.6 * ease(S.P(0, 0, 1) * 0.5 + S.P(1, 0, 1) * 0.5));
  else if (t < S.A(3)) cam = S.P(2) < 0.25 ? W3.mix(CV71.lBench(0.05), CV71.lOrbit(-0.9), ease(S.P(2, 0, 0.25))) : CV71.lOrbit(-0.9 + 1.5 * ease(S.P(2, 0.25, 1)));   /* half an orbit round the microscope */
  else cam = W3.mix(CV71.lOrbit(0.6), CV71.lOrbit(0.35, 0.42, 0.3), ease(S.P(3, 0, 0.3)));
  /* the dropper: from the bottle mouth up, over to the stage, down, the drop falls */
  const B = [-0.45, 0.24, 0.05], T0 = [M2.MX, M2.STAGE + 0.07, M2.MZ - M2.TZ];
  let dropper = null, hang = false, fall = 0, drop = false;
  if (t >= S.A(3)) { const u = S.P(3, 0, 0.75);
    if (u < 0.15) dropper = [B[0], B[1] - 0.12 * (1 - u / 0.15), B[2]];
    else if (u < 0.7) { const k = ease((u - 0.15) / 0.55); dropper = [B[0] + (T0[0] - B[0]) * k, B[1] + (T0[1] - B[1]) * k + 0.08 * Math.sin(Math.PI * k), B[2] + (T0[2] - B[2]) * k]; hang = true; }
    else { dropper = T0; const f = (u - 0.7) / 0.3; hang = f < 0.9; fall = 0.064 * f * f; drop = f >= 0.9; }
    if (S.P(3) >= 0.75) { dropper = [T0[0], T0[1] + 0.1 * ease(S.P(3, 0.75, 1)), T0[2]]; hang = false; drop = true; } }
  const P = W3.frame({ cam, v71: { lab: { drop, dropper, hang, fall } } });
  let u = '';
  if (t >= S.A(1)) { const [x, y] = P(M2.X + M2.MX, M2.TY + M2.EYE + 0.06, M2.MZ); u += labK(x, y - 30, 'অণুবীক্ষণ যন্ত্র', 'w', S.P(1, 0.4, 0.55) * (1 - S.P(3, 0, 0.1)), 44); }
  if (t >= S.A(3)) { const [x, y] = P(M2.X + M2.MX + 0.06, M2.TY + M2.STAGE, M2.MZ + 0.05); u += labK(x + 230, y - 60, 'কাচের স্লাইড', 'b', S.P(3, 0.75, 0.9), 44); const [bx, by] = P(M2.X - 0.45, M2.TY + 0.22, M2.TZ + 0.05); u += labK(bx, by - 50, 'পুকুরের পানি', 'g', S.P(3, 0, 0.12) * (1 - S.P(3, 0.6, 0.7)), 44); }
  return { gl: true, ui: u };
});
