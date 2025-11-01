"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  MdArrowBack,
  MdZoomIn,
  MdZoomOut,
  MdDownload,
  MdClose,
} from "react-icons/md";
import clsx from "clsx";


const IMAGES = [
  {
    src: "/assets/attendance/devamsizlik-1.jpg",
    title: "Aylık Devamsızlık Çizelgesi",
  },
  { src: "/assets/attendance/devamsizlik-2.jpg", title: "Devamsızlık Bilgileri" },
  { src: "/assets/attendance/devamsızlık-3.PNG", title: "Ders Devamsızlık Formu" },
  { src: "/assets/attendance/devamsızlık-4.PNG", title: "Ders Devamsızlık Tablosu" },
];

export default function AttendancePage() {
  const router = useRouter();
  const [viewerOpen, setViewerOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoom, setZoom] = useState(1);

  const active = useMemo(() => IMAGES[activeIdx], [activeIdx]);

  function openViewer(i: number) {
    setActiveIdx(i);
    setZoom(1);
    setViewerOpen(true);
  }

  function closeViewer() {
    setViewerOpen(false);
    setZoom(1);
  }

  function download(src: string) {
    const a = document.createElement("a");
    a.href = src;
    a.download = src.split("/").pop() || "devamsizlik.jpg";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function printImage() {
    const w = window.open(
      "",
      "_blank",
      "noopener,noreferrer,width=800,height=600"
    );
    if (!w) return;
    w.document.write(`
      <html><head><title>Yazdır</title>
      <style>
        html,body{margin:0;padding:0;height:100%}
        img{max-width:100%;width:100%;height:auto;display:block}
        @page { size: auto; margin: 10mm; }
      </style>
      </head>
      <body><img src="${active.src}" /></body></html>
    `);
    w.document.close();
    w.focus();
    w.print();
  }

  // 🔑 ESC / ← → / zoom / yazdır kısayolları + body scroll lock
  useEffect(() => {
    if (!viewerOpen) return;

    // body scroll kilidi (arkada sayfa kaymasın)
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeViewer(); // ESC ile kapat
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setActiveIdx((i) => (i + 1) % IMAGES.length);
        setZoom(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveIdx((i) => (i - 1 + IMAGES.length) % IMAGES.length);
        setZoom(1);
      } else if (e.key === "+" || e.key === "=") {
        // zoom in
        setZoom((z) => Math.min(z + 0.25, 3));
      } else if (e.key === "-" || e.key === "_") {
        // zoom out
        setZoom((z) => Math.max(z - 0.25, 0.5));
      } else if (
        e.key.toLowerCase() === "p" &&
        (e.ctrlKey || e.metaKey)
      ) {
        // Ctrl/Cmd + P -> yazdır
        e.preventDefault();
        printImage();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = originalOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewerOpen]);

  return (
    <div className="min-h-screen p-6">
      {/* üst bar */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={() =>
            typeof window !== "undefined" && window.history.length > 1
              ? router.back()
              : router.push("/dashboard")
          }
          className="flex items-center gap-2 text-sky-400 text-sm hover:underline"
        >
          <MdArrowBack /> Panele dön
        </button>

        {/* genel yazdır butonu (aktif görseli yazdırır) */}
        <div className="flex items-center gap-2">
          <button
            onClick={printImage}
            className="px-3 py-2 rounded-xl border border-indigo-600 bg-indigo-800/40 text-white text-sm hover:bg-indigo-800/60 flex items-center gap-2"
          >
            Yazdır
          </button>
        </div>
      </div>

      {/* kart: görsel listesi */}
      <div className="rounded-3xl border border-indigo-700 bg-indigo-950/40 p-5 backdrop-blur relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />

        <h1 className="text-white/95 font-semibold text-lg mb-4">
          Devamsızlık Görselleri
        </h1>

        {/* grid thumbnails */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {IMAGES.map((it, i) => (
            <figure
              key={it.src}
              className="group rounded-2xl border border-indigo-700 bg-indigo-900/20 overflow-hidden cursor-pointer"
              onClick={() => openViewer(i)}
              title="Görüntüle"
            >
              <div
                className="relative w-full"
                style={{ aspectRatio: "4 / 3" }}
              >
                <Image
                  src={it.src}
                  alt={it.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-[1.02]"
                  unoptimized
                  onError={(
                    e: React.SyntheticEvent<HTMLImageElement, Event>
                  ) => {
                    // dosya bulunamazsa kullanıcıya boş kutu yerine nazik fallback
                    e.currentTarget.style.opacity = "0.2";
                  }}
                />
              </div>
              <figcaption className="flex items-center justify-between p-3 text-sm text-white/90">
                <span className="line-clamp-1">{it.title}</span>
                <button
                  className="text-sky-300 hover:text-sky-200 px-2 py-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    download(it.src);
                  }}
                  title="İndir"
                >
                  <MdDownload size={18} />
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* tam ekran görüntüleyici */}
      {viewerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col"
          // arka plana tıklayınca kapat
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeViewer();
            }
          }}
        >
          {/* floating X butonu - sağ üst köşede her zaman mevcut */}
          <button
            onClick={closeViewer}
            className="absolute top-3 right-3 z-50 text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/30 rounded-xl p-2"
            title="Kapat"
          >
            <MdClose size={20} />
          </button>

          {/* header bar (zoom vb.) */}
          <div className="flex items-center justify-between p-3 sm:p-4 pr-14">
            <div className="text-white/90 text-sm">{active.title}</div>

            <div className="flex items-center gap-2">
              <button
                className="icon-btn"
                onClick={() =>
                  setZoom((z) => Math.min(z + 0.25, 3))
                }
                title="Yakınlaştır"
              >
                <MdZoomIn />
              </button>
              <button
                className="icon-btn"
                onClick={() =>
                  setZoom((z) => Math.max(z - 0.25, 0.5))
                }
                title="Uzaklaştır"
              >
                <MdZoomOut />
              </button>
              <button
                className="icon-btn"
                onClick={() => download(active.src)}
                title="İndir"
              >
                <MdDownload />
              </button>
              <button
                className="icon-btn"
                onClick={printImage}
                title="Yazdır"
              >
                Yazdır
              </button>
            </div>
          </div>

          {/* içerik */}
          <div className="flex-1 overflow-auto">
            <div className="min-h-full w-full flex items-center justify-center p-4">
              <div
                className="relative"
                onDoubleClick={() => setZoom(1)} // çift tık zoom reset
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: "center center",
                  transition: "transform 120ms ease",
                }}
              >
                <Image
                  key={active.src}
                  src={active.src}
                  alt={active.title}
                  width={1200}
                  height={800}
                  className="max-w-[92vw] max-h-[80vh] object-contain rounded-xl border border-indigo-700 shadow"
                  unoptimized
                  priority
                />
              </div>
            </div>
          </div>

          {/* küçük thumb navigator */}
          {IMAGES.length > 1 && (
            <div className="p-3 border-t border-white/10 bg-black/30">
              <div className="mx-auto max-w-6xl flex gap-3 overflow-x-auto">
                {IMAGES.map((it, i) => (
                  <button
                    key={it.src}
                    onClick={() => {
                      setActiveIdx(i);
                      setZoom(1);
                    }}
                    className={clsx(
                      "relative h-16 w-24 rounded-lg overflow-hidden border",
                      i === activeIdx
                        ? "border-sky-400"
                        : "border-white/20"
                    )}
                  >
                    <Image
                      src={it.src}
                      alt={it.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* küçük stil: ikon buton */}
      <style jsx>{`
        .icon-btn {
          @apply text-white/90 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl p-2;
        }
      `}</style>
    </div>
  );
}
