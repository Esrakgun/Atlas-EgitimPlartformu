import { Profile } from "@/app/dashboard/types/profile";

export const INITIAL_PROFILE: Profile = {
  name: "Narla",
  role: "Frontend Developer",
  email: "example@mail.com",
  phone: "05--/ --- -- --",
  location: "",
  language: "Türkçe",
  timezone: "İstanbul /Avrupa",
  bio: "",
  avatar: "",
};

export const LANGUAGE_OPTIONS = ["Türkçe", "English", "Deutsch"];

export const TIMEZONE_OPTIONS = [
  "İstanbul /Anadolu",
  "İstanbul /Avrupa",
  "Berlin",
  "London",
];
