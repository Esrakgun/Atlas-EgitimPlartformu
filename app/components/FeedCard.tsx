"use client";

import Image from "next/image";
import { FeedItem } from "@/app/dashboard/types/social";
import clsx from "clsx";

export default function FeedCard({
  headline,
  body,
  club,
  image,
  postedAt,
  tone,
}: FeedItem) {
  const toneBorder =
    tone === "success"
      ? "border-emerald-400/30 shadow-[0_20px_80px_rgba(16,185,129,0.20)]"
      : tone === "alert"
      ? "border-rose-400/30 shadow-[0_20px_80px_rgba(244,63,94,0.20)]"
      : "border-cyan-400/30 shadow-[0_20px_80px_rgba(34,211,238,0.20)]";

  return (
    <div
      className={clsx(
        "rounded-xl border p-4 flex gap-4 text-white",
        "bg-[rgba(15,20,35,0.6)] backdrop-blur-md hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] ",
        toneBorder
      )}
    >
      {/* Sol görsel kutusu */}
      <div className="relative shrink-0 size-16 rounded-lg overflow-hidden bg-black/30 border border-white/10 sm:size-21 ">
        {image ? (
          <Image
            src={image}
            alt={headline}
            fill
            className="object-cover"
            unoptimized 
            
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[10px] text-white/40">
            görsel yok
          </div>
        )}
      </div>

      {/* Metin tarafı */}
      <div className="flex flex-col min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="text-[12px] leading-tight min-w-0">
            <div className="font-semibold text-white text-[13px] truncate">
              {headline}
            </div>
            <div className="text-white/60">{club}</div>
          </div>
          <div className="text-[10px] text-white/40 whitespace-nowrap">
            {postedAt}
          </div>
        </div>

        <p className="text-[12px] text-white/70 leading-relaxed mt-2 line-clamp-3">
          {body}
        </p>
      </div>
    </div>
  );
}
