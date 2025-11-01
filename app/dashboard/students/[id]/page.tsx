"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

import { STUDENTS } from "@/app/dashboard/constants/students";

export default function StudentDetailPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const student = useMemo(() => {
    return STUDENTS.find((s) => s.id === id);
  }, [id]);

  // --- Öğrenci bulunamadı state'i (neon card ortada) ---
  if (!student) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-8">
        <div className="bg-[#1e1b4b] relative rounded-2xl p-6 w-full max-w-md text-center ring-2 ring-cyan-400/40 shadow-[0_0_30px_rgba(34,211,238,0.4)]">
          <div className="text-sm text-white/50 mb-1 tracking-wide uppercase">
            Geçersiz ID
          </div>
          <div className="text-xl font-semibold text-white mb-2">
            Öğrenci bulunamadı
          </div>
          <div className="text-white/60 text-[13px]">
            Aradığın kayıt sistemde yok. (ID:{" "}
            <span className="text-cyan-300 font-mono">{id}</span>)
          </div>
        </div>
      </div>
    );
  }

  // --- Normal detay ekranı ---
  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-8">
      <div className="max-w-[800px] mx-auto space-y-8">

        {/* üst blok: profil */}
        <section className="bg-[#1e1b4b] rounded-2xl p-6 ring-1 ring-white/10 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden ring-2 ring-cyan-400/40 shadow-[0_0_25px_rgba(34,211,238,0.5)]">
              <Image
                src={student.photo || "/students/default.jpg"}
                alt={student.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex-1">
              <div className="text-2xl font-semibold text-white">
                {student.name}
              </div>
              <div className="text-sm text-white/60">
                Öğrenci
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <InfoRow
                  label="İlk doğru süresi"
                  value={student.firstCorrectTime}
                />
                <InfoRow
                  label="Konu durumu"
                  value={student.topicCompletionTime}
                />
              </div>
            </div>
          </div>
        </section>

        {/* alt blok: özet */}
        <section className="bg-[#1e1b4b] rounded-2xl p-6 ring-1 ring-white/10 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
          <div className="text-lg font-medium text-white mb-2">
            Genel Durum
          </div>
          <div className="text-sm text-white/70 leading-relaxed">
            Bu öğrenci ilk doğru cevaba
            {" "}
            <span className="text-cyan-300 font-semibold">
              {student.firstCorrectTime}
            </span>
            {" "}
            içinde ulaştı. Güncel konu durumu:
            {" "}
            <span className="text-cyan-300 font-semibold">
              {student.topicCompletionTime}
            </span>
            .
          </div>
        </section>

      </div>
    </div>
  );
}

/* küçük bilgi kartları */
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/5 rounded-lg px-3 py-2 ring-1 ring-white/10 flex flex-col">
      <span className="text-[11px] uppercase tracking-wide text-white/50">
        {label}
      </span>
      <span className="text-white font-semibold">{value}</span>
    </div>
  );
}
