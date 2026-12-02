/* ৫ক: the activity of lessons 4-5 (p. 76): in a dark room a torch shines on a mirror held upright, then on a steel plate,
   a plastic plate, a piece of wood and a sheet of paper; the light reflected onto the white wall is compared. A smooth
   surface sends the beam to one bright spot; a rough one spreads it (short rays) and the spot is faint. Bars on the right
   grow to each spot's brightness (shown, not spoken): mirror 0.9, steel 0.7, plastic 0.25, wood 0.1, paper 0.1. */
const FS_ORDER = ['mirror', 'steel', 'plastic', 'wood', 'paper'];
part('s05_p01', { scene: 5, label: '৫ক', first: true, title: "বইয়ের কাজ: পাঁচ রকম পৃষ্ঠে টর্চের আলো",
  screen: "3D অন্ধকার ঘরে টেবিল, পেছনে সাদা দেয়াল। টেবিলে শোয়ানো টর্চের আলো একটা খাড়া পৃষ্ঠে পড়ে দেয়ালে যায়: আয়না (উজ্জ্বল ছোট দাগ), তারপর একে একে স্টিলের থালা, প্লাস্টিকের থালা, কাঠ, কাগজ (দাগ আবছা হতে থাকে, আলো ছড়িয়ে যায়)। ডানে প্রতিটি পৃষ্ঠের নাম আর উজ্জ্বলতার হলুদ দণ্ড।" }, [
  { c: "এসো, একটা পরীক্ষা করি। অন্ধকার ঘরে টর্চের আলো আয়নায় ফেলি। দেয়ালে উজ্জ্বল দাগ।", d: 6.6 },
  { c: "তারপর একে একে স্টিলের থালা, প্লাস্টিকের থালা, কাঠ আর কাগজে।", d: 8.4 },
  { c: "আয়না আর স্টিলের থালায় দাগ সবচেয়ে উজ্জ্বল। প্লাস্টিক, কাঠ আর কাগজে অনেক কম।" },
  { c: "যে পৃষ্ঠ যত মসৃণ আর চকচকে, তত বেশি আলো প্রতিফলিত করে। তুমিও মোবাইলের ফ্ল্যাশলাইট দিয়ে করে দেখো।", d: 8.4 }
], function (t, S) {
  /* which surface: the mirror in segment 0, then the other four, about 2.1 s each, in segment 1 */
  const k = t < S.A(1) ? 0 : Math.min(4, 1 + Math.floor((t - S.A(1)) / (S.E(1) - S.A(1)) * 4)), kind = FS_ORDER[k];
  const t0 = k === 0 ? S.A(0) + 1.2 : S.A(1) + (k - 1) * (S.E(1) - S.A(1)) / 4, inP = ease(pr(t, t0, t0 + 0.5)), outP = ease(pr(t, t0 + 0.5, t0 + 0.9));
  const P = W3.frame({ cam: C9F.fs(), t, dim: 0.85, sunK: 0, bg: '#05070d', tb: { thing: 'none', torch: false }, fs: { kind, on: outP }, rays9b: fsRays(kind, inP, outP) });
  let s = '', u = '';
  { const [x, y] = P(FS.X, FS.Y - 0.1, FS.Z); u += lab(x, y + 70, FS.KINDS[kind].name, 'name', 1); }
  { const [x, y] = P(FS.X, FS.Y + 0.12, FS.WALL); u += lab(x, y - 40, 'সাদা দেয়াল', 'name', S.P(0, 0.1, 0.25) * (1 - S.P(1, 0, 0.1))); }
  /* the brightness bars */
  const X0 = 1270, Y0 = 170, W = 620, op = S.P(0, 0.5, 0.7);
  if (op > 0) {
    s += `<rect x="${X0}" y="${Y0}" width="${W}" height="520" rx="34" fill="rgba(15,27,61,.94)" stroke="#33488c" stroke-width="4" opacity="${op.toFixed(2)}"/>`;
    u += `<div class="abs" style="left:${X0}px;width:${W}px;top:${Y0 + 18}px;text-align:center;color:#fff;font-weight:700;font-size:44px;opacity:${op.toFixed(2)}">দেয়ালের দাগ কত উজ্জ্বল</div>`;
    FS_ORDER.forEach((q, i) => { if (i > k) return; const y = Y0 + 110 + i * 82, tq = i === 0 ? S.A(0) + 1.2 : S.A(1) + (i - 1) * (S.E(1) - S.A(1)) / 4, g = ease(pr(t, tq + 0.6, tq + 1.2));
      u += `<div class="abs" style="left:${X0 + 22}px;top:${y}px;width:270px;white-space:nowrap;text-align:right;color:#fff;font-weight:700;font-size:44px;line-height:60px">${FS.KINDS[q].name}</div>`;
      s += `<rect x="${X0 + 310}" y="${y + 6}" width="${F(270 * FS.KINDS[q].b * g)}" height="48" rx="12" fill="${Y}" opacity="${op.toFixed(2)}"/>`; });
  }
  return { gl: true, svg: s, ui: u };
});
