// -------- types ----------
export type StudentItem = {
  id: string;
  name: string;
  photo?: string;                 // /public/students/*.jpg
  firstCorrectTime: string;       // "12m" gibi — ilk doğruya ulaşma süresi
  topicCompletionTime: string;    // "2d4h" gibi — bir konuyu tamamlama süresi
};

export type CountEntry = { name: string; count: number };
export type PendingBreakdown = {
  name: string;
  video: number;
  reading: number;
  quiz: number;
  assignment: number;
};

