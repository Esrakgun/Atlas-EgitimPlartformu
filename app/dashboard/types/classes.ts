export type ClassItem = {
  id: string;
  name: string;
  grade: string;
  teacher: string;
  students: number;
  room: string;
  schedule: string;
  color: string;
};

export type LessonItem = {
  id: string;
  course: string;
  className: string;
  teacher: string;
  date: string;
  time: string;
  durationMin: number;
  room: string;
  status: "Planlandı" | "Tamamlandı" | "İptal";
};
