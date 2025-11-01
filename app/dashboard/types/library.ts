// types/library.ts

export interface BlogCardProps {
  id: string | number;
  title: string;
  excerpt: string;
  tags: string[];
  readTime: string; // örnek: "3 dk"
  date: string; // örnek: "24 Ekim 2025"
  coverImage?: string; // örnek: "/assets/blog/foo.jpg"
}
