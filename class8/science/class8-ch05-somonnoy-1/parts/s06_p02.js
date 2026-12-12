/* ৬খ: case 2, florigen: made in a leaf of a bean vine on a village trellis; pink dots go down the leaf stalk to its base, where the
   leaf bud becomes a flower bud and then a flower */
part('s06_p02', { scene: 6, label: '৬খ', title: "কেস ২: ফ্লোরিজেন",
  screen: "গ্রামের উঠানে বাঁশের শিমের মাচা; মাচার খুঁটি বেয়ে ওঠা একটা ডগা, তিন-ফলা পাতা। ক্যামেরা একটা পাতায় জুম করে: পাতায় গোলাপি উজ্জ্বল বিন্দু তৈরি হয়, বোঁটা বেয়ে নেমে পত্রমূলে পৌঁছায় (পাতা যেখানে কাণ্ডে লাগে)। সেখানে ছোট সবুজ পত্রমুকুল বদলে বেগুনি পুষ্পমুকুল, তারপর বেগুনি-গোলাপি শিমফুল ফোটে। টার্ম কার্ড ফ্লোরিজেন / Florigen; নিচে নম্বর ২ দেওয়া গোলাপি কার্ড।" }, [
  { c: "দুই, ফ্লোরিজেন। ফ্লোরিজেন তৈরি হয় পাতায়।" },
  { c: "সেখান থেকে এটা আসে পত্রমূলে, পাতা যেখানে কাণ্ডে লাগে।" },
  { c: "পত্রমূলের পত্রমুকুল বদলে হয় পুষ্পমুকুল। তারপর ফুল ফোটে।" },
  { c: "তাই ফ্লোরিজেনের কাজ ফুল ফোটানো।" }
], function (t, S) {
  const X = Q85B.VIL + 12, ax = [X - 0.53, 1.40, -0.98];
  const leafCam = CV85B.vil([12 - 0.05, 1.62, -0.98 + 0.75], [12 - 0.45, 1.38, -0.98], 40), axCam = CV85B.vil([12 - 0.25, 1.62, -0.98 + 0.42], [12 - 0.53, 1.42, -0.98], 36);
  const wide = CV85B.vil([12 + 0.6, 1.6, 2.2], [12 - 0.3, 1.3, -1.2], 46);
  const cam = t < S.A(1) ? W3.mix(wide, leafCam, ease(S.P(0, 0, 0.5))) : W3.mix(leafCam, axCam, ease(S.P(1, 0.1, 0.8)));
  const f = t < S.A(2) ? 0 : S.P(2, 0.1, 0.85);
  const P = W3.frame({ cam, v85b: { trel: { f } } });
  let s = '', u = '';
  const V = V85B; if (V && V.leafMid) { const T = V.trel.position, w = p => [p.x + T.x, p.y + T.y, p.z + T.z];
    const path = [w(V.leafMid), w(V.beanLeaves[3].pj), w(V.beanLeaves[3].p)];
    const k = t >= S.A(0) ? (t < S.A(1) ? 0 : S.P(1, 0, 0.75)) : 0, mk = t >= S.A(0) ? S.P(0, 0.45, 0.8) : 0;
    const [mx, my] = P(...path[0]); if (mk > 0 && t < S.A(2)) s += `<circle cx="${F(mx)}" cy="${F(my)}" r="${F(10 + 6 * mk)}" fill="#FF8FD0" stroke="#fff" stroke-width="4" opacity="${mk.toFixed(2)}"/>`;
    if (k > 0 && t < S.A(2)) { s += path3(P, path, '#FF8FD0', 5, '3 12', 0.7);
      for (let j = 0; j < 4; j++) { const q = cl(k * 1.3 - j * 0.1); if (q <= 0 || q >= 1) continue; const n = path.length - 1, x = q * n, i = Math.min(n - 1, Math.floor(x)), r = x - i, p = path[i].map((c, m) => c + (path[i + 1][m] - c) * r), [px, py] = P(...p);
        s += `<circle cx="${F(px)}" cy="${F(py)}" r="13" fill="#FF8FD0" stroke="#fff" stroke-width="4"/>`; } }
    if (t < S.A(1)) u += labK(mx + 170, my - 70, 'পাতা', 'g', S.P(0, 0.3, 0.45), 44);
    const [bx, by] = P(...path[2]);
    if (t >= S.A(1) && t < S.A(2)) u += labK(bx - 230, by + 40, 'পত্রমূল', 'w', S.P(1, 0.5, 0.65), 44);
    if (t >= S.A(2)) { u += labK(bx - 260, by + 60, f < 0.33 ? 'পত্রমুকুল' : f < 0.66 ? 'পুষ্পমুকুল' : 'ফুল', 'p', 1, 46); }
    if (t >= S.A(0) && t < S.A(1)) u += labK(mx + 190, my + 50, 'ফ্লোরিজেন', 'p', S.P(0, 0.7, 0.85), 44); }
  if (t >= S.A(3)) { u += termK('ফ্লোরিজেন', 'Florigen', S.P(3, 0.05, 0.2), 1, 1450, 300, 0.85);
    u += caseCard(510, 805, 900, 130, BN(2), hw('ফ্লোরিজেন', 'flo') + ': পুষ্পমুকুল তৈরি', '', 'p', S.P(3, 0.35, 0.5)); }
  return { gl: true, svg: s, ui: u };
});
