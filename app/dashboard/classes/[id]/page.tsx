"use client";

import { useParams } from "next/navigation";
import { CLASSES, LESSONS } from "@/app/dashboard/constants/classes";
import type { ClassItem, LessonItem } from "@/app/dashboard/types/classes";

function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("tr-TR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export default function ClassDetailPage() {
  const params = useParams();
  const classId = params.id as string; // örn: "c1"

  // 1) URL'deki id ile CLASSES içinde eşleşeni bul
  const klass: ClassItem | undefined = CLASSES.find((c) => c.id === classId);

  // 2) Bu sınıfla ilişkili dersleri hesapla
  // elimizde LESSONS'ta classId yok, className var ("9A", "10B"...)
  // CLASSES'ta da name var ("Matematik A"...)
  //
  // şu anda elimizde ortak kesin alan TEACHER.
  // Bu yüzden, o sınıfın öğretmeninin verdiği dersleri listeliyoruz.
  //
  const schedule: LessonItem[] = klass
    ? LESSONS.filter((l) => l.teacher === klass.teacher)
    : [];

  if (!klass) {
    return (
      <main className="min-h-screen bg-[#0f172a] text-white p-8 space-y-6">
        <div className="text-2xl font-semibold text-rose-400">
          Sınıf bulunamadı
        </div>
        <div className="text-white/60 text-sm">
          Geçersiz ID:{" "}
          <span className="text-white font-mono">{classId}</span>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0f172a] text-white p-8 space-y-8">
      {/* Üst Bilgi */}
      <section className="flex flex-col gap-2">
        <div className="text-xl font-semibold text-white">
          {klass.name}
        </div>

        <div className="text-sm text-white/60">
          {klass.grade} • {klass.teacher}
        </div>

        <div className="text-[11px] text-white/40 uppercase tracking-wide">
          ID: {klass.id}
        </div>
      </section>

      {/* Özet Kartları */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <InfoCard label="Sınıf Adı" value={klass.name} />
        <InfoCard label="Seviye" value={klass.grade} />
        <InfoCard
          label="Öğrenci Sayısı"
          value={`${klass.students} öğrenci`}
        />
        <InfoCard
          label="Sorumlu Öğretmen"
          value={klass.teacher}
        />
        <InfoCard label="Sınıf / Salon" value={klass.room} />
        <InfoCard label="Program" value={klass.schedule} />
      </section>

      {/* Ders Listesi */}
      <section className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-4 overflow-x-auto">
        <div className="text-sm font-semibold text-white mb-3">
          Yaklaşan / Geçmiş Dersler
        </div>

        <table className="w-full text-sm min-w-[600px]">
          <thead className="text-left text-zinc-300 bg-white/5">
            <tr>
              <Th>Tarih</Th>
              <Th>Saat</Th>
              <Th>Ders</Th>
              <Th>Öğretmen</Th>
              <Th>Sınıf Etiketi</Th>
              <Th>Süre</Th>
              <Th>Yer</Th>
              <Th>Durum</Th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((l) => (
              <tr
                key={l.id}
                className="border-t border-white/10 hover:bg-white/5 text-white"
              >
                <Td>{formatDate(l.date)}</Td>
                <Td>{l.time}</Td>
                <Td>{l.course}</Td>
                <Td>{l.teacher}</Td>
                <Td>{l.className}</Td>
                <Td>{l.durationMin} dk</Td>
                <Td>{l.room}</Td>
                <Td>
                  <StatusBadge status={l.status} />
                </Td>
              </tr>
            ))}

            {schedule.length === 0 && (
              <tr>
                <td
                  className="p-6 text-center text-zinc-400"
                  colSpan={8}
                >
                  Bu sınıf için planlı ders bulunamadı.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <section className="text-[11px] text-white/40 leading-relaxed max-w-xl">
        Bu ekran şu an mock veriyle çalışıyor. Firestore aşamasında
        LESSONS içine classId (ör: "c1") ekleyeceğiz ve filtreyi direkt
        classId ile yapacağız, öğretmene göre değil.
      </section>
    </main>
  );
}

/* küçük yardımcı bileşenler - sadece bu sayfaya özel */
function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-4">
      <div className="text-[11px] tracking-widest text-white/60 uppercase">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold text-white">
        {value}
      </div>
    </div>
  );
}

function Th({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <th className={`px-3 py-2 text-xs font-medium ${className}`}>
      {children}
    </th>
  );
}
function Td({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <td className={`px-3 py-2 ${className}`}>{children}</td>;
}

function StatusBadge({ status }: { status: LessonItem["status"] }) {
  const map = {
    Planlandı:
      "bg-sky-500/10 text-sky-300 ring-sky-500/20",
    Tamamlandı:
      "bg-emerald-500/10 text-emerald-300 ring-emerald-500/20",
    İptal:
      "bg-rose-500/10 text-rose-300 ring-rose-500/20",
  } as const;

  const cls =
    map[status] ?? "bg-white/5 text-white/80 ring-white/10";

  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-1 text-[11px] ring-1 ${cls}`}
    >
      {status}
    </span>
  );
}
