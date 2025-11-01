"use client";

import {NOTIFS as INITIAL_NOTIFS,DEFAULT_AVATARS, getUnreadCount} from "@/app/dashboard/constants/notifs";
import { MdArrowBack, MdSend, MdClose } from "react-icons/md";
import type { NotifItem } from "@/app/dashboard/types/notif";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";



export default function MessagesPage() {
  const router = useRouter();

  // ekranda görünen mesaj listesi state'te
  const [items, setItems] = useState<NotifItem[]>(INITIAL_NOTIFS);

  // textarea içeriği
  const [draft, setDraft] = useState("");

  // gönderilecek mesajın cinsiyeti (avatar seçimi için)
  // dilersen bunu butonla değiştirirsin ama şimdilik 'male' sabit.
  const [composerGender] = useState<"male" | "female">("male");

  // gruplar
  const unreadList = items.filter((n) => n.unread);
  const readList = items.filter((n) => !n.unread);

  // yeni mesaj ekle
  function handleSend() {
    if (!draft.trim()) return;

    const newMsg: NotifItem = {
      id: "tmp-" + Date.now().toString(),
      title: "Yeni Mesaj",
      text: draft.trim(),
      time: "Şimdi",
      unread: true,
      isLocal: true,
      gender: composerGender,
      // avatar deliberately boş bırakıyoruz burada,
      // çünkü avatar'ı MessageRow içindeki hesaplamada
      // gender üzerinden belirliyoruz
    };

    setItems([newMsg, ...items]);
    setDraft("");
  }

  // local mesajı sil
  function handleRemoveLocal(id: string) {
    setItems((prev) => prev.filter((m) => m.id !== id));
  }

  return (
    <div className="p-4 md:p-6 space-y-8">
      {/* Üst bar */}
      <div className="flex items-start justify-between">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-white/60 text-xs hover:text-white transition">
          <MdArrowBack className="text-lg" />
          <span>Geri</span>
        </button>

        <div className="text-right leading-tight">
          <h1 className="text-base font-semibold text-white">
            Mesajlar / İletişim
          </h1>
          <p className="text-[11px] text-white/60">
            {getUnreadCount(items)} okunmamış mesaj
          </p>
        </div>
      </div>

      {/* Yeni mesaj yazma alanı */}
      <div className="bg-[#2a2269]/70 border border-[#3f3a89] rounded-xl p-4 
      shadow-[0_0_20px_rgba(79,70,229,0.2)]">
        <div className="flex items-start gap-3">
          <textarea
            className="flex-1 bg-transparent text-white text-sm outline-none resize-none 
            placeholder:text-white/40"
            rows={2}
            placeholder="Yeni mesaj yaz..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}/>
          <button
            onClick={handleSend}
            className="flex items-center justify-center shrink-0 bg-[#2a2269] border 
            border-[#3f3a89] text-[#38bdf8] text-xs font-medium rounded-lg px-3 py-2 
            hover:shadow-[0_0_10px_rgba(56,189,248,0.5)] transition"
          >
            <MdSend className="text-base"/>
          </button>
        </div>

        <p className="text-[10px] text-white/40 mt-2">
          Not: Bu sadece front-end simülasyonudur.
        </p>
      </div>

      {/* Okunmamış mesajlar */}
      {unreadList.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-semibold text-[#38bdf8] tracking-wide">
            YENİ / OKUNMAMIŞ
          </h2>

          {unreadList.map((msg) => (
            <MessageRow
              key={msg.id}
              data={msg}
              highlight
              onRemoveLocal={handleRemoveLocal}/>
          ))}
        </section>
      )}

      {/* Önceki mesajlar */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold text-white/50 tracking-wide">
          ÖNCEKİ MESAJLAR
        </h2>

        {readList.map((msg) => (
          <MessageRow
            key={msg.id}
            data={msg}
            onRemoveLocal={handleRemoveLocal}
          />
        ))}
      </section>
    </div>
  );
}

function MessageRow({
  data,
  highlight,
  onRemoveLocal,
}: {
  data: NotifItem;
  highlight?: boolean;
  onRemoveLocal: (id: string) => void;
}) {
  // fallback harf
  const fallbackLetter =
    data.initial?.[0] ||
    data.title?.[0] ||
    data.text?.[0] ||
    "?";

  // avatar kaynağı:
  // - eğer bu local (yani senin yeni yazdığın mesajsa): gender'a göre default avatar kullan
  // - değilse: normal avatar (sabit mock veriden)
  const avatarSrc = data.isLocal
    ? data.gender === "female"
      ? DEFAULT_AVATARS.female
      : DEFAULT_AVATARS.male
    : data.avatar;

  // kart stili:
  // local mesaj → gradient + parlak
  // unread mesaj → mavi glow
  // read mesaj → koyu arka plan
  const cardClass = data.isLocal
    ? "bg-linear-to-r from-[#0ea5e9]/20 via-[#6366f1]/20 to-transparent border-[#38bdf8] shadow-[0_0_30px_rgba(56,189,248,0.45)]"
    : highlight
    ? "bg-[#2a2269]/70 border-[#3f3a89] shadow-[0_0_25px_rgba(56,189,248,0.2)]"
    : "bg-[#1a1442] border-[#3f3a89]";

  const showClose = !!data.isLocal;

  return (
    <div
      className={`relative flex items-start gap-3 rounded-xl border p-3
         transition-all duration-300 ${cardClass}`}>
      {/* X butonu: sadece local mesajlarda */}
      {showClose && (
        <button
          onClick={() => onRemoveLocal(data.id)}
          className="absolute top-2 right-2 text-white/60 hover:text-white 
          hover:scale-110 transition"
          aria-label="Mesajı kaldır">
          <MdClose className="text-sm" />
        </button>
      )}

      {/* avatar */}
      <div
        className="relative w-16 h-16 rounded-xl overflow-hidden 
                   ring-2 ring-[#4f46e5]/80 bg-[#1a1442] 
                   shadow-[0_0_15px_rgba(79,70,229,0.45)]
                   transition-all duration-300 ease-in-out
                   hover:scale-[1.2] hover:ring-[#38bdf8] 
                   hover:shadow-[0_0_25px_rgba(56,189,248,0.6)]">
        {avatarSrc ? (
          <Image
            src={avatarSrc}
            alt={data.title}
            fill
            className="object-cover rounded-xl transition-transform duration-500 
            ease-in-out hover:scale-110"
            sizes="64px"
            priority/>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center 
          text-white text-lg font-bold">
            {fallbackLetter}
          </div>
        )}
      </div>

      {/* içerik */}
      <div className="flex-1 min-w-0 pr-6">
        <div className="flex items-start justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-white leading-tight truncate">
              {data.title}
            </p>
            <p className="text-[10px] text-white/70 leading-tight truncate">
              {data.text}
            </p>
          </div>

          <span className="text-[10px] text-white/50 whitespace-nowrap ml-2">
            {data.time}
          </span>
        </div>

        {data.unread && (
          <span className="inline-block mt-2 text-[10px] font-medium text-[#38bdf8] px-1">
            • Okunmadı
          </span>
        )}

        {data.isLocal && (
          <span className="inline-block mt-1 text-[10px] font-medium text-[#38bdf8]/80">
            • Gönderildi 
          </span>
        )}
      </div>
    </div>
  );
}
