/* ৬ক: case 1 (why a smooth surface reflects regularly and a rough one diffusely). Left: a smooth surface, all normals the
   same way, parallel rays (three are drawn) come back parallel. Right: a crumpled surface, each normal its own way; each ray obeys the
   law, yet they spread. (Marked in the plan as our explanation, joining two ideas of the book; approved 2026-11-28.) */
part('s06_p01', { scene: 6, label: '৬ক', first: true, title: "কেন? ঘটনা ১: মসৃণ ও অমসৃণ তল",
  screen: "নেভি পটভূমি, হলুদ বৃত্তে ১। বাঁয়ে মসৃণ তল: প্রতিটি আলো পড়ার জায়গায় সাদা ড্যাশ অভিলম্ব, সবগুলো খাড়া; তিনটি সমান্তরাল রশ্মি এসে সমান্তরাল হয়ে ফেরে। ডানে কোঁচকানো তল: অভিলম্বগুলো নানা দিকে হেলানো; একই রশ্মি নিয়ম মেনে ফিরে নানা দিকে ছড়ায়। নিচে ছোট শব্দ-কার্ড: নিয়মিত ও বিক্ষিপ্ত প্রতিফলন।" }, [
  { c: "কেন এমন হয়? ঘটনা এক। মসৃণ তলে আলো যেখানেই পড়ুক, সেখানকার অভিলম্ব একই দিকে খাড়া।", d: 8.0 },
  { c: "তাই প্রতিটি রশ্মি একই কোণে ফেরে, আর ফেরা রশ্মিগুলো সমান্তরাল থাকে।" },
  { c: "কোঁচকানো তলে প্রতিটি জায়গার অভিলম্ব আলাদা দিকে হেলানো।" },
  { c: "প্রতিটি রশ্মি নিয়ম মেনেই ফেরে, তবু ছড়িয়ে যায় নানা দিকে।" }
], function (t, S) {
  let s = bg(NAVY), u = '';
  s += `<circle cx="120" cy="190" r="50" fill="${Y}"/>`; u += `<div class="abs" style="left:70px;top:150px;width:100px;text-align:center;font-size:62px;font-weight:700;color:#0f1b3d">১</div>`;
  u += t9b(520, 260, 'মসৃণ তল', '#fff', S.P(0, 0, 0.15), 58) + t9b(1400, 260, 'কোঁচকানো তল', '#fff', S.P(2, 0, 0.15), 58);
  s += case1(520, 760, false, { normals: ease(S.P(0, 0.3, 0.7)), inP: ease(S.P(0, 0.6, 1)), outP: ease(S.P(1, 0.05, 0.5)), k: 1.1 });
  if (t >= S.A(2)) s += case1(1400, 760, true, { normals: ease(S.P(2, 0.1, 0.6)), inP: ease(S.P(2, 0.5, 0.95)), outP: ease(S.P(3, 0.05, 0.5)), k: 1.1 });
  u += t9b(520, 880, 'নিয়মিত প্রতিফলন', Y, S.P(1, 0.7, 0.85), 56) + t9b(1400, 880, 'বিক্ষিপ্ত প্রতিফলন', Y, S.P(3, 0.6, 0.75), 56);
  return { svg: s, ui: u };
});
