/* ১ক hook: lime in a bucket for whitewashing; the mug tips by itself, water falls on a computed parabola; steam, bubbles; the
   thermometer climbs from 25 °C. Then the question card. */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "হুক: আগুন ছাড়া গরম পানি",
  screen: "গ্রামের উঠানে নীল বালতিতে সাদা চুনের দলা; লাল মগ নিজে কাত হয়, পানি বাঁকা ধারায় বালতিতে পড়ে; পানি টগবগ করে, ভাপ ওঠে, পাশে থার্মোমিটারের পাঠ ২৫ থেকে উঠে প্রায় ৯৫ °সে; আগুন নেই। ক্যামেরা বালতিতে জুম। প্রশ্ন-কার্ড: আগুন ছাড়া পানি এত গরম হলো কীভাবে?" }, [
  { c: "ধরো, বাড়িতে চুনকাম হবে। উঠানে একটা বালতিতে চুনের দলা রাখা।" },
  { c: "তাতে পানি ঢালতেই পানি টগবগ করে ফুটতে থাকে, ভাপ ওঠে।" },
  { c: "অথচ কোথাও আগুন নেই। আগুন ছাড়া পানি এত গরম হলো কীভাবে?", d: 7 }
], function (t, S) {
  let s = '', u = '';
  const t0 = S.A(1), tp = t - t0, wl = Math.min(0.12, Math.max(0, tp - 1) * 0.03), b = cl((tp - 3.5) / 3);
  const k = ease(pr(t, 0.5, S.A(1) + 2));
  const cam = W3.mix(CV88.yard([2.2 + 1.3, 1.6, 4.4], [2.1, 0.35, 1.6], 40), CV88.yard([2.2 + 0.9, 1.25, 3.5], [2.1, 0.35, 1.6], 38), k);
  const P = W3.frame({ cam, v88: { yard: { bucket: true, pour: t >= t0 ? tp : undefined, water: wl, T: 25 + 70 * b, steam: b, boil: b, t } } });
  const r = tag3(P, [Q88.YARD + 2.2, 0.3, 1.6], -330, -150, 'বালতিতে চুন', 'w', S.P(0, 0.4, 0.55), 44); s += r.s; u += r.u;
  if (b > 0) u += readout(1330, 250, 'থার্মোমিটার', `${BN(Math.round(25 + 70 * b))} °সে`, 1);
  if (t >= S.A(2)) u += card(`<div style="font-size:54px">আগুন ছাড়া পানি এত গরম হলো কীভাবে?</div>`, S.P(2, 0.35, 0.5), 1, 760, 1200, 54);
  return { gl: true, svg: s, ui: u };
});
