/* ৭খ: around us 2. The sea: a submarine under the water, only its periscope above the surface, a ship far away. The book's
   other use (watching a game over a crowd in a stadium) is said, not drawn (no people). Tag: পেরিস্কোপ. */
part('s07_p02', { scene: 7, label: '৭খ', title: "চারপাশে: ডুবোজাহাজের পেরিস্কোপ",
  screen: "3D সমুদ্র; পানির নিচে আবছা ডুবোজাহাজ, শুধু পেরিস্কোপের মাথা পানির ওপরে, চারপাশে ছোট ঢেউয়ের বৃত্ত; দূরে একটা জাহাজ। ট্যাগ: পেরিস্কোপ।" }, [
  { c: "ডুবোজাহাজ পানির নিচে থেকেও পেরিস্কোপ দিয়ে দেখে, সমুদ্রের ওপরে কী আছে।" },
  { c: "বই বলে, স্টেডিয়ামে ভিড়ের পেছন থেকে খেলা দেখতেও পেরিস্কোপ কাজে লাগে।" }
], function (t, S) {
  const P = W3.frame({ cam: C9G.sea(), t, sm: {} });
  let s = '', u = aroundTag('পেরিস্কোপ', S.P(0, 0.5, 0.65));
  { const [x, y] = P(SM.X + 1.6, 1.45, -6); u += lab(x + 30, y - 70, 'পেরিস্কোপ', 'name', S.P(0, 0.2, 0.35)); }
  { const [x, y] = P(SM.X - 1, -2.6, -6); u += lab(x, y + 30, 'ডুবোজাহাজ (পানির নিচে)', 'name', S.P(0, 0.35, 0.5)); }
  { const [x, y] = P(SM.X - 40, 8, -120); u += lab(x + 170, y - 60, 'দূরের জাহাজ', 'name', S.P(0, 0.6, 0.75)); }
  return { gl: true, svg: s, ui: u };
});
