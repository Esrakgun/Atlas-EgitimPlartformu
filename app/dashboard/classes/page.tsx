"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  MdClass,
  MdPeopleAlt,
  MdAssignment,
  MdSearch,
  MdFilterList,
  MdAdd,
  MdChevronRight,
  MdOutlineAccessTime,
  MdOutlineRoom,
  MdOutlineMoreVert,
  MdCheckCircle,
} from "react-icons/md";

import { CLASSES, LESSONS } from "@/app/dashboard/constants/classes";
import type { ClassItem, LessonItem } from "@/app/dashboard/types/classes";





/** ---------- SAYFA ---------- */
export default function ClassesPage() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"classes" | "lessons">("classes");
  const [grade, setGrade] = useState<"Tümü" | "9. Sınıf" | "10. Sınıf" | "11. Sınıf">("Tümü");
  const [status, setStatus] = useState<"Tümü" | "Planlandı" | "Tamamlandı" | "İptal">("Tümü");

  const filteredClasses = useMemo(() => {
    return CLASSES.filter(
      (c) =>
        (grade === "Tümü" || c.grade === grade) &&
        (q === "" ||
          c.name.toLowerCase().includes(q.toLowerCase()) ||
          c.teacher.toLowerCase().includes(q.toLowerCase()))
    );
  }, [q, grade]);

  const filteredLessons = useMemo(() => {
    return LESSONS.filter(
      (l) =>
        (status === "Tümü" || l.status === status) &&
        (q === "" ||
          l.course.toLowerCase().includes(q.toLowerCase()) ||
          l.teacher.toLowerCase().includes(q.toLowerCase()) ||
          l.className.toLowerCase().includes(q.toLowerCase()))
    );
  }, [q, status]);

  return (
    <div className="space-y-6">
      {/* Başlık + Aksiyonlar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-white">Sınıflar & Dersler</h1>
          <p className="text-sm text-zinc-400">
            Sınıfları, ders programlarını ve öğretmenleri tek ekrandan yönetin.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* linear -> gradient */}
          <button className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-cyan-600 to-cyan-500 px-3 py-2 text-sm font-medium text-white hover:scale-[1.02] hover:brightness-110 transition">
            <MdAdd className="text-base" />
            Yeni Sınıf
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm text-white ring-1 ring-white/10 hover:bg-white/15 transition">
            <MdFilterList className="text-base" />
            Filtreler
          </button>
        </div>
      </div>

      {/* KPI Kutuları */}
      <div className="grid gap-3 sm:grid-cols-3">
        <KPI title="Toplam Sınıf" value={CLASSES.length} />
        <KPI title="Toplam Öğrenci" value={CLASSES.reduce((a, b) => a + b.students, 0)} />
        <KPI title="Bu Hafta Ders" value={LESSONS.length} />
      </div>

      {/* Arama + Tablar + Hızlı Filtreler */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <MdSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Sınıf/öğretmen/ders ara…"
            className="pl-9 pr-3 py-2 rounded-lg bg-white/5 ring-1 ring-white/10 text-sm outline-none placeholder:text-zinc-500 focus:ring-cyan-500/40"
          />
        </div>

        {/* Tablar */}
        <div className="flex items-center rounded-lg bg-white/5 ring-1 ring-white/10 p-1 text-white">
          <TabButton active={tab === "classes"} onClick={() => setTab("classes")}>
            <MdClass className="text-base" /> Sınıflar
          </TabButton>
          <TabButton active={tab === "lessons"} onClick={() => setTab("lessons")}>
            <MdAssignment className="text-base" /> Dersler
          </TabButton>
        </div>

        {/* Hızlı filtreler */}
        {tab === "classes" ? (
          <div className="flex items-center gap-2 ">
            {(["Tümü", "9. Sınıf", "10. Sınıf", "11. Sınıf"] as const).map((g) => (
              <Chip key={g} active={grade === g} onClick={() => setGrade(g)}>
                {g}
              </Chip>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {(["Tümü", "Planlandı", "Tamamlandı", "İptal"] as const).map((s) => (
              <Chip key={s} active={status === s} onClick={() => setStatus(s)}>
                {s}
              </Chip>
            ))}
          </div>
        )}
      </div>

      {/* İçerik */}
      {tab === "classes" ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filteredClasses.map((c) => (
            <ClassCard key={c.id} item={c} />
          ))}
          {filteredClasses.length === 0 && <EmptyState text="Aramanızla eşleşen sınıf bulunamadı." />}
        </div>
      ) : (
        <div className="rounded-xl bg-white/5 ring-1 ring-white/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-left text-zinc-300">
              <tr>
                <Th>Ders</Th>
                <Th>Sınıf</Th>
                <Th>Öğretmen</Th>
                <Th>Tarih</Th>
                <Th>Saat</Th>
                <Th>Süre</Th>
                <Th>Yer</Th>
                <Th>Durum</Th>
                <Th className="text-right ">Aksiyon</Th>
              </tr>
            </thead>
            <tbody>
              {filteredLessons.map((l) => (
                <tr key={l.id} className="border-t border-white/10 hover:bg-white/5 text-white">
                  <Td>{l.course}</Td>
                  <Td>{l.className}</Td>
                  <Td>{l.teacher}</Td>
                  <Td>{formatDate(l.date)}</Td>
                  <Td>{l.time}</Td>
                  <Td>{l.durationMin} dk</Td>
                  <Td>{l.room}</Td>
                  <Td>
                    <StatusBadge status={l.status} />
                  </Td>
                  <Td className="text-right">
                    <button className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-white/5 ring-1 ring-white/10 hover:bg-white/10 text-white">
                      Detay <MdChevronRight />
                    </button>
                  </Td>
                </tr>
              ))}
              {filteredLessons.length === 0 && (
                <tr>
                  <td colSpan={9} className="p-6">
                    <EmptyState text="Aramanızla eşleşen ders bulunamadı." />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/** ---------- ALT BİLEŞENLER ---------- */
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
      className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm rounded-md transition ${
        active ? "bg-cyan-600 text-white" : "text-white/80 hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  );
}

function Chip({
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
      className={`rounded-full px-3 py-1 text-xs ring-1 transition ${
        active ? "bg-cyan-600 text-white ring-cyan-500/40" : "bg-white/5 text-white/80 ring-white/10 hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  );
}

function ClassCard({ item }: { item: ClassItem }) {
  return (
    <div className="group rounded-2xl p-4 bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* linear -> gradient */}
          <div className={`h-10 w-10 shrink-0 rounded-xl bg-linear-to-br ${item.color} grid place-items-center text-white shadow-md`}>
            <MdClass />
          </div>
          <div>
            <div className="text-white font-medium">{item.name}</div>
            <div className="text-xs text-zinc-400">{item.grade} • {item.teacher}</div>
          </div>
        </div>
        <button className="text-white/60 hover:text-white">
          <MdOutlineMoreVert />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        <InfoPill icon={<MdPeopleAlt />} label={`${item.students} öğrenci`} />
        <InfoPill icon={<MdOutlineRoom />} label={`Salon ${item.room}`} />
        <InfoPill icon={<MdOutlineAccessTime />} label={item.schedule} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        {/* linear -> gradient */}
        <Link
          href={`/dashboard/classes/${item.id}`}
          className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-cyan-600 to-cyan-500 px-3 py-1.5 text-xs font-medium text-white hover:scale-[1.02] hover:brightness-110 transition"
        >
          Detay
          <MdChevronRight className="text-sm" />
        </Link>

        {/* Fosfor sarı — siyah fonda %100 görünür */}
        <div className="inline-flex items-center gap-1 rounded-md bg-yellow-400 px-2 py-1 text-[12px] font-semibold text-black ring-2 ring-yellow-300 shadow-[0_0_14px_rgba(250,204,21,0.75)]">
          <MdCheckCircle className="text-black" />
          Aktif
        </div>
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

function StatusBadge({ status }: { status: LessonItem["status"] }) {
  const map = {
    Planlandı: "bg-sky-500/10 text-sky-300 ring-sky-500/20",
    Tamamlandı: "bg-emerald-500/10 text-emerald-300 ring-emerald-500/20",
    İptal: "bg-rose-500/10 text-rose-300 ring-rose-500/20",
  } as const;
  const cls = map[status] ?? "bg-white/5 text-white/80 ring-white/10";
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-1 text-[11px] ring-1 ${cls}`}>
      {status}
    </span>
  );
}

function Th({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <th className={`px-3 py-2 text-xs font-medium ${className}`}>{children}</th>;
}
function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-3 py-2 ${className}`}>{children}</td>;
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="col-span-full flex items-center justify-center rounded-xl bg-white/5 p-6 text-sm text-zinc-400 ring-1 ring-white/10">
      {text}
    </div>
  );
}

/** yardımcı */
function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("tr-TR", { year: "numeric", month: "2-digit", day: "2-digit" });
}
