/* ৯গ: the puzzle that leads to the next video, and the পরের ভিডিও card */
part('s09_p03', { scene: 9, label: '৯গ', last: true, title: "পরের ভিডিও",
  screen: "ধাঁধার কার্ড: '৫ ফুট ৪ ইঞ্চি' আর ফরমের ঘর '... মিটার ... সেন্টিমিটার'। তারপর পরের ভিডিও কার্ড: মৌলিক ও যৌগিক একক, এসআই পদ্ধতি।" }, [
  { c: "শেষে একটা ধাঁধা। তোমার উচ্চতা হয়তো পাঁচ ফুট চার ইঞ্চি। কিন্তু অনেক ফরমে লিখতে হয় মিটার আর সেন্টিমিটারে। কেন?", d: 9.0 },
  { c: "পরের ভিডিওতে জানব মৌলিক আর যৌগিক একক, আর এসআই পদ্ধতি।" }
], function (t, S) {
  let s = bg(NAVY), u = '';
  if (t < S.A(1)) {
    u += `<div class="abs" style="left:0;width:1920px;top:220px;text-align:center;color:#fff;font-size:84px;font-weight:700;opacity:${S.P(0, 0.1, 0.25).toFixed(2)}">উচ্চতা: <span style="color:${Y}">৫</span> <span style="color:${Q1.len}">ফুট</span> <span style="color:${Y}">৪</span> <span style="color:${Q1.len}">ইঞ্চি</span></div>`;
    u += `<div class="abs" style="left:460px;top:420px;width:1000px;background:#fffdf4;border-radius:18px;padding:30px 40px;box-sizing:border-box;color:#1a1a2e;font-size:56px;font-weight:700;opacity:${S.P(0, 0.45, 0.6).toFixed(2)}"><div style="border-bottom:4px solid #c0392b;margin-bottom:16px">ফরম</div>উচ্চতা: ...... মিটার ...... সেন্টিমিটার</div>`;
    u += `<div class="abs" style="left:0;width:1920px;top:760px;text-align:center;color:${Y};font-size:72px;font-weight:700;opacity:${S.P(0, 0.8, 0.9).toFixed(2)}">কেন?</div>`;
  } else u += `<div class="abs" style="left:0;width:1920px;top:250px;display:flex;justify-content:center;opacity:${S.P(1, 0.05, 0.2).toFixed(2)}"><div class="qcard" style="width:1300px;font-size:64px;transform:scale(${back(S.P(1, 0.05, 0.25)).toFixed(3)})"><span style="color:#c0392b">পরের ভিডিও</span><br>মৌলিক ও যৌগিক একক, এসআই পদ্ধতি</div></div>`;
  return { svg: s, ui: u };
});
