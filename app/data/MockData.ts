export const weeklyLogins = [
  { day: "Pzt", v1: 320, v2: 240 },
  { day: "Sal", v1: 410, v2: 260 },
  { day: "Çar", v1: 380, v2: 290 },
  { day: "Per", v1: 520, v2: 390 },
  { day: "Cum", v1: 690, v2: 480 },
  { day: "Cmt", v1: 280, v2: 210 },
  { day: "Paz", v1: 230, v2: 200 },
];

export const monthlyBar = [
  { m: "Oca", a: 1200, b: 800 },
  { m: "Şub", a: 1450, b: 950 },
  { m: "Mar", a: 1600, b: 1100 },
  { m: "Nis", a: 1800, b: 1200 },
  { m: "May", a: 1750, b: 1300 },
  { m: "Haz", a: 2100, b: 1500 },
];


export const scoreRadar = [
  { k: "Hız", s: 82 },
  { k: "Doğruluk", s: 75 },
  { k: "İstikrar", s: 90 },
  { k: "Analiz", s: 68 },
  { k: "Odak", s: 74 },
];


export const completionGauge = 73; // %73

export const areaSeries = Array.from({ length: 24 }, (_, i) => ({
  t: `${i}:00`, primary: 40 + Math.round(Math.sin(i / 3) * 20 + Math.random() * 12),
}));

// export const areaSeries = Array.from({ length: 24 }, (_, i) => {
//   // sabah düşük, öğlen pik, akşam hafif artış
//   const base = i < 7 ? 20 : i < 13 ? 60 : i < 18 ? 80 : 50;
//   const random = Math.round(Math.random() * 10 - 5);
//   return { t: `${i}:00`, primary: base + random };
// });

export const deviceDonut = [
  { name: "Mobil", value: 55 },
  { name: "Web", value: 35 },
  { name: "Tablet", value: 10 },
];

export const radarScores = [
  { metric: "Kullanılabilirlik", score: 80 },
  { metric: "Performans", score: 70 },
  { metric: "Güvenlik", score: 90 },
  { metric: "Erişilebilirlik", score: 75 },
  { metric: "SEO", score: 85 },
];

export const lineTrends = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  traffic: Math.round(100 + Math.sin(i / 3) * 30 + Math.random() * 10),
}));



