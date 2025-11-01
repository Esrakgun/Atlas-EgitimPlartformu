"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

import { TEACHERS } from "@/app/dashboard/constants/teachers";

export default function TeacherDetailPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const teacher = useMemo(() => {
    return TEACHERS.find((t) => t.id === id);
  }, [id]);

  // öğretmen bulunamadı (neon mor)
  if (!teacher) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-8">
        <div className="bg-[#1e1b4b] relative rounded-2xl p-6 w-full max-w-md text-center ring-2 ring-violet-400/40 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
          <div className="text-sm text-white/50 mb-1 tracking-wide uppercase">
            Geçersiz ID
          </div>
          <div className="text-xl font-semibold text-white mb-2">
            Öğretmen bulunamadı
          </div>
          <div className="text-white/60 text-[13px]">
            Aradığın kayıt sistemde yok. (ID:{" "}
            <span className="text-violet-300 font-mono">{id}</span>)
          </div>
        </div>
      </div>
    );
  }

  // normal detay
  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-8">
      <div className="max-w-[800px] mx-auto space-y-8">

        {/* üst blok - profil */}
        <section className="bg-[#1e1b4b] rounded-2xl p-6 ring-1 ring-white/10 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden ring-2 ring-violet-400/40 shadow-[0_0_25px_rgba(168,85,247,0.6)]">
              {teacher.photo ? (
                <Image
                  src={teacher.photo}
                  alt={teacher.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-violet-600/30 flex items-center justify-center text-white text-xl font-semibold">
                  {teacher.name.charAt(0)}
                </div>
              )}
            </div>

            <div className="flex-1">
              <div className="text-2xl font-semibold text-white">
                {teacher.name}
              </div>
              <div className="text-sm text-white/60">
                {teacher.subject}
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <InfoRow label="Deneyim" value={`${teacher.experience} yıl`} />
                <InfoRow label="E-posta" value={teacher.email || "-"} />
                <InfoRow label="Telefon" value={teacher.phone || "-"} />
              </div>
            </div>
          </div>
        </section>

        {/* alt blok - özet */}
        <section className="bg-[#1e1b4b] rounded-2xl p-6 ring-1 ring-white/10 shadow-[0_0_15px_rgba(168,85,247,0.25)]">
          <div className="text-lg font-medium text-white mb-2">
            Genel Durum
          </div>
          <div className="text-sm text-white/70 leading-relaxed">
            {teacher.name} şu anda{" "}
            <span className="text-violet-300 font-semibold">
              {teacher.subject}
            </span>{" "}
            alanında ders veriyor. Toplam deneyimi{" "}
            <span className="text-violet-300 font-semibold">
              {teacher.experience} yıl
            </span>
            .
          </div>
        </section>

      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/5 rounded-lg px-3 py-2 ring-1 ring-white/10 flex flex-col">
      <span className="text-[11px] uppercase tracking-wide text-white/50">
        {label}
      </span>
      <span className="text-white font-semibold break-all">
        {value}
      </span>
    </div>
  );
}
