/* ১ক: hook, part 1. A dark study room in a city flat during load-shedding. A torch lies on the desk and shines on a small
   mirror standing at 45° to the beam: the light turns and makes a bright round spot on the back wall.
   Mirror normal n = (cos 225°, 0, sin 225°): the beam (+x) turns to -z (r = d - 2 (d.n) n); the wall is 0.65 m behind the
   mirror; spot radius = (0.37 + 0.65) × tan 7° (the torch's half-angle, as in video 1). */
const TOR1 = { x: -0.35, z: -1.35 }, MIR1 = { x: 0.15, z: -1.35, yaw: 225 };
const CAM1 = () => ({ pos: [ST.X + 0.0, 1.15, -0.35], look: [ST.X - 0.02, 0.84, -1.55], fov: 52 });
function hookScene(t, on, paper) {
  const y = ST.top + 0.026, lens = [ST.X + TOR1.x + 0.13, y, TOR1.z], M = [ST.X + MIR1.x, y, MIR1.z], W = [ST.X + MIR1.x, y, -2.0 + 0.004];
  const rays = []; if (on > 0.5) { rays.push({ a: lens, b: M, r: 0.003, head: false }); if (!paper) rays.push({ a: M, b: W, r: 0.003, head: false }); }
  const spotR = (0.37 + 0.65) * Math.tan(7 * Math.PI / 180);
  const st = { night: true, bulb: 0, desk: false, torch: { x: TOR1.x, z: TOR1.z, yaw: 0, on }, mirror: paper ? undefined : MIR1, paper: paper ? Object.assign({ glow: on }, MIR1) : undefined,
    /* the mirror sends the beam to one spot; the paper scatters it everywhere, so the wall gets only a faint wide glow */
    spot: on > 0.5 ? (paper ? { p: [W[0], W[1] + 0.12, W[2]], n: [0, 0, 1], r: 0.55, o: 0.16 } : { p: [W[0], W[1] + 0.04, W[2]], n: [0, 0, 1], r: spotR }) : undefined };
  const P = W3.frame({ cam: CAM1(), t, dim: 1, bg: 'night', st, rays });
  return { P, M, W };
}
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "হুক: আয়নায় টর্চের আলো",
  screen: "3D শহরের ফ্ল্যাটে পড়ার ঘর, রাত, লোডশেডিং, ঘর অন্ধকার। টেবিলে শোয়ানো টর্চ জ্বলে ওঠে; আলো টেবিলে খাড়া রাখা ছোট আয়নায় পড়ে বেঁকে যায় আর পেছনের দেয়ালে উজ্জ্বল গোল দাগ ফেলে।" }, [
  { c: "ধরো, লোডশেডিংয়ের রাত। ঘর একদম অন্ধকার।" },
  { c: "টেবিলে একটা টর্চ, বা মোবাইলের ফ্ল্যাশলাইট জ্বালালে। সামনে একটা ছোট আয়না।" },
  { c: "আলোটা আয়নায় পড়তেই দেয়ালে একটা উজ্জ্বল গোল দাগ!" }
], function (t, S) {
  const on = ease(S.P(1, 0.2, 0.35)), { P, M, W } = hookScene(t, on, false);
  let s = `<rect width="1920" height="1080" fill="#000" opacity="0.3"/>`, u = '';
  const [mx, my] = P(...M); u += lab(mx + 40, my + 110, 'আয়না', 'name', S.P(1, 0.5, 0.65));
  const [wx, wy] = P(...W); u += lab(wx, wy - 150, 'দেয়ালে উজ্জ্বল দাগ', 'move', S.P(2, 0.45, 0.6));
  return { gl: true, svg: s, ui: u };
});
