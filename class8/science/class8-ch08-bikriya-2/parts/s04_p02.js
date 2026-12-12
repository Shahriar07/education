/* ৪খ: in fact: heat melts the wax; a little runs down; most climbs the wick, turns to vapour and burns in oxygen. Yellow drops rise
   up the wick and vanish in the flame (green tick); heat and light. Close side view at the wick. */
part('s04_p02', { scene: 4, label: '৪খ', title: "আসলে মোমের দহন",
  screen: "সলতের পাশে জুম: গলা মোম গা বেয়ে একটু নামে; বেশিরভাগ হলুদ বিন্দু হয়ে সলতে বেয়ে উঠে বাষ্প হয়ে শিখায় মিলিয়ে যায়। লেবেল একে একে: 'গলা মোম সলতে বেয়ে ওঠে', 'বাষ্প হয়', 'অক্সিজেনে দহন: তাপ ও আলো'; সবুজ টিক 'আসলে'।" }, [
  { c: "আসলে তাপে মোম গলে। অল্প একটু গা বেয়ে নিচে পড়ে।" },
  { c: "কিন্তু বেশিরভাগ গলা মোম সলতে বেয়ে উপরে ওঠে, আর তাপে বাষ্প হয়ে যায়।" },
  { c: "সেই বাষ্প বাতাসের অক্সিজেনে পুড়ে তাপ আর আলো দেয়। মোমবাতি জ্বলা তাই একটা দহন বিক্রিয়া।" }
], function (t, S) {
  let s = '', u = '';
  const P = W3.frame({ cam: CV88.vroom([0.1, 0.9, -0.22], [0.0, 0.83, -0.5], 26), v88: { vroom: { h: 0.09, lit: true, t, drips: 0.4, vapour: t >= S.A(1) ? 1 : 0, shelf: false, amb: 0.4 } } });
  const lbl = (i, txt, k, y) => u += labK(1460, y, txt, k, S.P(i, 0.2, 0.35) * (t >= S.A(i + 1) && i < 2 ? 0.85 : 1), 44);
  lbl(0, 'অল্প গা বেয়ে পড়ে', 'r', 760);
  if (t >= S.A(1)) { lbl(1, 'সলতে বেয়ে ওঠে, বাষ্প হয়', 'y', 560); }
  if (t >= S.A(2)) { lbl(2, `অক্সিজেনে দহন: ${cq8('তাপ', 'r')} ও ${cq8('আলো', 'y')}`, 'o', 340); s += tickBig(1460, 160, S.P(2, 0.5, 0.65)); u += labK(1600, 160, 'আসলে', 'g', S.P(2, 0.5, 0.65), 44); }
  return { gl: true, svg: s, ui: u };
});
