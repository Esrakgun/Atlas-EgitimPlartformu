// tipleri dışarıdan import et
import type { StudentItem, CountEntry, PendingBreakdown } from "@/app/dashboard/types/students";

// -------- 5 ÖĞRENCİ KARTI ----------
export const STUDENTS: StudentItem[] = [
  { 
    id: "st1", 
    name: "Ece Yılmaz",  
    photo: "/students/1.jpg", 
    firstCorrectTime: "12sn",  
    topicCompletionTime: "Tamamlandı" 
  },
  { 
    id: "st2", 
    name: "Mert Özkan",  
    photo: "/students/7.jpg", 
    firstCorrectTime: "28sn",  
    topicCompletionTime: "Tamamlandı" 
  },
  { 
    id: "st3", 
    name: "Zeynep Kara", 
    photo: "/students/3.jpg", 
    firstCorrectTime: "150sn", 
    topicCompletionTime: "Devam Ediyor" 
  },
  { 
    id: "st4",
    name: "Ayşe Demir",  
    photo: "/students/2.jpg", 
    firstCorrectTime: "180sn",  
    topicCompletionTime: "Tamamlandı" 
  },
  { 
    id: "st5", 
    name: "Kerem Aydın", 
    photo: "/students/8.jpg", 
    firstCorrectTime: "190sn",  
    topicCompletionTime: "Devam Ediyor" 
  },
  { 
    id: "st6", 
    name: "Selim Aksoy", 
    photo: "/students/5.png", 
    firstCorrectTime: "95sn",  
    topicCompletionTime: "Tamamlandı" 
  },
  { 
    id: "st7", 
    name: "Canan Yıldırım", 
    photo: "/students/6.jpg", 
    firstCorrectTime: "110sn",  
    topicCompletionTime: "Devam Ediyor" 
  },
  { 
    id: "st8", 
    name: "Deniz Er", 
    photo: "/students/9.jpg", 
    firstCorrectTime: "75sn",  
    topicCompletionTime: "Tamamlandı" 
  }
];


// -------- BUGÜN TAMAMLANAN KAYNAK ----------
export const COMPLETED_TODAY: CountEntry[] = [
  { name: "Ece",   count: 6 },
  { name: "Kerem", count: 5 },
  { name: "Mert",  count: 3 },
  { name: "Zeynep",count: 3 },
  { name: "Ayşe",  count: 2 },
];

// -------- BEKLEYEN İŞLER ----------
export const PENDING_BY_STUDENT: PendingBreakdown[] = [
  { name: "Ece",    video: 1, reading: 0, quiz: 1, assignment: 0 },
  { name: "Kerem",  video: 0, reading: 1, quiz: 0, assignment: 1 },
  { name: "Zeynep", video: 0, reading: 2, quiz: 0, assignment: 0 },
  { name: "Mert",   video: 1, reading: 0, quiz: 1, assignment: 0 },
  { name: "Ayşe",   video: 0, reading: 0, quiz: 1, assignment: 1 },
];

// -------- GÜNLÜK ORT. ÇALIŞMA SÜRESİ ----------
export const STUDY_TIME_SERIES: { date: string; hours: number }[] = [
  { date: "23 Sep", hours: 1.2 },
  { date: "24 Sep", hours: 2.1 },
  { date: "25 Sep", hours: 1.0 },
  { date: "26 Sep", hours: 2.6 },
  { date: "27 Sep", hours: 3.8 },
  { date: "28 Sep", hours: 3.2 },
  { date: "29 Sep", hours: 0.9 },
];

// -------- DENEME SONUÇLARI (grafik için) ----------
export const MOCK_SCORES_MERGED = [
  { date: "23 Sep", P1: 62, P2: 58, P3: 54 },
  { date: "25 Sep", P1: 74, P2: 70, P3: 63 },
  { date: "27 Sep", P1: 68, P2: 66, P3: 61 },
  { date: "29 Sep", P1: 71, P2: 69, P3: 65 },
];


// -------- BUGÜN ORT. BAŞARI (Gauge) ----------
export const TODAY_AVG_SUCCESS = {
  label: "69%", 
  value: 69,    
  max: 100,
};
