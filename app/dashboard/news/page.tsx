"use client";

import { useEffect, useState } from "react";
import { NewsItem, ApiResponse } from "../types/news";
import Image from "next/image";

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [err, setErr] = useState<string>("");
  const [query, setQuery] = useState<string>("Turkey");

  useEffect(() => {
    const fetchNews = async (): Promise<void> => {
      try {
        const res = await fetch(`/api/news?query=${encodeURIComponent(query)}`);
        const data: ApiResponse = await res.json();

        if (!res.ok || data.status !== "success" || !data.results) {
          throw new Error("API başarısız döndü");
        }

        const mapped: NewsItem[] = data.results.map((n) => ({
          title: n.title ?? "Başlıksız",
          description: n.description ?? "",
          url: n.link ?? "#",
          source: n.source_name ?? n.source_id ?? "Bilinmiyor",
          image: n.image_url ?? "",
        }));

        setNews(mapped.slice(0, 10));
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Bilinmeyen hata oluştu";
        setErr("Haberler alınamadı: " + message);
      }
    };

    fetchNews();
  }, [query]);

  return (
    <main className="min-h-screen bg-[#0a0118] text-white p-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        {/* HEADER */}
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-wide text-white/40">
              News Dashboard
            </div>
            <h1 className="text-2xl font-semibold text-white">
              Güncel Haberler
            </h1>
            <div className="text-white/60 text-sm">
              Son haber akışı ({query})
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex items-center bg-white/10 border border-white/20 rounded-lg px-3 py-2 w-full sm:w-64">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Konu veya şehir ara..."
              className="bg-transparent outline-none flex-1 text-sm text-white placeholder-white/40"
            />
            <span className="text-white/50 text-xs ml-2">🔍</span>
          </div>
        </header>

        {/* ERROR MESSAGE */}
        {err && (
          <div className="bg-[#1e1b4b] border border-red-600 rounded-xl p-4 text-red-400 text-sm">
            {err}
          </div>
        )}

        {/* NEWS GRID */}
        {!err && (
          <>
            {news.length > 0 ? (
              <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {news.map((n) => (
                  <a
                    key={n.url}
                    href={n.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group bg-[#1e1b4b] border border-[#312e81] rounded-2xl p-5 flex flex-col hover:bg-[#2a2170] transition-all"
                  >
                    {/* Görsel */}
                    {n.image && (
                      <Image
                        src={n.image}
                        alt={n.title}
                        width={400}
                        height={200}
                        className="rounded-lg mb-3 w-full h-auto object-cover"
                        unoptimized
                      />
                    )}

                    {/* Başlık */}
                    <h3 className="text-white font-semibold text-base group-hover:text-teal-300 transition-colors">
                      {n.title.length > 90
                        ? n.title.slice(0, 90) + "..."
                        : n.title}
                    </h3>

                    {/* Açıklama */}
                    <p className="text-white/70 text-[13px] mt-2 leading-snug line-clamp-3">
                      {n.description}
                    </p>

                    {/* Kaynak */}
                    <div className="mt-auto pt-4 text-[11px] text-white/40 uppercase tracking-wide">
                      {n.source}
                    </div>
                  </a>
                ))}
              </section>
            ) : (
              <div className="text-center text-white/50 py-16 text-sm">
                🔎 Şu anda bu konu için haber bulunamadı.
              </div>
            )}
          </>
        )}

        {/* TREND TOPICS */}
        <section className="bg-[#1e1b4b] border border-[#312e81] rounded-2xl p-6 mt-4">
          <div className="text-white/60 text-[11px] uppercase tracking-wide mb-2">
            Trend Topics
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Turkey",
              "Economy",
              "Technology",
              "Fashion",
              "Sports",
              "Politics",
            ].map((topic) => (
              <button
                key={topic}
                onClick={() => setQuery(topic)}
                className={`px-3 py-1.5 rounded-lg text-sm border border-white/20 hover:border-teal-300 hover:text-teal-300 transition-all ${
                  query === topic
                    ? "bg-teal-500/20 border-teal-300 text-teal-200"
                    : "text-white/70"
                }`}
              >
                #{topic}
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
