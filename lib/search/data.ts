// /lib/search/data.ts

import { CLASSES } from "@/app/dashboard/constants/classes";
import { EXAMS } from "@/app/dashboard/constants/exams";
import { TEACHERS } from "@/app/dashboard/constants/teachers";
import { STUDENTS } from "@/app/dashboard/constants/students";
import type { SearchResultItem } from "./types";


// Sınıfları SearchResultItem formatına çevir
function mapClasses(): SearchResultItem[] {
  return CLASSES.map((c) => ({
    id: c.id,
    label: c.name, // "Matematik A"
    type: "Sınıf",
    href: `/dashboard/classes/${c.id}`,
    meta: `${c.grade} • ${c.teacher}`, // "9. Sınıf • Ahmet Demir"
  }));
}

// Sınavları SearchResultItem formatına çevir
function mapExams(): SearchResultItem[] {
  return EXAMS.map((e) => ({
    id: e.id,
    label: e.title, // "Türkçe Deneme"
    type: "Sınav",
    href: `/dashboard/exams/${e.id}`,
    meta: `${e.grade} • ${e.subject}`, // "9. Sınıf • Türkçe"
  }));
}

// Öğretmenleri SearchResultItem formatına çevir
function mapTeachers(): SearchResultItem[] {
  return TEACHERS.map((t) => ({
    id: t.id,
    label: t.name, // "Ahmet Demir"
    type: "Öğretmen",
    href: `/dashboard/teachers/${t.id}`,
    meta: `${t.subject} • ${t.experience} yıl`, // "Matematik • 8 yıl"
  }));
}

// Öğrencileri SearchResultItem formatına çevir
function mapStudents(): SearchResultItem[] {
  return STUDENTS.map((s) => ({
    id: s.id,
    label: s.name, // "Ece Yılmaz"
    type: "Öğrenci",
    href: `/dashboard/students/${s.id}`,
    meta: `İlk doğru: ${s.firstCorrectTime} • ${s.topicCompletionTime}`,
  }));
}

// Tek unified array
export const SEARCH_DATA: SearchResultItem[] = [
  ...mapClasses(),
  ...mapExams(),
  ...mapTeachers(),
  ...mapStudents(),
];
