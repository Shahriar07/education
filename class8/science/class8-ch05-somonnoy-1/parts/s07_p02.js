/* ৭খ: a green mango holds on its branch (auxin: delays fruit drop); a village banana stall where bananas ripen (ethylene) */
part('s07_p02', { scene: 7, label: '৭খ', title: "ফল ধরে রাখা, ফল পাকানো",
  screen: "গ্রামের উঠানে উপর থেকে ঝুলে আসা আমের ডালে কাঁচা সবুজ আম, বাতাসে একটু দোলে কিন্তু ঝরে না; লেবেল \"অক্সিন: ফল ঝরা দেরি\"। ক্যামেরা প্যান করে বাজারের কলার দোকানে: বাঁশের খুঁটি, টিনের চাল, \"কলা\" লেখা সাইনবোর্ড, কাউন্টারে আর দড়িতে ঝোলানো হলুদ পাকা কলা; লেবেল \"ইথিলিন: ফল পাকা\"।" }, [
  { c: "ডালে কাঁচা আম ধরে আছে, বাতাসে দোলে কিন্তু ঝরে না।" },
  { c: "অক্সিন কাঁচা ফলকে অসময়ে ঝরে পড়তে দেয় না।" },
  { c: "আর কলার দোকানে কাঁচা কলা পাকে ইথিলিনের কারণে।" }
], function (t, S) {
  const br = CV85B.vil([4.0, 1.6, 7.4], [5.2, 1.9, 1], 50);
  if (!V85B) W3.frame({ cam: br, v85b: { branch: { ripe: false } } });   /* build the world first, so the mango's place is known */
  const m0 = [V85B.mg0.x + 4, V85B.mg0.y - 0.7, V85B.mg0.z + 1], mg = CV85B.vil([m0[0] + 0.45, m0[1] - 0.35, m0[2] + 1.3], [m0[0], m0[1] - 0.05, m0[2]], 36), st = CV85B.vil([20 + 0.15, 1.3, 2 + 1.05], [20, 0.95, 2], 44);
  const cam = t < S.A(1) ? W3.mix(br, mg, ease(S.P(0, 0.2, 0.9))) : t < S.A(2) ? mg : W3.mix(mg, st, ease(S.P(2, 0, 0.5)));
  const P = W3.frame({ cam, v85b: { branch: { ripe: false }, stall: { ripe: 1 } } });
  let s = '', u = '';
  if (t < S.A(2)) { const m = V85B && V85B.mgGreen; if (m) { m.rotation.z = 0.08 * Math.sin(t * 2.2); const p = new THREE.Vector3(); m.getWorldPosition(p); const [mx, my] = P(p.x, p.y, p.z);
      u += labK(mx - 40, my + 150, 'কাঁচা আম', 'g', S.P(0, 0.5, 0.65), 44); if (t >= S.A(1)) u += labK(1400, 230, hw('অক্সিন', 'aux') + ': ফল ঝরা দেরি', 'g', S.P(1, 0.2, 0.35), 48); } }
  else u += labK(1400, 230, 'ইথিলিন: ফল পাকা', 'r', S.P(2, 0.5, 0.65), 48);
  return { gl: true, svg: s, ui: u };
});
