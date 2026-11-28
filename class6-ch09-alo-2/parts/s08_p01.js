/* ৮ক: নিজে করো, the materials and the safety card: a shoe box (or two biscuit boxes joined), two pocket mirrors, sticky
   tape and scissors, on a table, seen a little from above. Cutting needs an adult's help; mind the mirrors' edges. */
part('s08_p01', { scene: 8, label: '৮ক', first: true, title: "নিজে করো: বাক্সের পেরিস্কোপ, উপকরণ",
  screen: "ব্যানার \"নিজে করো\"। 3D টেবিলে উপকরণ: একটা জুতার বাক্স, দুটি পকেট আয়না, স্কচটেপের রোল, কাঁচি (হাত নেই)। প্রতিটির লেবেল। তারপর হলুদ সতর্কতা কার্ড: কাটার কাজ বড়দের সাহায্যে, আয়নার ধার সাবধানে।" }, [
  { c: "নিজে করো: বাক্স দিয়ে একটা পেরিস্কোপ বানাও।" },
  { c: "লাগবে একটা লম্বা জুতার বাক্স, বা দুটি বিস্কুটের বাক্স জোড়া দিয়ে; দুটি ছোট পকেট আয়না, স্কচটেপ আর কাঁচি।", d: 8.6 },
  { c: "কাটার কাজটা বড়দের সাহায্য নিয়ে করবে। আয়নার ধার সাবধানে ধরবে।" }
], function (t, S) {
  const P = W3.frame({ cam: C9H.table(), t, sunK: 0, dim: 0.2, ps: { mode: 'parts' } });
  let s = '', u = banner('নিজে করো', S.P(0, 0.02, 0.15), 1, 120);
  const L = (p, txt, i, dx = 0, dy = 60) => { const [x, y] = P(PS.X + p[0], PS.TOP + p[1], p[2]); u += lab(x + dx, y + dy, txt, 'name', S.P(1, 0.1 + i * 0.18, 0.2 + i * 0.18)); };
  L([-0.1, 0.1, 0.05], 'জুতার বাক্স', 0, 0, -90); L([0.36, 0.01, 0.13], 'দুটি পকেট আয়না', 1); L([0.58, 0.03, 0.05], 'স্কচটেপ', 2, 60, -70); L([0.28, 0.01, -0.12], 'কাঁচি', 3, -40, -70);
  if (t >= S.A(2)) u += `<div class="abs" style="left:0;width:1920px;top:640px;display:flex;justify-content:center;opacity:${S.P(2, 0.05, 0.2).toFixed(2)}"><div class="qcard" style="width:1200px;font-size:52px;background:${Y};transform:scale(${back(S.P(2, 0.05, 0.25)).toFixed(3)})">⚠ সতর্কতা: কাটার কাজ বড়দের সাহায্যে।<br>আয়নার ধার সাবধানে ধরো।</div></div>`;
  return { gl: true, svg: s, ui: u };
});
