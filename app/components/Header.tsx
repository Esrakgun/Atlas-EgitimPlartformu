"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MdNotificationsNone, MdClose } from "react-icons/md";

import {
  HEADER_CONFIG,
  CURRENT_USER,
  MOCK_NOTIFS,
  unreadCount,
} from "../dashboard/constants/header";

import SearchBox from "@/app/components/search/SearchBox";

export default function Header() {
  const [open, setOpen] = useState(false); // bildirim dropdown açık mı
  const [showLogoModal, setShowLogoModal] = useState(false); // tam ekran logo modal
  const menuRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  // dropdown dışına tıklayınca kapat
  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      const t = e.target as Node;
      if (
        open &&
        menuRef.current &&
        !menuRef.current.contains(t) &&
        btnRef.current &&
        !btnRef.current.contains(t)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  const unread = unreadCount(MOCK_NOTIFS);

  return (
    <>
      {/* HEADER BAR */}
      <header className="h-16 px-6 flex items-center justify-between border-b border-(--border) bg-linear-to-r from-[#1a1442] to-[#312e81] shadow-[0_0_15px_rgba(79,70,229,0.25)]">
        {/* Sol: logo + başlık */}
        <div className="flex items-center gap-3">
          {/* Logo kutusu */}
          <Link
            href={HEADER_CONFIG.homeHref}
            title="Ana sayfa"
            onClick={(e) => {
              // ana sayfaya gitmesin, modal açsın
              e.preventDefault();
              setShowLogoModal(true);
            }}
            className="h-9 w-9 rounded-lg bg-transparent flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-200"
          >
            <Image
              src={HEADER_CONFIG.logoSrc}
              alt="Logo"
              width={32}
              height={32}
              className="object-contain rounded-[5px]"
              priority
            />
          </Link>

          {/* Başlık */}
          <Link
            href={HEADER_CONFIG.homeHref}
            className="text-white font-semibold tracking-wide text-lg select-none hover:opacity-90 transition"
          >
            {HEADER_CONFIG.title}
          </Link>
        </div>

        {/* Orta: arama */}
        <div className="hidden md:block w-full max-w-[320px]">
          <SearchBox />
        </div>

        {/* Sağ: bildirim + profil */}
        <div className="flex items-center gap-3">
          {/* Bildirim düğmesi + dropdown */}
          <div className="relative">
            <button
              ref={btnRef}
              onClick={() => setOpen((p) => !p)}
              className="relative h-10 w-10 grid place-items-center rounded-full bg-[#2a2269]/70 hover:shadow-[0_0_10px_rgba(56,189,248,0.5)] transition"
              aria-label="Notifications"
              aria-haspopup="menu"
              aria-expanded={open}
            >
              <MdNotificationsNone className="text-[#38bdf8] text-xl" />

              {unread > 0 && (
                <span
                  className={`absolute -top-1 -right-1 ${
                    HEADER_CONFIG.badgeColorClass ?? "bg-pink-500"
                  } text-[10px] rounded-full h-4 min-w-4 px-1 grid place-items-center text-white`}
                >
                  {unread > 99 ? "99+" : unread}
                </span>
              )}
            </button>

            {open && (
              <div
                ref={menuRef}
                role="menu"
                className="absolute right-0 top-[115%] w-80 rounded-xl overflow-hidden border border-[#3f3a89] bg-[#221b58]/95 backdrop-blur shadow-[0_10px_30px_rgba(0,0,0,0.35)] z-50"
              >
                {/* dropdown üst başlık */}
                <div className="px-3 py-2 border-b border-[#3f3a89] flex items-center justify-between">
                  <span className="text-xs font-semibold text-white/80">
                    Bildirimler
                  </span>
                  <span className="text-[10px] text-white/50">{unread} yeni</span>
                </div>

                {/* bildirim listesi */}
                <ul className="max-h-80 overflow-auto p-1">
                  {MOCK_NOTIFS.map((n) => (
                    <li
                      key={n.id}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#2a2269]/70 transition"
                    >
                      {/* avatar / initial kutusu */}
                      <div className="relative shrink-0">
                        {n.avatar ? (
                          <div className="w-9 h-9 rounded-lg overflow-hidden ring-1 ring-[#3f3a89]">
                            <Image
                              src={n.avatar}
                              alt={n.title}
                              width={36}
                              height={36}
                              className="object-cover w-full h-full"
                            />
                          </div>
                        ) : (
                          <div className="w-9 h-9 rounded-lg bg-linear-to-tr from-[#38bdf8] to-[#a855f7] grid place-items-center text-xs font-bold text-white ring-1 ring-[#3f3a89]">
                            {n.initial}
                          </div>
                        )}
                      </div>

                      {/* mesaj içeriği */}
                      <div className="min-w-0">
                        <p className="text-sm text-white font-medium leading-tight">
                          {n.title}
                        </p>
                        <p className="text-xs text-white/80 truncate">
                          {n.text}
                        </p>
                        <span className="text-[10px] text-white/50">
                          {n.time}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* dropdown alt link */}
                <div className="p-2 border-t border-[#3f3a89] bg-[#201b53]">
                  <Link
                    href="/dashboard/messages"
                    className="block text-center text-xs text-[#38bdf8] hover:underline"
                    onClick={() => setOpen(false)}
                  >
                    Tüm mesajları göster
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Profil */}
          <Link
            href="/dashboard/profile"
            aria-label="Profil sayfası"
            title="Profil"
            className="flex items-center gap-2 bg-[#2a2269]/70 border border-[#3f3a89] rounded-full px-3 py-1 hover:bg-[#2a2269] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#4b46a3]"
          >
            {CURRENT_USER.avatar ? (
              <div className="h-7 w-7 rounded-full overflow-hidden ring-1 ring-[#3f3a89]">
                <Image
                  src={CURRENT_USER.avatar}
                  alt={CURRENT_USER.name}
                  width={28}
                  height={28}
                  className="object-cover w-full h-full"
                />
              </div>
            ) : (
              <div className="h-7 w-7 rounded-full bg-linear-to-tr from-[#38bdf8] to-[#a855f7] grid place-items-center text-xs font-semibold text-white">
                {CURRENT_USER.initial}
              </div>
            )}

            <span className="hidden sm:block text-sm text-[#f4f4f5] font-medium tracking-wide">
              {CURRENT_USER.name}
            </span>
          </Link>
        </div>
      </header>

      {/* FULLSCREEN LOGO MODAL */}
      {showLogoModal && (
        <div className="fixed inset-0 z-9999 bg-black/80 backdrop-blur-sm flex items-center justify-center">
          {/* Kapat butonu */}
          <button
            onClick={() => setShowLogoModal(false)}
            className="absolute top-6 right-6 text-white text-3xl hover:text-pink-400 transition"
            aria-label="Kapat"
          >
            <MdClose />
          </button>

          {/* Büyük logo alanı */}
          <div className="p-6">
            <Image
              src={HEADER_CONFIG.logoSrc}
              alt="Logo Fullscreen"
              width={400}
              height={400}
              className="object-contain drop-shadow-[0_0_25px_rgba(168,85,247,0.7)]"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
