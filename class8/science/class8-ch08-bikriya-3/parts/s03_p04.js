/* ৩ঘ: left to stand, the milky mixture settles (time speeded up); the clear part on top is limewater: Ca(OH)₂ dissolves only a little. */
part('s03_p04', { scene: 3, label: '৩ঘ', last: true, title: "চুনের পানি",
  screen: "পাশ থেকে বিকার: ঘোলা সাদা মিশ্রণ; ঘড়ি দ্রুত ঘোরে (১০ মিনিট, ৩০ মিনিট), সাদা কণা নিচে থিতায়, উপরে স্বচ্ছ অংশ। ট্যাগ: উপরে 'চুনের পানি (লাইম ওয়াটার)' (নীল), নিচে 'থিতানো Ca(OH)₂' (সবুজ)। সারি: Ca(OH)₂ পানিতে খুব অল্প দ্রবীভূত হয়।" }, [
  { c: "ঘোলা মিশ্রণটা কিছুক্ষণ রেখে দাও।" },
  { c: "সাদা কণা ধীরে ধীরে নিচে থিতিয়ে পড়ে। উপরের স্বচ্ছ অংশটাই চুনের পানি।" },
  { c: "ক্যালসিয়াম হাইড্রক্সাইড পানিতে খুব অল্প দ্রবীভূত হয়, তাই বেশিটাই নিচে জমে।" }
], function (t, S) {
  let s = '', u = '';
  const st = ease(S.P(1, 0, 0.8)), mins = Math.round(30 * st);
  const P = W3.frame({ cam: CV88.lab([-0.15, 1.0, 0.36], [-0.15, 0.97, -0.05], 28), v88: { lab: { show: ['beaker'], bkColor: '#' + new THREE.Color('#eceae2').lerp(new THREE.Color('#dcecf4'), st).getHexString(), bkLev: 0.042, bkOp: 0.85 - 0.45 * st, powder: 1 + 0.6 * st, bkTh: false, t } } });
  if (t >= S.A(1)) { u += readout(1500, 220, 'সময়', `${BN(mins)} মিনিট`, S.P(1, 0, 0.1));
    let r = tag3(P, [Q88.LAB - 0.15, 0.93, -0.05], 330, 0, `থিতানো ${fm8('Ca(OH)2')}`, 'g', S.P(1, 0.6, 0.75), 46); s += r.s; u += r.u;
    r = tag3(P, [Q88.LAB - 0.15, 0.95, -0.05], -420, -170, 'চুনের পানি (লাইম ওয়াটার)', 'b', S.P(1, 0.75, 0.9), 46); s += r.s; u += r.u; }
  if (t >= S.A(2)) u += prow(820, null, `${fm8('Ca(OH)2')} পানিতে ${cq8('খুব অল্প', 'b')} দ্রবীভূত হয়`, 'b', S.P(2, 0.1, 0.25), 360, 1200, 46);
  return { gl: true, svg: s, ui: u };
});
