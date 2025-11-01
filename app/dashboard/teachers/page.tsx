"use client";

import Image from "next/image";
import { TEACHERS } from "@/app/dashboard/constants/teachers";
import { LESSONS } from "@/app/dashboard/constants/classes";
import { useMemo } from "react";

export default function TeachersLeaderboard() {
  const teacherStats = useMemo(() => {
    return TEACHERS.map((t) => {
      const open = LESSONS.filter(
        (l) => l.teacher === t.name && l.status === "Planlandı"
      ).length;
      const closed = LESSONS.filter(
        (l) => l.teacher === t.name && l.status === "Tamamlandı"
      ).length;

      return { ...t, open, closed };
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-10">
      <h1 className="text-2xl font-bold mb-10">👩‍🏫 Öğretmen Performans Tablosu</h1>

      {/* aralıklar artırıldı */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
        {teacherStats.map((t) => (
          <div
            key={t.id}
            className="bg-[#1e1b4b] rounded-2xl p-6 shadow-lg flex flex-col items-center text-center 
                       hover:scale-[1.03] transition border border-transparent hover:border-cyan-400/40"
          >
            {/* FOTO */}
            {t.photo ? (
              <Image
                src={t.photo}
                alt={t.name}
                width={250}
                height={250}
                className="rounded-xl object-cover mb-5"
              />
            ) : (
              <div className="w-36 h-36 rounded-xl bg-cyan-700/40 flex items-center justify-center text-3xl font-bold mb-5">
                {t.name.charAt(0)}
              </div>
            )}

            <div className="text-lg font-semibold">{t.name}</div>
            <div className="text-sm text-white/70 mb-4">{t.subject}</div>

            <div className="w-full space-y-3 text-sm">
              <div className="bg-white/5 px-3 py-2 rounded-md flex justify-between">
                <span className="text-white/70">Planlı Ders</span>
                <span className="font-bold">{t.open}</span>
              </div>

              <div className="bg-white/5 px-3 py-2 rounded-md flex justify-between">
                <span className="text-white/70">Tamamlanan</span>
                <span className="font-bold text-cyan-300">{t.closed}</span>
              </div>

              <div className="bg-white/5 px-3 py-2 rounded-md flex justify-between">
                <span className="text-white/70">Deneyim</span>
                <span className="font-bold">{t.experience} yıl</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
