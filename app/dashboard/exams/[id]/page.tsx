"use client";

import { useParams } from "next/navigation";
import { EXAMS } from "@/app/dashboard/constants/exams";
import type { Exam } from "@/app/dashboard/types/exams";

function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("tr-TR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export default function ExamDetailPage() {
  const params = useParams();
  const examId = params.id as string;

  const exam: Exam | undefined = EXAMS.find((e) => e.id === examId);

  if (!exam) {
    return (
      <main className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-center space-y-4 text-center p-8">
        <div className="text-2xl font-semibold text-rose-400">
          Sınav bulunamadı
        </div>
        <div className="text-white/60 text-sm">
          Geçersiz ID: <span className="text-white font-mono">{examId}</span>
        </div>
      </main>
    );
  }


  return (
    <main className="min-h-screen bg-[#0f172a] text-white p-8 space-y-8">
      <section className="flex flex-col gap-2">
        <div className="text-xl font-semibold text-white">{exam.title}</div>
        <div className="text-sm text-white/60">
          {exam.subject} • {exam.grade}
        </div>
        <div className="text-[11px] text-white/40 uppercase tracking-wide">
          ID: {exam.id}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <InfoCard label="Durum" value={exam.status} />
        <InfoCard label="Tür" value={exam.type} />
        <InfoCard label="Tarih" value={formatDate(exam.date)} />
        <InfoCard label="Saat" value={`${exam.time} (${exam.durationMin} dk)`} />
        <InfoCard label="Sınıf" value={exam.grade} />
        <InfoCard label="Sınav Yeri" value={exam.room} />
      </section>

      <section className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-4 max-w-xl space-y-3">
        <div className="text-sm font-semibold text-white">Soru Bilgisi</div>
        <div className="text-white/70 text-sm flex items-center justify-between">
          <span>Toplam Soru</span>
          <span className="font-semibold text-white">{exam.questions}</span>
        </div>
        <p className="text-[12px] text-white/50 leading-relaxed">
          Bu alana daha sonra “hangi kazanımlar ölçüldü, zorluk dağılımı,
          ortalama başarı yüzdesi” gibi analitik bilgiler gelecek.
        </p>
      </section>

      <section className="text-[11px] text-white/40 leading-relaxed max-w-xl">
        Bu ekran şu an mock veriyle çalışıyor. Bir sonraki adımda FireBaseStoreden
        <code> exams </code> koleksiyonundan <code>{examId}</code> verisini
        çekip dinamik hale getireceğiz.
      </section>

    </main>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-4">
      <div className="text-[11px] tracking-widest text-white/60 uppercase">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold text-white">{value}</div>
    </div>
  );
}
