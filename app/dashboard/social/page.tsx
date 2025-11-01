"use client";

import {
  socialStats,
  upcomingEvents,
  socialFeed,
} from "@/app/dashboard/constants/social";

import EventCard from "@/app/components/EventCard";
import FeedCard from "@/app/components/FeedCard";
import { useRef, useLayoutEffect, useState } from "react";

export default function SocialPage() {
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const [equalHeight, setEqualHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    function syncHeights() {
      if (!leftRef.current || !rightRef.current) return;
      const hLeft = leftRef.current.getBoundingClientRect().height;
      const hRight = rightRef.current.getBoundingClientRect().height;
      const maxHeight = Math.max(hLeft, hRight);
      setEqualHeight(maxHeight);
    }

    syncHeights();
    window.addEventListener("resize", syncHeights);
    return () => window.removeEventListener("resize", syncHeights);
  }, []);

  return (
    <div
      className="min-h-screen w-full p-6 text-white relative"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(34,211,238,0.18) 0%, rgba(17,24,39,0.6) 40%, rgba(24,0,50,0.6) 60%, rgba(10,0,20,0.9) 80%)",
      }}
    >
      {/* HEADER */}
      <div className="mb-8 flex flex-col xl:flex-row xl:items-start xl:justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-xl font-semibold text-white">
            Sosyal Ağlar & Etkinlikler
          </h1>
          <p className="text-sm text-white/70 leading-relaxed">
            Etkinlik takvimi, kulüp aktiviteleri, okul içi başarılar ve önemli
            duyurular. Topluluk nabzı burada ❤️
          </p>
        </div>

        {/* ÜST İSTATİSTİKLER */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full xl:w-auto">
          {socialStats.map((box, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/15 bg-[rgba(15,15,35,0.55)] backdrop-blur-md
                         shadow-[0_20px_80px_rgba(236,72,153,0.18),0_60px_200px_rgba(0,0,0,0.9)]
                         p-4 flex flex-col space-y-1 min-w-40"
            >
              <div className="text-[11px] text-white/60 font-medium leading-snug">
                {box.label}
              </div>
              <div
                className={`text-2xl font-semibold leading-none ${box.accent}`}
              >
                {box.value}
              </div>
              {box.sub && (
                <div className="text-[10px] text-white/50 leading-snug">
                  {box.sub}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* BODY */}
      <section
        className="rounded-2xl p-4 md:p-6 backdrop-blur-xl relative
                   bg-[rgba(15,15,35,0.55)]
                   border border-white/10
                   shadow-[0_30px_120px_rgba(236,72,153,0.18),0_60px_200px_rgba(0,0,0,0.9)]"
      >
        {/* arka glow lekeleri */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-fuchsia-500/20 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-cyan-400/20 blur-[90px]" />

        <div className="relative z-10 flex flex-col xl:flex-row items-stretch gap-6">
          {/* SOL KOLON */}
          <div ref={leftRef} className="flex flex-col gap-4 flex-1">
            <div className="text-white/80 text-sm font-semibold flex items-center justify-between">
              <span>Yaklaşan Etkinlikler</span>
              <span className="text-[11px] text-white/40 font-normal">
                {upcomingEvents.length} planlandı
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {upcomingEvents.map((ev) => (
                <EventCard
                  key={ev.id}
                  id={ev.id}
                  title={ev.title}
                  date={ev.date}
                  time={ev.time}
                  location={ev.location}
                  status={ev.status}
                  description={ev.description}
                  image={ev.image} // 🔹 resim eklendi
                />
              ))}
            </div>
          </div>

          {/* SAĞ KOLON */}
          <div
            ref={rightRef}
            style={equalHeight ? { minHeight: equalHeight } : {}}
            className="flex flex-col gap-4 flex-1"
          >
            <div className="text-white/80 text-sm font-semibold flex items-center justify-between">
              <span>Topluluk Akışı</span>
              <span className="text-[11px] text-white/40 font-normal">
                Son duyurular
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {socialFeed.map((item) => (
                <FeedCard
                  key={item.id}
                  id={item.id}
                  headline={item.headline}
                  body={item.body}
                  club={item.club}
                  image={item.image}
                  postedAt={item.postedAt}
                  tone={item.tone}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
