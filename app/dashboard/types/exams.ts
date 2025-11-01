// /app/dashboard/types/exams.ts

export type ExamStatus = "Planlandı" | "Tamamlandı" | "İptal";
export type ExamType = "Yazılı" | "Quiz" | "Deneme" | "Performans";

export type Exam = {
  id: string;
  title: string;
  type: ExamType;
  subject: string;
  grade: string;
  date: string;   // YYYY-MM-DD
  time: string;   // HH:mm
  durationMin: number;
  room: string;
  status: ExamStatus;
  questions: number;
};
