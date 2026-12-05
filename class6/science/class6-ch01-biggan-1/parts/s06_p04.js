/* ৬ঘ: both are right with their own arms; a standard is needed: the metre; the definition of একক in the book's words */
part('s06_p04', { scene: 6, label: '৬ঘ', title: "আদর্শ মাপ: একক",
  screen: "রশির পাশে মিটার স্কেল একবার একবার এগোয়; গোনা: ১, ২ … ৬, শেষে বাকি অংশ ১০ সেমি; রিডআউট 'প্রায় ৬.১ মিটার'। টার্ম কার্ড একক / Unit, বইয়ের সংজ্ঞা।" }, [
  { c: "দুজনেই ঠিক, নিজের নিজের হাতে। কিন্তু সবার হাত তো এক মাপের নয়।" },
  { c: "তাই সবার জন্য একটা আদর্শ মাপ ধরা হয়, যেমন এক মিটার। মিটারে মাপলে রশিটা সবার কাছেই প্রায় ছয় দশমিক এক মিটার।" },
  { c: "এই জানা আদর্শ অংশের পরিমাণই পরিমাপের একক।" }
], function (t, S) {
  /* the metre stick is laid 6 times, then the last 0.096 m is read off it: 6.096 m ≈ 6.1 m */
  const k = t < S.A(1) ? -1 : Math.min(6, Math.floor(6.999 * S.P(1, 0.1, 0.7)));
  const P = W3.frame({ cam: C1.rope(), ver: { mstick: k >= 0 ? k : undefined } });
  let s = ropeMarks(P, HAT.you, 16, 1, t < S.A(1) ? 1 : 0.35) + ropeMarks(P, HAT.fr, 17, -1, t < S.A(1) ? 1 : 0.35), u = badgeCase(2, 1);
  if (t < S.A(1)) u += readout(80, 170, 'তোমার হাতে', '১৬ হাত') + readout(80, 290, 'বন্ধুর হাতে', '১৭ হাত');
  else { for (let m = 1; m <= Math.min(k, 6); m++) { const [x, y] = P(K2.X + K2.R0 + m, 0.01, K2.RZ + 0.12); u += labQ(x, y + 40, BN(m), Q1.len, 1); }
    u += readout(80, 170, 'মিটারে', k >= 6 ? 'প্রায় ৬.১ মিটার' : BN(Math.max(k, 0)) + ' মিটার', S.P(1, 0.1, 0.2)); }
  if (t >= S.A(2)) u += termCard('একক', 'Unit', S.P(2, 0.05, 0.25), 1, 960, 330, 0.85) +
    `<div class="abs" style="left:210px;top:540px;width:1500px;text-align:center;opacity:${S.P(2, 0.3, 0.45).toFixed(2)}"><div class="qcard" style="font-size:52px;padding:24px 30px 18px">এই জানা আদর্শ অংশের পরিমাণই পরিমাপের একক</div></div>`;
  return { gl: true, svg: s, ui: u };
});
