"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import clsx from "clsx";
// import {MdInsights} from "react-icons/md";
import {
  MdDashboard, MdClass, MdAssignment, MdPersonOutline, MdPeopleAlt,
  MdEventAvailable, MdAssessment, MdMessage, MdPublic, MdCloud,
  MdLibraryBooks, MdArticle, MdChevronRight
} from "react-icons/md";


const middleItems = [
  { href: "/dashboard/classes",    label: "Sınıflar & Dersler",           icon: MdClass },
  { href: "/dashboard/exams",      label: "Sınavlar & Testler",           icon: MdAssignment },
  { href: "/dashboard/teachers",   label: "Öğretmenler",                  icon: MdPersonOutline },
  { href: "/dashboard/students",   label: "Öğrenciler",                   icon: MdPeopleAlt },
  { href: "/dashboard/attendance", label: "Devamsızlık",                  icon: MdEventAvailable },
  { href: "/dashboard/reports",    label: "Raporlar",                     icon: MdAssessment },
  { href: "/dashboard/messages",   label: "Mesajlar / İletişim",          icon: MdMessage },
  { href: "/dashboard/social",     label: "Sosyal Ağlar & Etkinlikler",   icon: MdPublic },
  { href: "/dashboard/library",    label: "Kütüphane",                    icon: MdLibraryBooks },
  // { href: "/dashboard/insights",   label: "İçgörüler",                    icon: MdInsights },
];

const extraItems = [
  { href: "/dashboard/weather", label: "Hava Durumu", icon: MdCloud },
  { href: "/dashboard/news",    label: "News",        icon: MdArticle },
];

const topItem = { href: "/dashboard", label: "Gösterge Paneli", icon: MdDashboard };

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className={clsx(
        "hidden md:flex flex-col w-[260px] h-screen sticky top-0",
        "bg-linear-to-b from-[#1a1442] to-[#312e81]", // <- düzeltildi
        "border-r border-[#312e81]",
        "shadow-[0_0_15px_rgba(79,70,229,0.25)]"
      )}
    >
      <div className="px-3 pt-3">
        <MenuRow href={topItem.href} label={topItem.label} Icon={topItem.icon} active={pathname === topItem.href} rightChevron />
      </div>

      <div className="px-4 mt-3">
        <span className="text-[10px] tracking-widest text-white/40 select-none">GENERAL</span>
      </div>

      <nav className="flex-1 flex flex-col px-3 gap-2 mt-2 overflow-y-auto">
        {middleItems.map(({ href, label, icon: Icon }) => (
          <MenuRow key={href} href={href} label={label} Icon={Icon} active={pathname === href} rightChevron />
        ))}
      </nav>

      <div className="p-3 mt-auto">
        <div className="px-1 mb-2">
          <span className="text-[10px] tracking-widest text-white/40 select-none">EXTRA</span>
        </div>
        <div className="space-y-2">
          {extraItems.map(({ href, label, icon: Icon }) => (
            <MenuRow key={href} href={href} label={label} Icon={Icon} active={pathname === href} />
          ))}
        </div>
      </div>
    </aside>
  );
}
function MenuRow({
  href, label, Icon, active, rightChevron = false,
}: {
  href: string; label: string; Icon: React.ComponentType<{ className?: string }>;
  active: boolean; rightChevron?: boolean;
}) {
  const isMessages = href === "/dashboard/messages";
  const unreadCount = 5;

  return (
    <Link href={href} className="relative group block">
      <motion.div
        initial={false}
        whileHover={{ scale: 1.02 }}
        animate={{ scale: active ? 1.01 : 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 20, mass: 0.6 }}
        className={clsx(
          "flex items-center justify-between rounded-lg px-3 py-2",
          "border transition-colors",
          active
            ? "bg-[#2a2269]/80 border-[#4b46a3] shadow-inner"
            : "bg-transparent border-transparent hover:bg-[#2a2269]/70 hover:border-[#4b46a3]"
        )}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <Icon
              className={clsx(
                "text-xl",
                active ? "text-cyan-400" : "text-zinc-300 group-hover:text-white"
              )}
            />
            {/* 🌸 PEMBE bildirim rozeti */}
            {isMessages && unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#f472b6] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center ring-2 ring-[#1a1442] shadow-md">
                {unreadCount}
              </span>
            )}
          </div>
          <span
            className={clsx("text-sm font-medium", active ? "text-white" : "text-zinc-300")}
          >
            {label}
          </span>
        </div>
        {rightChevron && (
          <MdChevronRight className="text-white/40 group-hover:text-white/70 text-base" />
        )}
      </motion.div>
      <span className="pointer-events-none absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg shadow-[0_0_28px_6px_rgba(56,189,248,0.22)] ring-1 ring-cyan-500/20" />
    </Link>
  );
}

