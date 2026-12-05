/* ৩ক: which takes more space? geometry box or science book; one brick or two. Then the book's definition of আয়তন */
part('s03_p01', { scene: 3, label: '৩ক', first: true, title: "কোনটা বেশি জায়গা নেয়?",
  screen: "বিজ্ঞানের টেবিলে জ্যামিতি বাক্স আর বিজ্ঞান বই; ক্যামেরা বাঁ থেকে ডানে। প্রশ্ন-কার্ড। তারপর একটা ইট, পাশে আরেকটা ইট এসে বসে; জুম ইন। টার্ম কার্ড আয়তন / Volume, বইয়ের সংজ্ঞার কার্ড।" }, [
  { c: "স্কুলব্যাগে থাকে জ্যামিতি বাক্স আর বিজ্ঞান বই। কোনটা বেশি জায়গা নেয়?", d: 7.0 },
  { c: "বইটা বেশি জায়গা নেয়। আবার একটা ইটের চেয়ে দুটো ইট বেশি জায়গা নেয়।" },
  { c: "কোনো বস্তু যে জায়গা দখল করে, তাকে ঐ বস্তুর আয়তন বলে।" }
], function (t, S) {
  const pan = x => CV3.orbit(x, -0.02, 0, 0.62, 0.3, 0.02, 34);
  let cam;
  if (t < S.A(1)) cam = W3.mix(pan(-0.32), pan(0.0), ease(S.P(0, 0.1, 0.8)));
  else cam = W3.mix(pan(0.0), CV3.orbit(0.52, -0.02, -0.35, 0.62, 0.26, 0.03, 34), ease(S.P(1, 0.15, 0.6)));
  const two = t < S.A(1) ? null : S.P(1, 0.5, 0.75);
  const bench = { geo: { x: -0.32, z: -0.02, rot: 0.15 }, sci: { x: -0.02, z: -0.02, rot: -0.1 }, brick: { x: 0.42, z: -0.02, rot: 0.05 } };
  if (two !== null && two > 0) bench.brick2 = { x: 0.68, z: -0.02, y: 0.12 * (1 - ease(two)), rot: 0.05 };
  const P = W3.frame({ cam, v3: { bench } });
  let s = '', u = '';
  if (t < S.A(1) + 0.6) u += card('জ্যামিতি বাক্স না বিজ্ঞান বই: কোনটা বেশি জায়গা নেয়?', S.P(0, 0.35, 0.5), 1 - S.P(1, 0, 0.12), 130, 1400, 56);
  if (t >= S.A(1)) { const [x, y] = bq(P, -0.02, 0.06, -0.02); u += labQ(x, y - 60, 'বেশি জায়গা', Q3.vol, S.P(1, 0.05, 0.2) * (1 - S.P(2, 0, 0.1)), 48); }
  if (t >= S.A(2)) { u += termCard('আয়তন', 'Volume', S.P(2, 0.05, 0.25), 1, 960, 400);
    u += `<div class="abs" style="left:310px;width:1300px;top:610px;opacity:${S.P(2, 0.3, 0.45).toFixed(2)}"><div class="qcard" style="font-size:50px">${cq('কোনো বস্তু যে জায়গা দখল করে, তাকে ঐ বস্তুর আয়তন বলে।', '#3F2E8C')}</div></div>`; }
  return { gl: true, svg: s, ui: u };
});
