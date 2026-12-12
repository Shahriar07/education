/* ৩ক: what is the brain made of? From the model on the bench the camera moves to the class 7 microscope beside it and down its eyepiece;
   then the round field: a coloured picture of a neuron ("এটা একটা স্নায়ুকোষের ছবি", rule 04). The book's definition; the longest cell. */
part('s03_p01', { scene: 3, label: '৩ক', first: true, title: "মস্তিষ্ক কী দিয়ে তৈরি?",
  screen: "প্রশ্ন-কার্ড: মস্তিষ্ক কী দিয়ে তৈরি? থামা। ল্যাবের বেঞ্চে মডেলের পাশে মাইক্রোস্কোপ; ক্যামেরা আইপিসে নেমে যায়। তারপর গোল ক্ষেত্রে একটা নিউরনের রঙিন ছবি, লেবেল 'স্নায়ুকোষের ছবি'। সংজ্ঞা: নিউরন স্নায়ুতন্ত্রের গাঠনিক ও কার্যকরী একক। টার্ম কার্ড নিউরন / Neuron। শেষে হলুদ লেবেল: দেহের সবচেয়ে লম্বা কোষ।" }, [
  { c: "এবার প্রশ্ন: মস্তিষ্ক কী দিয়ে তৈরি?", d: 5 },
  { c: "মস্তিষ্ক তৈরি অসংখ্য স্নায়ুকোষ দিয়ে। মাইক্রোস্কোপে দেখো, এটা একটা স্নায়ুকোষের ছবি।" },
  { c: "স্নায়ুকোষকে বলে নিউরন। নিউরন স্নায়ুতন্ত্রের গাঠনিক ও কার্যকরী একক।" },
  { c: "নিউরন আমাদের দেহের সবচেয়ে লম্বা কোষ।" }
], function (t, S) {
  let s = '', u = '';
  const zk = t < S.A(1) ? 0 : ease(S.P(1, 0, 0.45));
  if (zk < 1) {
    const a = CV852.bench(), b = CV71.lOrbit(0.35, 0.6, 0.45), c = CV71.lEye(0.16);
    const cam = zk < 0.5 ? W3.mix(a, b, ease(zk * 2)) : W3.mix(b, c, ease(zk * 2 - 1));
    W3.frame({ cam, sun: [-6, 20, 14], v71: { lab: {} }, v852: { cns: { cap: 0 } } });
    if (t < S.A(1)) u += card(`<div style="font-size:62px">মস্তিষ্ক কী দিয়ে তৈরি?</div>`, S.P(0, 0, 0.12), 1, 200, 1100, 62);
    return { gl: true, svg: s, ui: u };
  }
  s += bg2();
  const R = 360, cx = t >= S.A(2) ? 640 : 960, cy = 560;
  s += scopeField(cx, cy, R, neuronV(cx - 10, cy - 210, 0.62, 1, {}, 560), 1);
  u += labK(cx, cy - R - 60, 'স্নায়ুকোষের ছবি', 'w', S.P(1, 0.5, 0.6), 44);
  if (t >= S.A(2)) { u += defBox(300, 'সংজ্ঞা', [['স্নায়ুতন্ত্রের', '', 1], ['গাঠনিক ও কার্যকরী একককে', 'syn', S.P(2, 0.3, 0.5)], ['স্নায়ুকোষ বা <b>নিউরন</b> বলে।', '', S.P(2, 0.5, 0.65)]], S.P(2, 0, 0.15), 760, 50).replace(`left:${(1920 - 760) / 2}px`, 'left:1100px');
    u += termK('নিউরন', 'Neuron', S.P(2, 0.7, 0.82), 1, 1480, 760, 0.85); }
  if (t >= S.A(3)) u += labK(1480, 930, 'দেহের সবচেয়ে লম্বা কোষ', 'y', S.P(3, 0.1, 0.25), 48);
  return { svg: s, ui: u };
});
