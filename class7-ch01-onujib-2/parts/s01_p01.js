/* ১ক: the opening, part 1. The rainy season: wet bread put in a box and forgotten, old leather sandals under the almirah. */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "বর্ষার ঘর: ভেজা রুটি আর পুরোনো স্যান্ডেল",
  screen: "বর্ষার ঘর: জানালায় টানা বৃষ্টি, জানালার নিচে স্যাঁতসেঁতে দাগ, দেয়ালে শ্রাবণের ক্যালেন্ডার (১ তারিখ)। ক্যামেরা ঘরের পেছনের মাঝখান থেকে পড়ার টেবিলে জুম করে: স্বচ্ছ প্লাস্টিকের বাক্সে ভেজা পাউরুটি, ঢাকনা নেমে আসে। তারপর ক্যামেরা নিচে নেমে আলমারির তলায় এক জোড়া পুরোনো চামড়ার স্যান্ডেল।" }, [
  { c: "ধরো, বর্ষাকাল। কয়েক দিন ধরে টানা বৃষ্টি হচ্ছে।" },
  { c: "এক টুকরা পাউরুটি ভিজে গেল। তুমি সেটা একটা বাক্সে রেখে ঢাকনা দিয়ে ভুলে গেলে।" },
  { c: "আলমারির নিচে পড়ে রইল তোমার পুরোনো চামড়ার স্যান্ডেল।" }
], function (t, S) {
  const lid = t < S.A(1) ? 1 : 1 - ease(S.P(1, 0.55, 0.9));
  const C1 = CV72.rWide(), C2 = CV72.rBox(0.55, 0.32), C3 = CV72.rSandal();
  let cam;
  if (t < S.A(1)) cam = W3.mix(C1, W3.mix(C1, C2, 0.15), ease(S.P(0, 0.3, 1)));
  else if (t < S.A(2)) cam = W3.mix(W3.mix(C1, C2, 0.15), C2, ease(S.P(1, 0, 0.45)));
  else cam = W3.mix(C2, C3, ease(S.P(2, 0, 0.55)));
  const P = W3.frame({ cam, v72: { room: { t, day: 1, mould: 0, lid } } });
  let u = '';
  if (t >= S.A(1) && t < S.A(2)) { const [x, y] = P(N1.X + 0.5, N1.TY + 0.09, N1.TZ + 0.02); u += labK(x, y - 90, 'ভেজা পাউরুটি', 'w', S.P(1, 0.1, 0.2), 46); }
  if (t >= S.A(2)) { const [x, y] = P(N1.X + N1.AX, 0.06, -N1.D / 2 + 0.5); u += labK(x, y - 110, 'চামড়ার স্যান্ডেল', 'w', S.P(2, 0.55, 0.65), 46); }
  return { gl: true, ui: u };
});
