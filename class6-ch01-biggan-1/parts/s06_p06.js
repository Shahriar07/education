/* ৬চ: the three cases side by side, each with its term */
part('s06_p06', { scene: 6, label: '৬চ', last: true, title: "তিন ঘটনা পাশাপাশি",
  screen: "তিনটি কার্ড পাশাপাশি: ১ আন্দাজ নয়, মেপে → পরিমাপ; ২ সবার জন্য আদর্শ মাপ → একক; ৩ সংখ্যা + একক। প্রতিটির নিচে হলুদ টার্ম।" }, [
  { c: "তাহলে এক, আন্দাজে নয়, মেপে নিতে হয়। এটাই পরিমাপ।" },
  { c: "দুই, মাপতে লাগে সবার জন্য একই আদর্শ মাপ, মানে একক।" },
  { c: "তিন, পরিমাপ লিখতে লাগে সংখ্যা আর একক দুটোই।" }
], function (t, S) {
  let s = bg(NAVY), u = '';
  const items = [['আন্দাজ নয়, মেপে নেওয়া', 'পরিমাপ'], ['সবার জন্য একই আদর্শ মাপ', 'একক'], [`<span style="color:${Y}">১০</span> <span style="color:${Q1.len}">মিটার</span>`, 'সংখ্যা + একক']];
  items.forEach(([w, term], i) => { const p = S.P(i, 0.05, 0.25); if (p <= 0) return; const x = 330 + i * 630, o = cl(p * 3), b = t >= S.A(i + 1) ? 0.6 : 1;
    u += `<div class="abs" style="left:${x - 280}px;top:250px;width:560px;height:470px;box-sizing:border-box;padding:30px;background:#1b2b5c;border:3px solid #33488c;border-radius:36px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;opacity:${(o * b).toFixed(2)}">` +
      `<div class="num" style="width:80px;height:80px;font-size:52px">${BN(i + 1)}</div><div style="color:#fff;font-size:52px;font-weight:700;text-align:center;line-height:1.3">${w}</div>` +
      `<div class="term" style="padding:14px 34px 6px;border-width:4px;box-shadow:none"><div class="tb" style="font-size:60px">${term}</div></div></div>`; });
  return { svg: s, ui: u };
});
