// app/dashboard/constants/social.ts

import {
  EventItem,
  FeedItem,
  SocialStatBox,
} from "@/app/dashboard/types/social";

export const socialStats: SocialStatBox[] = [
  {
    label: "Bu Ayki Etkinlik",
    value: 12,
    sub: "+3 geçen aya göre",
    accent: "text-fuchsia-300",
  },
  {
    label: "Toplam Katılım",
    value: 482,
    sub: "Öğrenci + Öğretmen",
    accent: "text-cyan-300",
  },
  {
    label: "En Aktif Kulüp",
    value: "Yazılım Kulübü",
    sub: "Haftada 4 oturum",
    accent: "text-emerald-300",
  },
];

export const upcomingEvents: EventItem[] = [
  {
    id: 1,
    title: "STEM Günü / Bilim Fuarı",
    date: "28 Ekim 2025",
    time: "10:00 - 16:00",
    location: "Spor Salonu",
    status: "planned",
    description:
      "Öğrencilerin projelerini sergilediği teknoloji ve bilim fuarı. Veliler davetlidir.",
    image: "/social/s1.jpg", 
  },
  {
    id: 2,
    title: "Veli Toplantısı",
    date: "30 Ekim 2025",
    time: "18:00 - 19:30",
    location: "Konferans Salonu A",
    status: "planned",
    description:
      "Akademik durum değerlendirmesi ve ikinci dönem hedefleri.",
    image: "/social/s2.jpg", 
  },
  {
    id: 3,
    title: "Cumhuriyet Konseri",
    date: "29 Ekim 2025",
    time: "20:00",
    location: "A Blok Çok Amaçlı Salon",
    status: "planned",
    description:
      "Müzik Kulübü & Koro toplu performans. Yerler sınırlı.",
    image: "/social/s3.jpg",
  },
];




export const socialFeed: FeedItem[] = [
  {
    id: 101,
    headline: "Robotik Takımı 1. Oldu 🏆",
    body:
      "Okul robotik ekibimiz İzmir Bölge Yarışması'nda birincilik getirdi. Takımı tebrik ediyoruz!",
    club: "Robotik Kulübü",
   image: "/social/s.1.jpg",
    postedAt: "2 saat önce",
    tone: "success",
  },
  {
    id: 102,
    headline: "Tiyatro Provası Hatırlatma",
    body:
      "Tiyatro Kulübü bu akşam 18:00'de sahne provalarında. Tüm oyuncuların hazır olması rica edilir.",
    club: "Tiyatro Kulübü",
    image: "/social/s.2.jpg",
    postedAt: "4 saat önce",
    tone: "info",
  },
  {
    id: 103,
    headline: "Satranç Turnuvası Kayıtları Başladı",
    body:
      "Kontenjan 32 oyuncu ile sınırlı. 11/A sınıfından Rana veya 10/C sınıfından Mert ile irtibata geçebilirsiniz.",
    club: "Satranç Kulübü",
    image: "/social/s.3.jpg",
    postedAt: "Dün",
    tone: "info",
  },
  {
    id: 104,
    headline: "Sosyal Sorumluluk Etkinliği",
    body:
      "Kıyafet bağışı kampanyası cuma günü son gün. Getirilen eşyalar danışma noktasına teslim edilebilir.",
    club: "Toplumsal Dayanışma",
    image: "/social/s.4.jpg",
    postedAt: "Dün",
    tone: "alert",
  },
];
