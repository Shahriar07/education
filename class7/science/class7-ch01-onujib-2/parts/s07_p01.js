/* ৭ক: around us: five quick examples, each with its kind tag; each place is a short zoom in */
part('s07_p01', { scene: 7, label: '৭ক', first: true, title: "চারপাশে: কোনটা কী?",
  screen: "দ্রুত পাঁচটি দৃশ্য, প্রতিটিতে ধীরে জুম আর ওপরে রঙিন ট্যাগ: বাজারের ঝুড়িতে মাশরুম (ছত্রাক, হালকা লাল); বর্ষার ঘরে স্যান্ডেলে সাদা আস্তরণ (ছত্রাক); গ্রামের ডোবায় সবুজ আস্তরণ (শৈবাল, হালকা সবুজ); শহরের ফ্ল্যাটে আইসক্রিম (শৈবাল থেকে অ্যালজিন); টেবিলে পচা কমলা (ছত্রাক)।" }, [
  { c: "এবার চারপাশে খুঁজি। ঝুড়িতে মাশরুম: এটা ছত্রাক।" },
  { c: "বর্ষায় স্যান্ডেলে সাদা আস্তরণ: এটাও ছত্রাক।" },
  { c: "ডোবার পানিতে সবুজ আস্তরণ: এটা শৈবাল।" },
  { c: "আইসক্রিমে আছে শৈবাল থেকে পাওয়া অ্যালজিন।" },
  { c: "আর পচা কমলার গায়ে আস্তরণ: আবার ছত্রাক।" }
], function (t, S) {
  const i = t < S.A(1) ? 0 : t < S.A(2) ? 1 : t < S.A(3) ? 2 : t < S.A(4) ? 3 : 4, z = ease(S.P(i, 0, 0.8));
  let u = '';
  if (i === 0) W3.frame({ cam: W3.mix(CV72.tAt(NX.basket, 0.75, 0.45, 38), CV72.tAt(NX.basket, 0.42, 0.3, 34), z), v72: { tab: { rise: 1 } } });
  else if (i === 1) W3.frame({ cam: W3.mix(CV72.rSandal(0.6, 0.6), CV72.rSandal(), z), v72: { room: { t, day: 7, mould: 1, lid: 1 } } });
  else if (i === 2) W3.frame({ cam: W3.mix(CV71.pond(2.4, 2.0, 7.5, -0.3), CV71.pond(2.4, 1.5, 6.2, -0.3), z), v71: { pond: true }, v72: { alg: 0.3 } });
  else if (i === 3) W3.frame({ cam: W3.mix(CV72.ice(0.9), CV72.ice(0.5), z), v71: { flat: true }, v72: { ice: true } });
  else W3.frame({ cam: W3.mix(CV72.tAt(NX.orange, 0.6, 0.35, 34), CV72.tAt(NX.orange, 0.33, 0.2, 30), z), v72: { tab: { rise: 1 } } });
  const kind = ['fun', 'fun', 'alg', 'alg', 'fun'][i];
  u += kindTag72(960, 230, kind, S.P(i, 0.35, 0.5));
  return { gl: true, ui: u };
});
