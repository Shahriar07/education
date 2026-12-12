/* ৪খ: the right way with the same picture: the message turns in the cord at once and goes out to the muscle (short path, green tick);
   at the same time another dot goes up to the brain: the pain is known a little later */
part('s04_p02', { scene: 4, label: '৪খ', last: true, title: "আসলে: মেরুরজ্জুতেই মোড়",
  screen: "একই ছবি। নীল বিন্দু আঙুল থেকে মেরুরজ্জুতে, সেখানেই হলুদ মোড় নিয়ে গোলাপি পথে পেশিতে; ছোট পথ, পেশি সংকুচিত, সবুজ টিক, লেবেল 'ছোট পথ: হাত সরে সঙ্গে সঙ্গে'। একই সময়ে একটা নীল বিন্দু উপরে মস্তিষ্কে যায়, লেবেল 'ব্যথা টের পাও পরে'।" }, [
  { c: "আসলে ঘটনা ঠিক উল্টো। খবর মেরুরজ্জুতেই মোড় নেয়, আজ্ঞাবাহী স্নায়ু ধরে পেশিতে যায়।" },
  { c: "পথ ছোট, তাই হাত সরে সঙ্গে সঙ্গে।" },
  { c: "একই সময়ে খবরটা মস্তিষ্কেও পৌঁছায়। তাই ব্যথাটা টের পাও একটু পরে।" }
], function (t, S) {
  let s = bg2() + misPic(1), u = '';
  u += labK(380, 440, 'আঙুলে সুই', 'w', 1, 44) + labK(380, 880, 'হাতের পেশি', 'r', 1, 44) + labK(1650, 205, 'মস্তিষ্ক', 'cer', 1, 44);
  const a = MPATH.sensIn(), tr = MPATH.turn(), m = MPATH.motOut();
  const k = S.P(0, 0.15, 0.85), La = lenOf(a), Lt = lenOf(tr), Lm = lenOf(m), L = La + Lt + Lm, f1 = La / L, f2 = (La + Lt) / L;
  s += pathTo(a, cl(k / f1), NC('sens'), 10, 1) + pathTo(tr, cl((k - f1) / (f2 - f1)), NC('syn'), 10, 1) + pathTo(m, cl((k - f2) / (1 - f2)), NC('mot'), 10, 1);
  if (k > 0 && k < f1) s += runDot(a, k / f1, NC('sens')); else if (k < f2) s += runDot(tr, (k - f1) / (f2 - f1), NC('syn')); else if (k < 1) s += runDot(m, (k - f2) / (1 - f2), NC('mot'));
  if (t >= S.A(1)) { u += labK(870, 860, 'ছোট পথ: হাত সরে সঙ্গে সঙ্গে', 'g', S.P(1, 0.05, 0.2), 46); s += tickBig(870, 700, S.P(1, 0.3, 0.5)); }
  if (t >= S.A(2)) { const up = MPATH.upBrain(); s += pathTo(up, S.P(2, 0.1, 0.6), NC('sens'), 8, 0.8, '14 12'); s += runDot(up, S.P(2, 0.1, 0.6), NC('sens'));
    u += labK(1100, 300, 'ব্যথা টের পাও পরে', 'sens', S.P(2, 0.55, 0.7), 46); }
  return { svg: s, ui: u };
});
