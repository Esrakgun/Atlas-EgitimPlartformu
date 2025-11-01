"use client";

import Image from "next/image";
import { BlogCardProps } from "@/app/dashboard/types/library";

import clsx from "clsx";

export default function BlogCard({
  id,
  title,
  excerpt,
  tags,
  readTime,
  date,
  coverImage,
}: BlogCardProps) {
  return (
    <article
      className={clsx(
        "group relative rounded-2xl overflow-hidden",
        "border border-white/15 bg-[rgba(10,20,25,0.6)] backdrop-blur-md",
        "shadow-[0_30px_120px_rgba(0,0,0,0.9)]",
        "hover:shadow-[0_30px_150px_rgba(56,189,248,0.2)]",
        "transition-transform duration-200 hover:scale-[1.015] flex flex-col"
      )}
    >
      {/* Üst görsel */}
      <div className="relative w-full h-50 overflow-hidden m-10">
        {coverImage ? (
          <Image
            src={coverImage}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-black/30 text-white/50 text-xs">
            Görsel Yok
          </div>
        )}

        {/* Üstte okuma süresi rozeti */}
        <div className="absolute top-3 left-3 bg-[rgba(0,0,0,0.6)] border border-white/20 text-[10px] text-white/90 px-2 py-0.5 rounded-md shadow-[0_0_10px_rgba(0,0,0,0.6)] group-hover:border-cyan-300/50 group-hover:text-cyan-200 mt-5">
          {readTime} okuma
        </div>
      </div>

      {/* Metin içeriği */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <h2 className="text-white text-base font-semibold leading-snug group-hover:text-cyan-300 transition-colors">
            {title}
          </h2>
          <p className="text-sm text-white/65 leading-relaxed mt-1 line-clamp-3">
            {excerpt}
          </p>
        </div>

        {/* Etiketler */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {tags.map((tag: string, i: number) => (
            <span
              key={i}
              className="text-[10px] font-medium leading-none px-2 py-1 rounded-md bg-[rgba(0,40,48,0.6)] border border-cyan-400/30 text-cyan-200"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Alt satır: tarih + oku butonu */}
        <div className="flex items-center justify-between mt-3 text-[11px] text-white/50">
          <span>{date}</span>
          <button
            onClick={() => console.log(`Blog ${id} açılıyor...`)}
            className="px-2 py-1 rounded-md text-white/80 hover:text-white hover:bg-white/15 border border-white/20 hover:border-cyan-300/40 transition-colors"
          >
            Oku →
          </button>
        </div>
      </div>

      {/* Hover glow efekti */}
      <span className="pointer-events-none absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-2xl shadow-[0_0_25px_6px_rgba(56,189,248,0.22)] ring-1 ring-cyan-500/20" />
    </article>
  );
}
