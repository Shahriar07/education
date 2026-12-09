/* ১খ: hook, part 2. The mirror is replaced by a sheet of white paper in the same place: the paper is lit, but there is no
   bright spot on the wall. Then the question card. (Same geometry as ১ক.) */
part('s01_p02', { scene: 1, label: '১খ', title: "হুক: কাগজে টর্চের আলো, প্রশ্ন",
  screen: "একই অন্ধকার ঘর। আয়নার জায়গায় একটা সাদা কাগজ খাড়া রাখা। একই টর্চের আলো কাগজে পড়ে: কাগজটা আলোয় উজ্জ্বল, কিন্তু দেয়ালে কোনো দাগ নেই। প্রশ্ন-কার্ড: \"কাগজও তো আলো ফেরায়। তাহলে দেয়ালে দাগ পড়ল না কেন?\"" }, [
  { c: "এবার আয়নার জায়গায় একটা সাদা কাগজ রাখো, আর একই আলো ফেলো।" },
  { c: "কাগজটা ঝলমল করছে। কিন্তু দেয়ালে কোনো দাগ নেই!" },
  { c: "কাগজও তো আলো ফেরায়। তাহলে দেয়ালে দাগ পড়ল না কেন?" },
  { d: 1.6 }
], function (t, S) {
  const { P, M, W } = hookScene(t, 1, true);
  let s = `<rect width="1920" height="1080" fill="#000" opacity="0.3"/>`, u = '';
  const [mx, my] = P(...M); u += lab(mx + 40, my + 110, 'সাদা কাগজ', 'name', S.P(0, 0.4, 0.55) * (1 - S.P(2, 0, 0.15)));
  const [wx, wy] = P(...W); u += lab(wx, wy - 150, 'দাগ নেই', 'name', S.P(1, 0.5, 0.65) * (1 - S.P(2, 0, 0.15)));
  if (t >= S.A(2)) u += card('কাগজও তো আলো ফেরায়।<br>তাহলে দেয়ালে দাগ পড়ল না কেন?', S.P(2, 0.05, 0.25), 1, 300, 1300, 64);
  return { gl: true, svg: s, ui: u };
});
