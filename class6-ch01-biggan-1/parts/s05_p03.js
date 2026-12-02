/* ৫গ: the experiment, steps 1 and 2 (book p. 3), the flowchart small at the right */
part('s05_p03', { scene: 5, label: '৫গ', title: "পরীক্ষা: ধাপ ১–২",
  screen: "টেবিলে শরবতের গ্লাস (তলায় চিনি) আর চায়ের কাপ; ডানে ছোট প্রবাহচিত্র, চলতি বাক্স হলুদ। ধাপ ১ সমস্যা নির্ধারণ: প্রশ্ন-কার্ড। ধাপ ২ জানা তথ্য সংগ্রহ: দুটি তথ্য-কার্ড।" }, [
  { c: "এসো, শরবতের প্রশ্নটা নিয়েই একটা পরীক্ষা করি। ধাপ এক, সমস্যা নির্ধারণ: শরবতে চিনি তলায় জমে থাকে কেন?" },
  { c: "ধাপ দুই, জানা তথ্য সংগ্রহ। মা বললেন, চা গরম, শরবত ঠান্ডা। বড়রা বলেন, গরম পানিতে জিনিস তাড়াতাড়ি মেশে।" }
], function (t, S) {
  const P = W3.frame({ cam: C1.table(0.12), k1: { glasses: [{ x: -0.11, z: 0, h: 0.105, sugar: 1 }], cup: { x: 0.12, z: 0, rot: -0.4 } } });
  let s = '', u = '';
  const [cx, cy] = kp(P, 0.12, 0.07, 0); s += steam(cx, cy, t);
  const st = t < S.A(1) ? 1 : 2;
  u += stepTag(st, st === 1 ? 'সমস্যা নির্ধারণ' : 'জানা তথ্য সংগ্রহ', 1);
  u += flowMini(st === 1 ? [0] : [1], st - 1);
  if (t < S.A(1)) u += `<div class="abs" style="left:60px;top:270px;width:1000px;opacity:${S.P(0, 0.45, 0.6).toFixed(2)}"><div class="qcard" style="font-size:54px;padding:26px 34px 18px">শরবতে চিনি তলায় জমে থাকে কেন?</div></div>`;
  else ['চা গরম, শরবত ঠান্ডা', 'গরম পানিতে জিনিস তাড়াতাড়ি মেশে'].forEach((w, i) => { const p = S.P(1, 0.2 + i * 0.35, 0.35 + i * 0.35);
    u += `<div class="abs" style="left:60px;top:${270 + i * 140}px;width:1000px;opacity:${p.toFixed(2)}"><div class="rrow" style="position:static;width:auto;font-size:48px;padding:18px 30px 12px"><div class="num" style="width:64px;height:64px;font-size:40px">${BN(i + 1)}</div>${w}</div></div>`; });
  return { gl: true, svg: s, ui: u };
});
