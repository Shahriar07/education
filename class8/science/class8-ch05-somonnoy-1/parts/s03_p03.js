/* ৩গ: ethylene: green bananas ripen in a city kitchen, the gas shown as faint red wisps; in a village yard yellow leaves and a ripe
   mango fall from a branch (falling computed: the mango s = ½gt², the leaves about 1 m/s swaying) */
part('s03_p03', { scene: 3, label: '৩গ', last: true, title: "ইথিলিন",
  screen: "শহরের ফ্ল্যাটের রান্নাঘর: সাদা টাইলসের দেয়াল, কালো কাউন্টার, গ্যাসের চুলা; স্টিলের থালায় কাঁচা সবুজ কলার ফানা দিনে দিনে হলুদ হয়, দিনের গণনা। কলা থেকে ফিকে লাল গ্যাসের রেখা ওঠে, লেবেল \"ইথিলিন গ্যাস\"। তারপর গ্রামের উঠান, টিনের ঘর: উপর থেকে ঝুলে আসা আমের ডাল থেকে হলুদ পাতা দুলে দুলে আর পাকা আম সোজা ঝরে পড়ে। শেষে টার্ম কার্ড ইথিলিন / Ethylene।" }, [
  { c: "কাঁচা সবুজ কলা ঘরে রেখে দিলে কয়েক দিনে হলুদ হয়ে পাকে।" },
  { c: "কলা থেকে বের হয় একটা গ্যাস, ইথিলিন। ইথিলিন ফল পাকাতে সাহায্য করে।" },
  { c: "গ্রামের উঠানে দেখো, ডালের হলুদ পাতা আর পাকা আম ঝরে পড়ছে। ইথিলিন পাতা, ফুল আর ফল ঝরা ত্বরান্বিত করে।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(2)) {
    const ripe = ease(S.P(0, 0.15, 0.9)), cam = W3.mix(CV85B.kit([0.1, 1.35, 1.1], [0, 0.98, 0], 40), CV85B.kit([0.05, 1.15, 0.5], [0.02, 0.96, 0.02], 34), ease(S.P(0, 0, 0.6)));
    const P = W3.frame({ cam, sun: [-14, 20, 14], v85b: { kit: { ripe: t >= S.A(1) ? 1 : ripe } } });
    if (t < S.A(1)) u += labK(1720, 90, 'দিন ' + BN(1 + Math.floor(3.99 * ripe)), 'y', S.P(0, 0.12, 0.17), 50);
    if (t >= S.A(1)) { const o = S.P(1, 0.05, 0.25);
      for (let i = 0; i < 4; i++) { const x0 = Q85B.KIT - 0.06 + 0.05 * i, ph = t * 0.6 + i * 0.37, pts = []; for (let k = 0; k <= 16; k++) { const h = k / 16 * 0.22; pts.push([x0 + 0.02 * Math.sin(ph * 4 + k * 0.7), 0.97 + h, 0.02 + 0.015 * Math.cos(ph * 3 + k)]); }
        s += path3(P, pts, '#FF6B5E', 6, '4 14', o * 0.85); }
      const [gx, gy] = P(Q85B.KIT + 0.02, 1.2, 0.02); u += labK(gx + 220, gy - 20, 'ইথিলিন গ্যাস', 'r', o, 46); }
  } else {
    const tf = Math.max(0, t - S.A(2) - 1.2);
    const cam = W3.mix(CV85B.vil([4.0, 1.6, 7.4], [5.2, 1.9, 1], 50), CV85B.vil([4.3, 1.5, 6.6], [5.3, 1.75, 1], 52), ease(S.P(2, 0, 1)));
    const P = W3.frame({ cam, v85b: { branch: { ripe: true, drop: true, fall: tf } } });
    if (tf > 0.8) { const m0 = V85B.mg0, [mx, my] = P(Q85B.VIL + 4 + m0.x, 0.25, 1 + m0.z); u += labK(mx + 200, Math.min(my - 60, 840), "পাকা আম", "o", S.P(2, 0.2, 0.3), 44); }
    u += labK(1500, 240, 'ঝরা ত্বরান্বিত', 'r', S.P(2, 0.55, 0.65), 46);
    u += termK('ইথিলিন', 'Ethylene', S.P(2, 0.75, 0.85), 1, 700, 300, 0.85);
  }
  return { gl: true, svg: s, ui: u };
});
