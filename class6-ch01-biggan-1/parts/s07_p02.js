/* ৭খ: which one has no unit? then the book's task: list ten everyday events that need measuring (book p. 4) */
part('s07_p02', { scene: 7, label: '৭খ', last: true, title: "কোনটায় একক নেই?",
  screen: "চারটি চিপ: ২ কেজি, ৩৮, সকাল ১০টা, ৫ মিলি। প্রশ্ন, ভাবার বিরতি; তারপর '৩৮' লাল বৃত্তে: কীসের ৩৮? শেষে কাজের ব্যানার: খাতায় দশটি ঘটনা লেখো।" }, [
  { c: "এবার বলো তো, এই চারটির কোনটায় একক নেই?", d: 6.0 },
  { c: "উত্তর: আটত্রিশ। আটত্রিশ কী? ইঞ্চি, না সেন্টিমিটার? একক না বললে বোঝা যায় না।" },
  { c: "এবার খাতায় এমন দশটা ঘটনা লেখো, যেখানে সঠিক পরিমাপ লাগে।" }
], function (t, S) {
  let s = bg(NAVY), u = '';
  u += card('কোনটায় একক নেই?', S.P(0, 0.05, 0.2), t < S.A(2) ? 1 : 0.35, 150, 900, 64);
  const chips = ['২ কেজি', '৩৮', 'সকাল ১০টা', '৫ মিলি'];
  chips.forEach((w, i) => { const x = 270 + i * 460, p = S.P(0, 0.15 + i * 0.1, 0.3 + i * 0.1); if (p <= 0) return;
    const bad = i === 1 && t >= S.A(1), o = t >= S.A(2) ? 0.35 : 1;
    u += `<div class="abs" style="left:${x - 190}px;top:400px;width:380px;height:170px;border-radius:30px;background:#1b2b5c;border:4px solid ${bad ? '#e63946' : '#33488c'};display:flex;align-items:center;justify-content:center;color:#fff;font-size:68px;font-weight:700;opacity:${(cl(p * 3) * o).toFixed(2)}">${w}</div>`; });
  if (t >= S.A(1)) { s += `<circle cx="730" cy="485" r="130" fill="none" stroke="#e63946" stroke-width="9" opacity="${(S.P(1, 0.1, 0.25) * (t >= S.A(2) ? 0.35 : 1)).toFixed(2)}"/>`;
    u += `<div class="abs" style="left:0;width:1920px;top:640px;text-align:center;color:#fff;font-size:58px;font-weight:700;opacity:${(S.P(1, 0.3, 0.45) * (t >= S.A(2) ? 0.35 : 1)).toFixed(2)}">৩৮ কী? <span style="color:${Q1.len}">ইঞ্চি</span>? <span style="color:${Q1.len}">সেন্টিমিটার</span>?</div>`; }
  if (t >= S.A(2)) u += banner('তোমার কাজ', S.P(2, 0.05, 0.2), 1, 720) + `<div class="abs" style="left:0;width:1920px;top:850px;text-align:center;color:${Y};font-size:50px;font-weight:700;opacity:${S.P(2, 0.2, 0.35).toFixed(2)}">খাতায় দশটি ঘটনা লেখো, যেখানে সঠিক পরিমাপ লাগে</div>`;
  return { svg: s, ui: u };
});
