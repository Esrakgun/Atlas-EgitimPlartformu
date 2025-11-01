

"use client";

import { useState } from "react";
import BlogCard from "@/app/components/BlogCard";

import { blogPosts } from "./data";

import { MdSearch, MdAdd } from "react-icons/md";

export default function LibraryPage() {
  const [query, setQuery] = useState("");

  // basit filtre (isteğe bağlı): query varsa başlıkta/etikette arıyoruz
  const filtered = blogPosts.filter((post) => {
    if (!query.trim()) return true;

    const q = query.toLowerCase();
    const inTitle = post.title.toLowerCase().includes(q);
    const inExcerpt = post.excerpt.toLowerCase().includes(q);
    const inTags = post.tags.some((t) => t.toLowerCase().includes(q));

    return inTitle || inExcerpt || inTags;
  });

  return (
    <div
      className="min-h-screen w-full p-6 text-white relative"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(16,88,96,0.45) 0%, rgba(5,25,32,0.6) 40%, rgba(2,10,14,0.9) 80%)",
      }}
    >
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <h1 className="text-xl font-semibold text-white">Kütüphane</h1>
          <p className="text-sm text-white/70 leading-relaxed">
            Bu alanda paylaşılan rehberler, eğitim notları, araştırma yazıları ve
            yönetime özel içgörüler bulunur. Kısaca: okulun / kurumun bilgi
            merkezi ✨
          </p>
        </div>

        {/* sağ üst aksiyonlar */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          {/* search bar */}
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg px-3 py-2 shadow-[0_0_20px_rgba(0,0,0,0.7)] backdrop-blur-md w-full sm:w-60">
            <MdSearch className="text-white/60 text-lg shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ara: yapay zeka, devamsızlık..."
              className="bg-transparent text-[13px] text-white placeholder-white/40 outline-none w-full"
            />
          </div>

          {/* yeni yazı butonu (şimdilik pasif) */}
          <button
            onClick={() => console.log("Yeni yazı ekleme modalı açılacak")}
            className="flex items-center justify-center gap-2 text-[13px] font-medium rounded-lg
                       bg-white/10 hover:bg-white/20 text-white border border-white/30
                       shadow-[0_0_20px_rgba(0,0,0,0.8)] px-3 py-2"
          >
            <MdAdd className="text-lg" />
            <span>Yeni Yazı</span>
          </button>
        </div>
      </div>

      {/* BODY: kart grid */}
      <section
        className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6
                   shadow-[0_30px_120px_rgba(0,0,0,0.8)] backdrop-blur-xl"
      >
        {/* üst küçük bar: sonuç sayısı vs */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div className="text-[12px] text-white/60">
            {query.trim()
              ? `"${query}" için ${filtered.length} sonuç`
              : `${filtered.length} içerik listeleniyor`}
          </div>

          {/* minik filtre chip'leri (dummy) */}
          <div className="flex flex-wrap gap-2 text-[11px]">
            <button className="px-2 py-1 rounded-md bg-[rgba(0,40,48,0.6)] border border-cyan-400/30 text-cyan-200 shadow-[0_12px_32px_rgba(0,0,0,0.8)]">
              Tümü
            </button>
            <button className="px-2 py-1 rounded-md bg-white/5 border border-white/20 text-white/70 hover:bg-white/10 hover:text-white transition">
              Eğitim
            </button>
            <button className="px-2 py-1 rounded-md bg-white/5 border border-white/20 text-white/70 hover:bg-white/10 hover:text-white transition">
              Teknoloji
            </button>
            <button className="px-2 py-1 rounded-md bg-white/5 border border-white/20 text-white/70 hover:bg-white/10 hover:text-white transition">
              Güvenlik
            </button>
          </div>
        </div>

        {/* kartlar */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((post) => (
            <BlogCard
              key={post.id}
              id={post.id}
              title={post.title}
              excerpt={post.excerpt}
              tags={post.tags}
              readTime={post.readTime}
              date={post.date}
              coverImage={post.coverImage}
            />
          ))}
        </div>

        {/* boş sonuç durumu */}
        {filtered.length === 0 && (
          <div className="text-center text-white/50 text-sm py-16">
            Aradığın kriterlere uygun sonuç bulunamadı.
          </div>
        )}
      </section>
    </div>
  );
}
