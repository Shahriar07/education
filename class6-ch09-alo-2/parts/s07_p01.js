/* ৭ক: around us 1. A village pond: its still water shows the tin-roofed house upside down (the world reflected in the water's
   plane). Tag: প্রতিবিম্ব. */
function aroundTag(s, p) { return p > 0 ? `<div class="abs" style="right:50px;top:150px;transform:scale(${back(cl(p)).toFixed(3)});transform-origin:100% 0"><span class="lab move" style="transform:none;font-size:48px">${s}</span></div>` : ''; }
part('s07_p01', { scene: 7, label: '৭ক', first: true, title: "চারপাশে: পুকুরের পানিতে প্রতিবিম্ব",
  screen: "ব্যানার \"আমাদের চারপাশে\"। 3D গ্রামের পুকুর, ওপারে টিনের চালের ঘর; স্থির পানিতে ঘরটার উল্টো প্রতিবিম্ব। ডান কোণে ট্যাগ: প্রতিবিম্ব।" }, [
  { c: "এবার চারপাশে দেখি। গ্রামের পুকুরের স্থির পানি যেন একটা আয়না।" },
  { c: "পাড়ের টিনের ঘরটা পানিতে দেখা যায় উল্টো হয়ে। এটাও প্রতিবিম্ব।" }
], function (t, S) {
  const P = W3.frame({ cam: C9G.pond(), t, pd: {} });
  let s = '', u = banner('আমাদের চারপাশে', S.P(0, 0, 0.12), 1 - S.P(0, 0.45, 0.55), 120);
  u += aroundTag('প্রতিবিম্ব', S.P(1, 0.5, 0.65));
  { const [x, y] = P(PD.X + 3.2, 0.05, -4.3); u += lab(x, y + 40, 'পানিতে উল্টো ঘর', 'name', S.P(1, 0.3, 0.45)); }
  return { gl: true, svg: s, ui: u };
});
