/* ৭খ: around us, city: the first thing in the morning is the bathroom (only its door and a clock at 7; nothing inside, plan); the
   bladder picture fills; a glass of water: the kidney sends waste out with water */
part('s07_p02', { scene: 7, label: '৭খ', title: "সকালে আগে বাথরুম",
  screen: "শহরের ফ্ল্যাট, সকাল; বাথরুমের দরজা একটু খোলা (ভেতরে শুধু নীল টাইল), দেয়ালে ঘড়িতে ৭টা, পাশে ছোট টেবিলে এক গ্লাস পানি। ডানে ছবিতে মূত্রথলি ভরে আছে, লেবেল 'বৃক্ক: মূত্র জমে মূত্রথলিতে'। শেষে গ্লাসে লেবেল 'যথেষ্ট পানি'।" }, [
  { c: "সকালে ঘুম থেকে উঠেই আগে বাথরুমে যেতে হয়। কেন?", d: 3 },
  { c: "সারারাত বৃক্ক রক্ত ছেঁকেছে, মূত্র জমেছে মূত্রথলিতে।" },
  { c: "তাই দিনে যথেষ্ট পানি খাও। বৃক্ক পানির সাথেই বর্জ্য বের করে।" }
], function (t, S) {
  let s = '', u = '';
  const P = W3.frame({ cam: CV853.morn(ease(S.P(0, 0, 1))), sun: [6, 20, 12], v853: { morn: true } });
  const R = Q853.MO, [cx, cy] = P(R.X + 0.55, 1.75, -R.D / 2 + 0.06);
  u += labK(cl(cx, 300, 1600), cl(cy - 140, 200, 800), 'সকাল ৭টা', 'w', S.P(0, 0.2, 0.35), 44);
  if (t >= S.A(1)) { const o = S.P(1, 0, 0.2); s += panelNv(1380, 230, 480, 460, o) + excr853(1620, 320, 0.42, o, { kid: 1, flow: true, fill: 0.85 }, t);
    u += labK(1620, 750, 'বৃক্ক: মূত্র জমে মূত্রথলিতে', 'kid', S.P(1, 0.3, 0.45), 40); }
  if (t >= S.A(2)) { const [gx, gy] = P(R.X + 0.95, 0.9, -R.D / 2 + 0.35); u += labK(cl(gx - 260, 300, 1300), cl(gy - 120, 200, 800), 'যথেষ্ট পানি', 'b', S.P(2, 0.1, 0.25), 46); }
  return { gl: true, svg: s, ui: u };
});
