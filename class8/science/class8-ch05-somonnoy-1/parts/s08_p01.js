/* ৮ক: নিজে করো: materials and steps of the gravity activity with sprouted chickpeas in a glass, on the study table */
part('s08_p01', { scene: 8, label: '৮ক', first: true, title: "নিজে করো: ছোলার অঙ্কুর",
  screen: "টিল ব্যানার \"নিজে করো\"। পড়ার টেবিলে একটা স্বচ্ছ কাচের গ্লাস, ভেতরে দেয়াল জুড়ে ভেজা সাদা টিস্যু, দেয়াল আর টিস্যুর মাঝে তিনটি অঙ্কুরিত ছোলা, অঙ্কুর পাশের দিকে। ক্যামেরা পাশ থেকে ধাপে ধাপে জুম করে। বাঁয়ে উপকরণের তালিকা, তারপর নম্বর দেওয়া ধাপ। শেষে কার্ডবোর্ডের বাক্স নেমে গ্লাসটা ঢেকে দেয় (অন্ধকার)।" }, [
  { c: "এবার নিজে করো। লাগবে একটা স্বচ্ছ গ্লাস, ভেজা টিস্যু আর তিন-চারটা অঙ্কুরিত ছোলা।" },
  { c: "টিস্যুটা গ্লাসের দেয়াল জুড়ে বিছাও। ছোলাগুলো রাখো দেয়াল আর টিস্যুর মাঝে, অঙ্কুর পাশের দিকে।" },
  { c: "গ্লাসটা ঢেকে অন্ধকারে রাখো, যেন আলো বাঁকের দিক ঠিক করতে না পারে। টিস্যু ভেজা রাখো।" }
], function (t, S) {
  const X = Q85.RM.X, gx = X + 1.45, gz = -1.3;
  const wide = { pos: [gx + 0.15, 1.05, gz + 0.55], look: [gx - 0.1, 0.8, gz], fov: 34, level: true, near: 0.01 }, close = { pos: [gx + 0.04, 0.84, gz + 0.24], look: [gx - 0.05, 0.81, gz], fov: 32, level: true, near: 0.01 };
  const cam = t < S.A(1) ? wide : t < S.A(2) ? W3.mix(wide, close, ease(S.P(1, 0, 0.4))) : W3.mix(close, wide, ease(S.P(2, 0, 0.3)));
  const P = W3.frame({ cam, sun: Q85.SUN_RM, v85: { rm: true, plant: { turn: Math.PI, bend: 1, old: 1, grow: 1 } }, v85b: { cg: { d1: 0.12, cover: t >= S.A(2) ? S.P(2, 0.3, 0.6) : 0 } } });
  let s = '', u = '';
  u += banner2('নিজে করো', S.P(0, 0, 0.12), 1, 110, '✎');
  const M = [['স্বচ্ছ গ্লাস', 'b'], ['ভেজা টিস্যু', 't'], ['অঙ্কুরিত ছোলা', 'o']];
  if (t < S.A(1)) M.forEach(([m, k], i) => { u += prow(270 + i * 120, BN(i + 1), m, k, S.P(0, 0.25 + 0.15 * i, 0.4 + 0.15 * i), 80, 560, 46); });
  const ST = ['টিস্যু গ্লাসের দেয়াল জুড়ে', 'ছোলা দেয়াল আর টিস্যুর মাঝে', 'ঢেকে অন্ধকারে, টিস্যু ভেজা'];
  if (t >= S.A(1)) ST.forEach((m, i) => { const o = i < 2 ? S.P(1, 0.05 + 0.4 * i, 0.2 + 0.4 * i) : (t >= S.A(2) ? S.P(2, 0.05, 0.2) : 0); u += prow(270 + i * 120, BN(i + 1), m, 'w', o, 60, 760, 44); });
  if (t >= S.A(1) && t < S.A(2) && V85B && V85B.cgSeeds) { const sd = V85B.cgSeeds[1], p = sd.pea.getWorldPosition(new THREE.Vector3()), [x, y] = P(p.x, p.y, p.z); u += labK(x + 240, y + 120, 'অঙ্কুর পাশের দিকে', 'o', S.P(1, 0.5, 0.65), 42); }
  return { gl: true, svg: s, ui: u };
});
