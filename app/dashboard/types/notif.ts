// app/dashboard/types/notif.ts

export type NotifItem = {
  id: string;
  title: string;
  text: string;
  time: string;
  avatar?: string;         // gönderici avatar (sabit mesajlardaki)
  initial?: string;        // fallback harf
  unread?: boolean;        // okunmamış mı
  isLocal?: boolean;       // bu cihazda yeni oluşturulmuş mesaj mı
  gender?: "male" | "female"; // local mesaj için hangi placeholder avatar
};
