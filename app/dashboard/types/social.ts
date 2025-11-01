// app/dashboard/types/social.ts

export interface EventItem {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  status: string;
  description: string;
  image?: string; // 👈 eklendi
}


export interface FeedItem {
  id: string | number;
  headline: string;    // "Robotik Takımı 1. Oldu 🏆"
  body: string;        // açıklama
  club: string;        // "Robotik Kulübü"
  image?: string;      // public altındaki görsel yolu (/ai/AI.1.jpg gibi)
  postedAt: string;    // "2 saat önce"
  tone?: "success" | "info" | "alert";
}

export interface SocialStatBox {
  label: string;             // "Bu Ayki Etkinlik"
  value: string | number;    // 12, "Yazılım Kulübü" vb
  sub?: string;              // alt bilgi
  accent: string;            // Tailwind text rengi ("text-fuchsia-300" vs)
}
