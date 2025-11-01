// app/dashboard/reports/data.ts

// Tipler (ileride API ile doldurabilirsin)
export interface StatTopItem {
  label: string;
  value: string;
  sub: string;
  accent: string; // Tailwind class
}

export interface FlowStep {
  title: string;
  value: number;
  color: string; // Tailwind class
}

export interface AbsentRow {
  lesson: string;
  count: number;
  avg: string; // "41.3 dk"
}

export interface RiskClassRow {
  cls: string;
  students: number;
  avgScore: string;
}

export interface RightSideBox {
  label: string;
  value: number;
  grad: string; // gradient tailwind classes
}

// ---- Sabit/mock veriler ---- //

export const statsTop: StatTopItem[] = [
  {
    label: "Toplam Öğrenci Sayısı",
    value: "687",
    sub: "↗︎ +12 yeni kayıt",
    accent: "text-teal-300",
  },
  {
    label: "Ortalama Devamsızlık",
    value: "25 dk",
    sub: "Bu hafta ortalama gecikme",
    accent: "text-emerald-300",
  },
  {
    label: "Ortalama Sınavdan Çıkış Süresi",
    value: "61 dk",
    sub: "Sınav sonrası sınıf boşalma",
    accent: "text-rose-300",
  },
  {
    label: "Öğretmen Devir Süresi",
    value: "16 dk",
    sub: "Dersler arası öğretmen değişimi",
    accent: "text-cyan-300",
  },
];

export const capacityPercent = 72; // sınıf doluluk oranı (%)

export const leftFlow: FlowStep[] = [
  {
    title: "1. Yoklaması Alınan Öğrenci",
    value: 528,
    color: "text-rose-300",
  },
  { title: "2. Geç Gelen Öğrenci", value: 129, color: "text-amber-300" },
  { title: "3. Devamsız Yazılan", value: 82, color: "text-cyan-300" },
  { title: "4. Raporlu / İzinli", value: 433, color: "text-lime-300" },
];

export const tableMostAbsent: AbsentRow[] = [
  { lesson: "Matematik", count: 48, avg: "41.3 dk" },
  { lesson: "Fizik", count: 121, avg: "23.8 dk" },
  { lesson: "Kimya", count: 256, avg: "35.8 dk" },
  { lesson: "Biyoloji", count: 239, avg: "45.8 dk" },
  { lesson: "Edebiyat", count: 163, avg: "62.2 dk" },
];

export const tableRiskClasses: RiskClassRow[] = [
  { cls: "11/A", students: 45, avgScore: "12.9" },
  { cls: "9/B", students: 13, avgScore: "28.2" },
  { cls: "10/C", students: 29, avgScore: "14.1" },
  { cls: "12/D", students: 142, avgScore: "19.3" },
  { cls: "Hazırlık", students: 17, avgScore: "28.9" },
];

export const rightSide: RightSideBox[] = [
  {
    label: "Rehberliğe Yönlendirilen",
    value: 127,
    grad: "from-teal-500/20 to-teal-400/5",
  },
  {
    label: "Destek / Etüt Sınıfına Alınan",
    value: 261,
    grad: "from-indigo-500/20 to-indigo-400/5",
  },
  {
    label: "Yakın Takip Gereken",
    value: 144,
    grad: "from-rose-500/20 to-rose-400/5",
  },
];
