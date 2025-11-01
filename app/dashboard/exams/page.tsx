"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  MdAssignment,
  MdSearch,
  MdFilterList,
  MdAdd,
  MdOutlineAccessTime,
  MdOutlineRoom,
  MdOutlineCalendarMonth,
  MdQuiz,
  MdUploadFile,
  MdChevronRight,
  MdContentCopy,
  MdOutlineLibraryBooks,
  MdOutlineSpellcheck,
  MdStar,
} from "react-icons/md";

import { EXAMS, BANK } from "@/app/dashboard/constants/exams";
import type { Exam, ExamStatus, ExamType } from "@/app/dashboard/types/exams";

export default function ExamsPage() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"exams" | "tests" | "bank">("exams");
  const [grade, setGrade] = useState<"Tümü" | "9. Sınıf" | "10. Sınıf">("Tümü");
  const [status, setStatus] = useState<"Tümü" | ExamStatus>("Tümü");
  const [etype, setEtype] = useState<"Tümü" | ExamType>("Tümü");

  const filtered = useMemo(() => {
    return EXAMS.filter((e) =>
      (grade === "Tümü" || e.grade === grade) &&
      (status === "Tümü" || e.status === status) &&
      (etype === "Tümü" || e.type === etype) &&
      (q === "" ||
        e.title.toLowerCase().includes(q.toLowerCase()) ||
        e.subject.toLowerCase().includes(q.toLowerCase()))
    );
  }, [q, grade, status, etype]);

  const bankFiltered = useMemo(() => {
    return BANK.filter((b) =>
      q === "" ||
      b.subject.toLowerCase().includes(q.toLowerCase()) ||
      b.tags.some(t => t.toLowerCase().includes(q.toLowerCase()))
    );
  }, [q]);

  // KPI'lar
  const totalPlanned = EXAMS.filter(e => e.status === "Planlandı").length;
  const completedThisWeek = EXAMS.filter(e => e.status === "Tamamlandı").length;
  const totalQuestions = EXAMS.reduce((a, b) => a + b.questions, 0);

  return (
    <div className="space-y-6">
      {/* Başlık + Aksiyonlar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-white">Sınavlar & Testler</h1>
          <p className="text-sm text-zinc-400">
            Sınav planlama, quiz yönetimi ve soru bankası tek ekranda.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-cyan-600 to-cyan-500 px-3 py-2 text-sm font-medium text-white hover:scale-[1.02] hover:brightness-110 transition">
            <MdAdd className="text-base" /> Yeni Sınav
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-violet-600 to-violet-500 px-3 py-2 text-sm font-medium text-white hover:scale-[1.02] hover:brightness-110 transition">
            <MdUploadFile className="text-base" /> CSV İçe Aktar
          </button>
        </div>
      </div>

      {/* KPI Kutuları */}
      <div className="grid gap-3 sm:grid-cols-3">
        <KPI title="Planlanan Sınav" value={totalPlanned} />
        <KPI title="Bu Hafta Tamamlanan" value={completedThisWeek} />
        <KPI title="Toplam Soru" value={totalQuestions} />
      </div>

      {/* Arama + Tablar + Filtreler */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <MdSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Sınav/konu/etiket ara…"
            className="pl-9 pr-3 py-2 rounded-lg bg-white/5 ring-1 ring-white/10 text-sm outline-none placeholder:text-zinc-500 focus:ring-cyan-500/40"
          />
        </div>

        {/* Tablar */}
        <div className="flex items-center rounded-lg bg-white/5 ring-1 ring-white/10 p-1">
          <TabButton active={tab === "exams"} onClick={() => setTab("exams")}>
            <MdAssignment className="text-base" /> Sınavlar
          </TabButton>
          <TabButton active={tab === "tests"} onClick={() => setTab("tests")}>
            <MdQuiz className="text-base" /> Quiz/Test
          </TabButton>
          <TabButton active={tab === "bank"} onClick={() => setTab("bank")}>
            <MdOutlineLibraryBooks className="text-base" /> Soru Bankası
          </TabButton>
        </div>

        {/* Hızlı Filtreler */}
        {tab !== "bank" ? (
          <>
            <PillGroup
              label="Sınıf"
              options={["Tümü","9. Sınıf","10. Sınıf"]}
              value={grade}
              onChange={setGrade}
            />
            <PillGroup
              label="Durum"
              options={["Tümü","Planlandı","Tamamlandı","İptal"]}
              value={status}
              onChange={setStatus}
            />
            <PillGroup
              label="Tür"
              options={["Tümü","Yazılı","Quiz","Deneme","Performans"]}
              value={etype}
                onChange={setEtype}
            />
            <button className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm text-white ring-1 ring-white/10 hover:bg-white/15 transition">
              <MdFilterList className="text-base" />
              Gelişmiş Filtre
            </button>
          </>
        ) : (
          <div className="text-xs text-zinc-400">
            * Soru bankasında arama alanı, konu ve etiketlere göre sonuçları daraltır.
          </div>
        )}
      </div>

      {/* İçerik */}
      {tab === "exams" && (
        <div className="rounded-xl bg-white/5 ring-1 ring-white/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-left text-zinc-300">
              <tr>
                <Th>Başlık</Th>
                <Th>Tür</Th>
                <Th>Ders</Th>
                <Th>Sınıf</Th>
                <Th>Tarih</Th>
                <Th>Saat</Th>
                <Th>Süre</Th>
                <Th>Yer</Th>
                <Th>Durum</Th>
                <Th className="text-right">Aksiyon</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr
                  key={e.id}
                  className="border-t border-white/10 hover:bg-white/5 text-white"
                >
                  <Td className="font-medium text-white">{e.title}</Td>
                  <Td>{e.type}</Td>
                  <Td>{e.subject}</Td>
                  <Td>{e.grade}</Td>
                  <Td>{formatDate(e.date)}</Td>
                  <Td>{e.time}</Td>
                  <Td>{e.durationMin} dk</Td>
                  <Td>{e.room}</Td>
                  <Td>
                    <StatusBadge status={e.status} />
                  </Td>
                  <Td className="text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/dashboard/exams/${e.id}`}
                        className="inline-flex items-center gap-2 rounded-md bg-linear-to-r from-cyan-600 to-cyan-500 px-3 py-1.5 text-xs font-medium text-white hover:brightness-110 hover:scale-[1.02] transition"
                      >
                        Detay <MdChevronRight />
                      </Link>
                      <button className="inline-flex items-center gap-2 rounded-md bg-white/5 px-3 py-1.5 text-xs text-white ring-1 ring-white/10 hover:bg-white/10">
                        <MdContentCopy /> Kopyala
                      </button>
                    </div>
                  </Td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="p-6 text-center text-zinc-400">
                    Aramanızla eşleşen sınav bulunamadı.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {tab === "tests" && (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered
            .filter((f) => f.type === "Quiz" || f.type === "Deneme")
            .map((e) => (
              <TestCard key={e.id} e={e} />
            ))}

          {filtered.filter((f) => f.type === "Quiz" || f.type === "Deneme")
            .length === 0 && (
            <EmptyState text="Seçilen filtrelere uygun quiz/test bulunamadı." />
          )}
        </div>
      )}

      {tab === "bank" && (
        <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">
          {/* Soru listesi */}
          <div className="rounded-xl bg-white/5 ring-1 ring-white/10 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-white/5 text-left text-zinc-300">
                <tr>
                  <Th>Konu</Th>
                  <Th>Zorluk</Th>
                  <Th>Etiketler</Th>
                  <Th>Güncelleme</Th>
                  <Th className="text-right">Aksiyon</Th>
                </tr>
              </thead>
              <tbody>
                {bankFiltered.map((b) => (
                  <tr
                    key={b.id}
                    className="border-t border-white/10 hover:bg-white/5"
                  >
                    <Td className="font-medium text-white">{b.subject}</Td>
                    <Td>
                      <DiffBadge diff={b.difficulty} />
                    </Td>
                    <Td className="max-w-[340px]">
                      <div className="flex flex-wrap gap-1">
                        {b.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-white/80 ring-1 ring-white/10"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </Td>
                    <Td>{formatDate(b.updatedAt)}</Td>
                    <Td className="text-right">
                      <button className="inline-flex items-center gap-2 rounded-md bg-linear-to-r from-violet-600 to-violet-500 px-3 py-1.5 text-xs font-medium text-white hover:brightness-110 hover:scale-[1.02] transition">
                        <MdOutlineSpellcheck /> Sınava Ekle
                      </button>
                    </Td>
                  </tr>
                ))}

                {bankFiltered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-6">
                      <EmptyState text="Soru bulunamadı. Aramayı veya etiketleri deneyin." />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Sağ panel – İpucu / Son sınavlar */}
          <aside className="space-y-3">
            <TipCard />
            <UpcomingCard />
          </aside>
        </div>
      )}
    </div>
  );
}

/* -------------------- Alt bileşenler -------------------- */

function KPI({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
      <div className="text-[11px] tracking-widest text-white/60">{title}</div>
      <div className="mt-1 text-2xl font-semibold text-white">{value}</div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm rounded-md transition
      ${
        active
          ? "bg-cyan-600 text-white"
          : "text-white/80 hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  );
}

function PillGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];   // readonly: as const ile uyumlu
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-zinc-400">{label}:</span>
      <div className="flex items-center gap-1">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={`rounded-full px-3 py-1 text-xs ring-1 transition
            ${
              value === o
                ? "bg-cyan-600 text-white ring-cyan-500/40"
                : "bg-white/5 text-white/80 ring-white/10 hover:bg-white/10"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: ExamStatus }) {
  const map = {
    Planlandı: "bg-sky-500/10 text-sky-300 ring-sky-500/20",
    Tamamlandı: "bg-emerald-500/10 text-emerald-300 ring-emerald-500/20",
    İptal: "bg-rose-500/10 text-rose-300 ring-rose-500/20",
  } as const;
  const cls = map[status] ?? "bg-white/5 text-white/80 ring-white/10";
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-1 text-[11px] ring-1 ${cls}`}
    >
      {status}
    </span>
  );
}

function DiffBadge({
  diff,
}: {
  diff: "Kolay" | "Orta" | "Zor";
}) {
  const map = {
    Kolay: "bg-emerald-500/10 text-emerald-300 ring-emerald-500/20",
    Orta: "bg-amber-500/10 text-amber-300 ring-amber-500/20",
    Zor: "bg-rose-500/10 text-rose-300 ring-rose-500/20",
  } as const;
  const cls = map[diff];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] ring-1 ${cls}`}
    >
      <MdStar className="text-xs" />
      {diff}
    </span>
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
    <th className={`px-3 py-2 text-xs font-medium ${className}`}>{children}</th>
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

function TestCard({ e }: { e: Exam }) {
  return (
    <div className="group rounded-2xl p-4 bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-white font-medium">{e.title}</div>
          <div className="text-xs text-zinc-400">
            {e.subject} • {e.grade}
          </div>
        </div>
        <StatusBadge status={e.status} />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        <InfoPill
          icon={<MdOutlineCalendarMonth />}
          label={formatDate(e.date)}
        />
        <InfoPill
          icon={<MdOutlineAccessTime />}
          label={`${e.time} • ${e.durationMin} dk`}
        />
        <InfoPill icon={<MdOutlineRoom />} label={e.room} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <Link
          href={`/dashboard/exams/${e.id}`}
          className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-violet-600 to-violet-500 px-3 py-1.5 text-xs font-medium text-white hover:scale-[1.02] hover:brightness-110 transition"
        >
          Detay
          <MdChevronRight className="text-sm" />
        </Link>
        <span className="text-[11px] text-zinc-400">
          Soru: {e.questions}
        </span>
      </div>
    </div>
  );
}

function InfoPill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-2 py-1 ring-1 ring-white/10">
      <span className="text-white/80">{icon}</span>
      <span className="text-zinc-300">{label}</span>
    </div>
  );
}

function TipCard() {
  const tipText =
    "Soru bankasından seçtiğiniz soruları “Sınava Ekle” ile yeni bir sınav taslağına gönderebilirsiniz. " +
    "Zorluk dengesini korumak için Kolay/Orta/Zor dağılımını %40/%40/%20 öneririz.";

  return (
    <div className="rounded-2xl p-4 bg-white/5 ring-1 ring-white/10">
      <div className="text-sm text-white font-medium mb-1">İpucu</div>
      <p className="text-xs text-zinc-300 leading-relaxed">{tipText}</p>
    </div>
  );
}

function UpcomingCard() {
  const next = EXAMS.filter((e) => e.status === "Planlandı").slice(0, 3);
  return (
    <div className="rounded-2xl p-4 bg-white/5 ring-1 ring-white/10">
      <div className="text-sm text-white font-medium mb-2">
        Yaklaşan Sınavlar
      </div>
      <div className="space-y-2">
        {next.map((n) => (
          <div
            key={n.id}
            className="flex items-center justify-between text-xs"
          >
            <div className="text-white/90">{n.title}</div>
            <div className="text-zinc-400">
              {formatDate(n.date)} • {n.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* yardımcı */
function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("tr-TR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="text-center text-zinc-400 py-8 text-sm">
      {text}
    </div>
  );
}

