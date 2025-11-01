import type { ClassItem, LessonItem } from "@/app/dashboard/types/classes";

export const CLASSES: ClassItem[] = [
  { id: "c1", name: "Matematik A", grade: "9. Sınıf", teacher: "Ahmet Demir", students: 28, room: "203", schedule: "Pzt/Çrş 10:00–11:30", color: "from-cyan-500 to-cyan-600" },
  { id: "c2", name: "Fizik B", grade: "10. Sınıf", teacher: "Elif Yalçın", students: 24, room: "Lab-2", schedule: "Sal/Per 13:00–14:30", color: "from-violet-500 to-violet-600" },
  { id: "c3", name: "Türk Dili", grade: "9. Sınıf", teacher: "Mehmet Kaya", students: 30, room: "105", schedule: "Pzt/Çrş 14:00–15:00", color: "from-emerald-500 to-emerald-600" },
  { id: "c4", name: "Coğrafya", grade: "11. Sınıf", teacher: "Zeynep Arslan", students: 22, room: "304", schedule: "Çrş/Cum 09:00–10:00", color: "from-orange-500 to-orange-600" },
  { id: "c5", name: "Kimya C", grade: "10. Sınıf", teacher: "Duygu Öz", students: 26, room: "Lab-1", schedule: "Sal/Cum 11:00–12:30", color: "from-fuchsia-500 to-fuchsia-600" },
  { id: "c6", name: "İngilizce", grade: "9. Sınıf", teacher: "John Smith", students: 31, room: "Eng-1", schedule: "Per/Cum 10:00–11:00", color: "from-sky-500 to-sky-600" },
  
];

export const LESSONS: LessonItem[] = [
  { id: "l1", course: "Matematik", className: "9A", teacher: "Ahmet Demir", date: "2025-10-23", time: "10:00", durationMin: 90, room: "203", status: "Planlandı" },
  { id: "l2", course: "Fizik", className: "10B", teacher: "Elif Yalçın", date: "2025-10-23", time: "13:00", durationMin: 90, room: "Lab-2", status: "Planlandı" },
  { id: "l3", course: "Türk Dili", className: "9C", teacher: "Mehmet Kaya", date: "2025-10-22", time: "14:00", durationMin: 60, room: "105", status: "Tamamlandı" },
  { id: "l4", course: "Coğrafya", className: "11A", teacher: "Zeynep Arslan", date: "2025-10-24", time: "09:00", durationMin: 60, room: "304", status: "Planlandı" },
  { id: "l5", course: "Kimya", className: "10C", teacher: "Duygu Öz", date: "2025-10-25", time: "11:00", durationMin: 90, room: "Lab-1", status: "Planlandı" },
  { id: "l6", course: "İngilizce", className: "9A", teacher: "John Smith", date: "2025-10-24", time: "10:00", durationMin: 60, room: "Eng-1", status: "Planlandı" },
];
