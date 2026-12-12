/* ১ক: the opening puzzle. Street cricket in a city lane; the camera is your eyes. Your friend (a labelled eye far up the lane)
   throws the taped tennis ball; it flies on its parabola (BALL852, T = 0.8 s, g = 9.8) and your right hand (3D, cup pose) comes up
   and catches it. Then again, 8 times slower, from the side: "দেখল" at the eye, "ধরল" at the hand. Then the question card. */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "গলিতে ক্রিকেট: বল ধরা",
  screen: "শহরের সরু গলি, দুই পাশে বাড়ি, দূরে ইটের উইকেট। ক্যামেরা তোমার চোখ। দূরে বন্ধুর জায়গায় একটা চোখ, লেবেল 'বন্ধু'। টেপ মোড়ানো টেনিস বল বাঁকা পথে উড়ে আসে, তোমার হাত উঠে বলটা ধরে। তারপর একই চোখে 'ধীরগতি': বলের পথ হলুদ বিন্দুরেখা, তোমার চোখে 'দেখল', হাতে 'ধরল'। শেষে প্রশ্ন-কার্ড।" }, [
  { c: "ধরো, বিকেলে গলিতে ক্রিকেট খেলছ। বন্ধু তোমার দিকে টেপ মোড়ানো টেনিস বলটা ছুড়ল।" },
  { c: "বলটা বাঁকা পথে উড়ে আসছে। চোখের পলকে তোমার হাত উঠে বলটা ধরে ফেলল।" },
  { c: "এবার ধীরে দেখি। প্রথমে তোমার চোখ বলটা দেখল। তারপর তোমার হাত বলটা ধরল।" },
  { c: "চোখ দেখল, হাত ধরল। চোখ থেকে হাতে খবরটা গেল কীভাবে, এত তাড়াতাড়ি?", d: 9.5 }
], function (t, S) {
  const B = BALL852;
  /* ball time: thrown at the end of sentence 1 (real speed), flies during sentence 2; replayed 8 times slower in sentence 3 */
  let bt, slow = false;
  if (t < S.A(1)) bt = t > S.A(1) - 0.5 ? 0 : -1;
  else if (t < S.A(2)) bt = Math.min(B.T, (t - S.A(1) - 1.2));
  else if (t < S.A(3)) { slow = true; bt = Math.min(B.T, Math.max(0, (t - S.A(2) - 1.0) / 8)); }
  else bt = B.T;
  /* the hand rises from below the frame to the catch point over the last 0.35 s of the flight */
  const hk = ease(cl((bt - (B.T - 0.35)) / 0.35));
  const c = B.p1, at = [c[0] + 0.01, c[1] - 0.06 - 0.5 * (1 - hk), c[2] + 0.07];
  const hands = bt >= B.T - 0.35 ? [{ n: 'cup', at, y: [0, 1, 0.15], z: [0, -0.15, 1] }] : [];
  const cam = CV852.lane();
  const P = W3.frame({ cam, sun: [-8, 30, 12], hands, v852: { lane: { ball: bt < 0 ? 0 : bt } } });
  let s = '', u = '';
  /* the friend: a labelled eye up the lane */
  if (t < S.A(3)) { const f = placed(P, B.p0[0], B.p0[1] + 0.55, B.p0[2] - 0.2, B.p0[1], 'বন্ধু', S.P(0, 0.25, 0.4)); s += f.svg; u += f.ui; }
  if (slow) {
    /* the path, drawn up to where the ball is, and the two moments */
    const pts = []; for (let i = 0; i <= 40; i++) pts.push(B.at(B.T * i / 40 * Math.min(1, bt / B.T + 0.001)));
    s += path3(P, pts, '#FFC83D', 7, '3 14', 1);
    u += labK(960, 200, 'ধীরগতি', 'y', S.P(2, 0, 0.1), 46);
    const [hx, hy] = P(...at);
    u += labK(560, 260, 'চোখ: দেখল', 'b', S.P(2, 0.3, 0.4), 50);
    if (bt >= B.T - 0.01) u += labK(cl(hx - 330, 200, 1700), cl(hy - 60, 300, 840), 'হাত: ধরল', 'p', 1, 46);
  }
  if (t >= S.A(3)) u += card(`<div style="font-size:60px">চোখ দেখল, হাত ধরল।<br>চোখ থেকে হাতে খবরটা গেল কীভাবে,<br>এত তাড়াতাড়ি?</div>`, S.P(3, 0, 0.1), 1, 300, 1400, 60);
  return { gl: true, svg: s, ui: u };
});
