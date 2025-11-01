export type NotificationItem = {
  id: number;
  title: string;
  text: string;
  time: string;
  avatar?: string;   // opsiyonel: görsel yolu
  initial?: string;  // avatar yoksa ilk harf
  read?: boolean;
};

export type HeaderConfig = {
  title: string;
  homeHref: string;
  logoSrc: string;
  badgeColorClass?: string; // örn: "bg-pink-500"
};

export type CurrentUser = {
  name: string;
  avatar?: string;
  initial: string;
};
