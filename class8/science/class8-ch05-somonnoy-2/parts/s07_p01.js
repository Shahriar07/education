/* ৭ক: around us, village: walking a bamboo সাঁকো over a canal (your eyes; the camera sways a little and never falls). Instead of the
   plan's paddy ridge, since a crop field may not be drawn (rule 04). Tag: সেরিবেলাম: ভারসাম্য, with a small brain picture. */
part('s07_p01', { scene: 7, label: '৭ক', first: true, title: "সাঁকো পার হওয়া",
  screen: "গ্রামের খাল, বাঁশের সাঁকো; প্রথমে পাশ থেকে পুরো সাঁকো, তারপর তোমার চোখে সাঁকো ধরে হাঁটা, ক্যামেরা একটু দোলে। ডানে উপরে প্যানেলে মস্তিষ্কের ছবি, সেরিবেলাম বেগুনিতে জ্বলে; ট্যাগ 'সেরিবেলাম: ভারসাম্য'।" }, [
  { c: "গ্রামে খালের উপর বাঁশের সাঁকো। তুমি সাবধানে পার হচ্ছ।" },
  { c: "সাঁকো দোলে, তবু তুমি পড়ে যাও না। শরীরের ভারসাম্য রাখে লঘুমস্তিষ্কের সেরিবেলাম।" }
], function (t, S) {
  let s = '', u = '';
  const k = ease(S.P(0, 0.1, 0.55));
  const walk = Math.max(0, t - S.A(0) - 3) * 0.3;
  const cam = k < 1 ? W3.mix(CV852.bridgeSide(), CV852.bridge(0, t), k) : CV852.bridge(walk, t);
  W3.frame({ cam, sun: [-14, 30, 18], v852: { canal: true } });
  if (t >= S.A(1)) { s += panelNv(1380, 150, 470, 380, S.P(1, 0, 0.15)) + brainSide(1615, 360, 0.72, S.P(1, 0, 0.15), { cbl: S.P(1, 0.3, 0.5) }, 1);
    u += labK(1615, 600, 'সেরিবেলাম: ভারসাম্য', 'v', S.P(1, 0.45, 0.6), 48); }
  return { gl: true, svg: s, ui: u };
});
