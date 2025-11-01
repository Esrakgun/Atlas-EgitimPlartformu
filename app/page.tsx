"use client";

import Link from "next/link";
import {
  MdDashboard,
  MdClass,
  MdPeopleAlt,
  MdAssignment,
} from "react-icons/md";

/* ---- hızlı başlangıç verileri ---- */
const quickLinks = [
  {
    href: "/dashboard",
    title: "Dashboard",
    desc: "Özet ve kısa yollar",
    icon: MdDashboard,
  },
  {
    href: "/dashboard/classes",
    title: "Sınıflar",
    desc: "Ders & program yönetimi",
    icon: MdClass,
  },
  {
    href: "/dashboard/students",
    title: "Öğrenciler",
    desc: "Kayıt ve profiller",
    icon: MdPeopleAlt,
  },
  {
    href: "/dashboard/exams",
    title: "Sınavlar",
    desc: "Sınav & test yönetimi",
    icon: MdAssignment,
  },
];

/* ---- küçük yardımcı kart bileşeni ---- */
function ImageCard({
  src,
  alt,
  tall = false,
}: {
  src: string;
  alt: string;
  tall?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl ring-1 ring-white/10 bg-white/5 ${
        tall ? "row-span-2 h-56 md:h-72" : "h-40 md:h-48"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover opacity-90 transition duration-300 hover:scale-[1.03] hover:opacity-100"
      />
      {/* linear -> gradient */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-[calc(100dvh-64px-48px)] relative overflow-hidden">
      {/* Arka plan dekoru */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
        {/* linear -> gradient */}
        <div className="absolute inset-0 bg-linear-to-b from-[#1a1442] to-[#312e81] opacity-[0.55]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10">
        {/* HERO */}
        <section className="grid gap-8 md:grid-cols-2 items-center">
          <div>
            <span className="inline-flex items-center rounded-full bg-white/5 px-3 py-1 text-[11px] tracking-widest text-white/70 ring-1 ring-white/10">
              EĞİTİMDE DİJİTAL DÖNÜŞÜM
            </span>
            <h1 className="mt-4 text-3xl md:text-4xl font-semibold text-white">
              Okul Yönetimini {/* linear -> gradient */}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-violet-400">
                tek panelden
              </span>{" "}
              yönetin
            </h1>
            <p className="mt-3 text-zinc-300 text-sm md:text-base leading-relaxed">
              Öğretmen, öğrenci, sınav ve devamsızlık yönetimi; raporlar ve
              içgörüler bir arada. Başlamak için panele geçin veya aşağıdaki
              kısayollardan birini kullanın.
            </p>

            {/* Butonlar: mavi + mor (belirgin hover efektiyle) */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {/* Mavi buton */}
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-cyan-600 to-cyan-500 px-6 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-200 hover:shadow-[0_0_25px_rgba(56,189,248,0.6)] hover:brightness-110 hover:scale-[1.03]"
              >
                🎓 Gösterge Paneline Git
              </Link>

              {/* Mor buton */}
              <Link
                href="/dashboard/insights"
                className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-violet-600 to-violet-500 px-6 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-200 hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] hover:brightness-110 hover:scale-[1.03]"
              >
                İçgörülere Göz At
              </Link>
            </div>

            {/* İstatistikler */}
            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              {[
                { k: "Öğrenci", v: "1.240+" },
                { k: "Öğretmen", v: "78" },
                { k: "Ders/Sınav", v: "350+" },
              ].map((s) => (
                <div
                  key={s.k}
                  className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10"
                >
                  <div className="text-lg font-semibold text-white">{s.v}</div>
                  <div className="text-[11px] tracking-wide text-zinc-400">
                    {s.k}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Görsel Kolaj */}
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <ImageCard src="/home/A.jpg" alt="Sınıf içi eğitim" />
            <ImageCard src="/home/B.jpg" alt="Kütüphane ve kaynaklar" tall/>
            <ImageCard src="/home/C.jpg" alt="Öğrenci etkinlikleri" />
            <ImageCard src="/home/D.png" alt="Öğretmen işbirliği" tall />
            <ImageCard src="/home/E.jpeg" alt="Kütüphane ve kaynaklar" tall/>
          </div>
        </section>

        {/* Hızlı Başlangıç Kartları */}
        <section className="mt-10">
          <h2 className="text-sm tracking-widest text-white/60 px-1">
            HIZLI BAŞLANGIÇ
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((q) => (
              <Link
                key={q.href}
                href={q.href}
                className="group rounded-xl bg-white/5 p-4 ring-1 ring-white/10 transition hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <q.icon className="text-xl text-cyan-300" />
                    <div>
                      <div className="text-white text-sm font-medium">
                        {q.title}
                      </div>
                      <div className="text-xs text-zinc-400">{q.desc}</div>
                    </div>
                  </div>
                  <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] text-white/70 group-hover:bg-white/10">
                    Aç
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
