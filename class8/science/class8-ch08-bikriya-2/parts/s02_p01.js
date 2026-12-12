/* ২ক: the activity: 7 g of iron filings and 4 g of sulfur weighed on the balance, ground in the mortar (the pestle turns by itself),
   into a dry test tube held in a clamp. Camera pans left to right along the bench. */
part('s02_p01', { scene: 2, label: '২ক', first: true, title: "লোহা আর সালফার মেশানো",
  screen: "ল্যাব বেঞ্চ, ক্যামেরা বাম থেকে ডানে সরে: ইলেকট্রনিক নিক্তিতে লোহার গুঁড়া (পর্দায় ৭.০০ g), তারপর সালফার যোগ (১১.০০ g)। মর্টারে মিশ্রণ, নুড়ি নিজে ঘোরে। শেষে স্ট্যান্ডের ক্ল্যাম্পে শুকনো টেস্টটিউবে মিশ্রণ। লেবেল: লোহা ৭ গ্রাম (ধূসর), সালফার ৪ গ্রাম (হলুদ)। ব্যানার 'শিক্ষকের সহায়তায়'।" }, [
  { c: "এসো, পরীক্ষাটা করি, শিক্ষকের সহায়তায়। নিক্তিতে ৭ গ্রাম লোহার গুঁড়া মাপো।" },
  { c: "তার সাথে ৪ গ্রাম সালফার। মোট ১১ গ্রাম।" },
  { c: "মর্টারে নুড়ি দিয়ে পিষে ভালো করে মেশাও।" },
  { c: "মিশ্রণটা একটা শুকনো টেস্টটিউবে নিয়ে স্ট্যান্ডে আটকাও।" }
], function (t, S) {
  let s = '', u = '';
  const pan = t < S.A(2) ? 0 : t < S.A(3) ? ease(S.P(2, 0, 0.35)) : 1 + ease(S.P(3, 0, 0.4));
  const xs = [-1.25, -0.85, 0.15], i0 = Math.min(1, Math.floor(pan)), f = pan - i0, x = xs[i0] + (xs[Math.min(2, i0 + 1)] - xs[i0]) * f;
  const fe = S.P(0, 0.3, 0.7), sf = S.P(1, 0.1, 0.5);
  const lab = { show: ['scale', 'mortar', 'st1', 'lamp'], scaleFe: t < S.A(2) ? fe : 0, scaleS: t < S.A(2) ? sf : 0, mortarMix: t >= S.A(2), grind: t >= S.A(2) && t < S.A(3) ? (t - S.A(2)) * 5 : 0, tt1: t >= S.A(3) + 2 ? 'mix' : null };
  const P = W3.frame({ cam: CV88.lab([x, 1.12, 0.55], [x, 1.0, -0.05], 38), v88: { lab } });
  u += banner2('শিক্ষকের সহায়তায়', S.P(0, 0, 0.12), 1, 120, '!');
  if (t < S.A(2)) { const g = (7 * fe + 4 * sf).toFixed(2); u += labK(P(Q88.LAB - 1.25, 0.94, 0.06)[0], P(Q88.LAB - 1.25, 0.94, 0.06)[1] + 70, `${BN(g)} g`, 'w', S.P(0, 0.2, 0.3), 46);
    const r = tag3(P, [Q88.LAB - 1.27, 0.955, -0.06], -260, -170, 'লোহা ৭ গ্রাম', 'w', S.P(0, 0.6, 0.75), 44); s += r.s; u += r.u;
    if (t >= S.A(1)) { const r2 = tag3(P, [Q88.LAB - 1.23, 0.96, -0.06], 260, -170, 'সালফার ৪ গ্রাম', 'y', S.P(1, 0.3, 0.45), 44); s += r2.s; u += r2.u; } }
  if (t >= S.A(3) + 1.5) { const r = tag3(P, [Q88.LAB + 0.15, 1.0, -0.05], 260, -120, 'শুকনো টেস্টটিউব', 'w', pr(t, S.A(3) + 1.5, S.A(3) + 2.2), 44); s += r.s; u += r.u; }
  return { gl: true, svg: s, ui: u };
});
