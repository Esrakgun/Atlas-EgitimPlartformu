// app/dashboard/constants/notifs.ts
import type { NotifItem } from "@/app/dashboard/types/notif";

// 🔹 Local (yeni yazılan mesajlar) için varsayılan avatarlar
export const DEFAULT_AVATARS = {
  male: "/notify/male.PNG",
  female: "/notify/female.PNG",
};

// 🔹 Hazır örnek mesaj verileri
export const NOTIFS: NotifItem[] = [
  {
    id: "m1",
    title: "Veli Görüşmesi Talebi",
    text: "Rehberlik Birimi: Öğrenci Mert K. için randevu rica ediyoruz.",
    time: "10:24",
    avatar: "/notify/N1.jpg",
    unread: true,
  },
  {
    id: "m2",
    title: "Sınav Sonuçları Yüklendi",
    text: "Matematik Zümresi: 9-A ve 9-B notları sisteme girildi.",
    time: "Dün",
    avatar: "/notify/N2.jpg",
    unread: true,
  },
  {
    id: "m3",
    title: "Duyuru: Veli Toplantısı",
    text: "Okul Yönetimi: 28 Ekim tarihli toplantı zorunludur.",
    time: "2 Gün Önce",
    avatar: "/notify/N3.jpg",
    unread: false,
  },
  {
    id: "m4",
    title: "Devamsızlık Bildirimi",
    text: "9-B öğrencisi Ece T. bugün 2. derse katılmadı. Bilginize.",
    time: "2 Gün Önce",
    avatar: "/notify/N4.jpg",
    unread: true,
  },
  {
    id: "m5",
    title: "Kütüphane Kitap İadesi",
    text: "Kütüphane: Öğrenci Arda K. 'Nutuk' kitabını teslim etmedi (gecikme 3 gün).",
    time: "3 Gün Önce",
    avatar: "/notify/N5.jpg",
    unread: false,
  },
  {
    id: "m6",
    title: "Rehberlik Randevu Saati Değişti",
    text: "Rehberlik Birimi: Veli ile yapılan görüşme 15:30 → 16:15 olarak güncellendi.",
    time: "Geçen Hafta",
    avatar: "/notify/N6.png",
    unread: false,
  },
  {
    id: "m7",
    title: "Sosyal Etkinlik Onayı",
    text: "Sosyal Etkinlikler: Cumartesi yapılacak gezi için 9-A sınıfından 23 izin formu toplandı.",
    time: "Geçen Hafta",
    avatar: "/notify/N7.webp",
    unread: false,
  },
];

// 🔹 Okunmamış mesaj sayısı (fonksiyon olarak)
export function getUnreadCount(list: NotifItem[]) {
  return list.filter((n) => n.unread).length;
}
