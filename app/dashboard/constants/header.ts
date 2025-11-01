
import type { HeaderConfig, NotificationItem, CurrentUser } from "../types/header";

export const HEADER_CONFIG: HeaderConfig = {
  title: "Atlas Eğitim Kurumları",
  homeHref: "/",
  logoSrc: "/logo/Lg.png",
  badgeColorClass: "bg-pink-500", 
};

export const CURRENT_USER: CurrentUser = {
  name: "NARLA",
  initial: "N",
  // avatar: "/avatars/user.jpg",
};

export const MOCK_NOTIFS: NotificationItem[] = [
  {
    id: 1,
    title: "Yeni mesaj",
    text: "Öğrenciler listesi güncellendi.",
    time: "2 dk önce",
    avatar: "/avatars/yeni.jpeg", 
    read: false,
  },
  {
    id: 2,
    title: "Davet",
    text: "Sınıf A için toplantı talebi.",
    time: "1 saat önce",
    initial: "A",
    read: false,
  },
  {
    id: 3,
    title: "Rapor hazır",
    text: "Ekim performans raporu yayınlandı.",
    time: "Dün",
    initial: "R",
    read: true,
  },
];

// yardımcı: okunmamış sayısı
export const unreadCount = (items: NotificationItem[]) =>
  items.filter((n) => !n.read).length;
