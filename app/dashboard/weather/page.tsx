"use client";

import { useEffect, useState } from "react";

type WeatherDataShape = {
  city: string;
  temp: number;
  feelsLike: number;
  desc: string;
  icon: string;
  humidity: number;
};

export default function WeatherPage() {
  const [data, setData] = useState<WeatherDataShape | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch("/api/weather")
      .then((res) => res.json())
      .then((json) => {
        if (json.error) {
          setErr(json.error);
        } else {
          setData(json);
        }
      })
      .catch(() => {
        setErr("Hava durumu alınamadı");
      });
  }, []);

  // --- LOADING VIEW ---
  if (!data && !err) {
    return (
      <main className="min-h-screen bg-[#0a0118] text-white p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="h-10 w-48 bg-white/10 rounded-lg animate-pulse" />
          <div className="grid gap-6 md:grid-cols-3">
            <div className="bg-[#1e1b4b] border border-[#312e81] rounded-2xl p-6 animate-pulse h-40" />
            <div className="bg-[#1e1b4b] border border-[#312e81] rounded-2xl p-6 animate-pulse h-40" />
            <div className="bg-[#1e1b4b] border border-[#312e81] rounded-2xl p-6 animate-pulse h-40" />
          </div>
          <div className="bg-[#1e1b4b] border border-[#312e81] rounded-2xl p-6 animate-pulse h-64" />
        </div>
      </main>
    );
  }

  // --- ERROR VIEW ---
  if (err && !data) {
    return (
      <main className="min-h-screen bg-[#0a0118] text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-xl font-semibold text-white mb-4">
            Weather Dashboard
          </h1>

          <div className="bg-[#1e1b4b] border border-[#7f1d1d] rounded-2xl p-6 text-red-400 text-sm">
            <div className="text-white/60 text-[11px] uppercase tracking-wide mb-2">
              Hata
            </div>
            <div className="text-red-400 text-[12px] leading-snug break-all">
              {err}
            </div>
            <div className="text-white/40 text-[11px] mt-4">
              /api/weather yanıt vermedi.
            </div>
          </div>
        </div>
      </main>
    );
  }

  // dummy hourly temps (grafik için sahte data; gerçek API'den forecast almadık)
  const hourlyTemps = [data!.temp - 1, data!.temp, data!.temp + 1, data!.temp, data!.temp - 2, data!.temp + 2];

  // küçük yakın bölge kartları (dummy)
  const nearby = [
    { name: data!.city || "Karaköy", temp: data!.temp, desc: data!.desc },
    { name: "Beşiktaş", temp: data!.temp + 1, desc: "açık" },
    { name: "Kadıköy", temp: data!.temp - 1, desc: "parçalı bulutlu" },
  ];

  // SUCCESS VIEW
  const iconUrl = data?.icon
    ? `https://openweathermap.org/img/wn/${data.icon}@2x.png`
    : null;

  return (
    <main className="min-h-screen bg-[#0a0118] text-white p-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        {/* HEADER */}
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-wide text-white/40">
              Weather Dashboard
            </div>
            <h1 className="text-2xl font-semibold text-white">
              {data?.city || "İstanbul"}
            </h1>
            <div className="text-white/60 text-sm capitalize">
              {data?.desc}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="shrink-0 w-14 h-14 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center overflow-hidden">
              {iconUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={iconUrl}
                  alt={data?.desc}
                  className="w-12 h-12 object-contain"
                />
              ) : (
                <span className="text-2xl">☁</span>
              )}
            </div>
            <div>
              <div className="text-white text-3xl font-bold leading-none">
                {data?.temp}°C
              </div>
              <div className="text-white/50 text-[12px] leading-tight">
                hissedilen {data?.feelsLike}°
              </div>
            </div>
          </div>
        </header>

        {/* TOP STATS ROW */}
        <section className="grid gap-6 md:grid-cols-3">
          {/* Nem */}
          <div className="bg-[#1e1b4b] border border-[#312e81] rounded-2xl p-6 flex flex-col">
            <div className="text-white/60 text-[11px] uppercase tracking-wide">
              Nem
            </div>
            <div className="text-white text-3xl font-semibold leading-none mt-2">
              %{data?.humidity}
            </div>
            <div className="text-white/40 text-[12px] leading-tight mt-2">
              Hava ne kadar nemliyse o kadar boğucu hissedilir.
            </div>
          </div>

          {/* Durum */}
          <div className="bg-[#1e1b4b] border border-[#312e81] rounded-2xl p-6 flex flex-col">
            <div className="text-white/60 text-[11px] uppercase tracking-wide">
              Durum
            </div>
            <div className="text-white text-lg font-semibold capitalize mt-2 leading-tight">
              {data?.desc}
            </div>
            <div className="text-white/40 text-[12px] leading-tight mt-2">
              Şu an dışarı çıkarsan his tadı: {data?.feelsLike}°C.
            </div>
          </div>

          {/* Lokasyon */}
          <div className="bg-[#1e1b4b] border border-[#312e81] rounded-2xl p-6 flex flex-col">
            <div className="text-white/60 text-[11px] uppercase tracking-wide">
              Lokasyon
            </div>
            <div className="text-white text-lg font-semibold mt-2 leading-tight">
              {data?.city || "İstanbul"}
            </div>
            <div className="text-white/40 text-[12px] leading-tight mt-2">
              Bölge verisi OpenWeather konumuna göre.
            </div>
          </div>
        </section>

        {/* TEMP "GRAPH" CARD */}
        <section className="bg-[#1e1b4b] border border-[#312e81] rounded-2xl p-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="text-white/60 text-[11px] uppercase tracking-wide">
                Sıcaklık Eğilimi
              </div>
              <div className="text-white font-semibold text-base leading-tight">
                Son Saatler (dummy)
              </div>
              <div className="text-white/40 text-[12px] leading-tight mt-1">
                Gerçek tahmin verisi için forecast API bağlanır.
              </div>
            </div>

            <div className="text-white text-xl font-bold leading-none">
              {Math.max(...hourlyTemps)}°C
              <span className="text-white/50 text-[11px] ml-2 font-normal">
                max
              </span>
            </div>
          </div>

          {/* mini sparkline */}
          <div className="mt-6 h-24 w-full flex items-end">
            <svg
              viewBox="0 0 200 60"
              preserveAspectRatio="none"
              className="w-full h-full stroke-2 stroke-[#a78bfa] fill-transparent"
            >
              {/*
                hourlyTemps dizisini noktalar halinde çizeceğiz.
                Y ekseni invert gibi davranıyoruz. Basit map.
              */}
              <polyline
                points={hourlyTemps
                  .map((t, i) => {
                    const x = (i / (hourlyTemps.length - 1)) * 200;
                    // temp'i görsel ölçeğe çevir (daha soğuk -> daha aşağı)
                    // max/min belirleyelim:
                    const minT = Math.min(...hourlyTemps);
                    const maxT = Math.max(...hourlyTemps);
                    const range = maxT - minT || 1;
                    // normalize 0-1
                    const norm = (t - minT) / range;
                    // svg yüksekliği 60, üstten aşağı: küçük y = yukarıda
                    const y = 60 - norm * 50 - 5;
                    return `${x},${y}`;
                  })
                  .join(" ")}
              />
            </svg>
          </div>

          {/* labels */}
          <div className="mt-4 grid grid-cols-6 text-[11px] text-white/60 gap-2">
            {hourlyTemps.map((t, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center"
              >
                <div className="text-white text-sm font-medium">{t}°</div>
                <div className="text-white/40 leading-none mt-1">
                  {i === 0
                    ? "now"
                    : `+${i}h`}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* NEARBY LOCATIONS */}
        <section className="bg-[#1e1b4b] border border-[#312e81] rounded-2xl p-6">
          <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
            <div>
              <div className="text-white/60 text-[11px] uppercase tracking-wide">
                Yakın Bölgeler
              </div>
              <div className="text-white font-semibold text-base leading-tight">
                Çevresel Hava
              </div>
              <div className="text-white/40 text-[12px] leading-tight mt-1">
                Bu kısım şu anda mock (statik). İstersek buralar için ayrı koordinatla yeni /api/weather çağrıları yapılır.
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {nearby.map((loc, i) => (
              <div
                key={i}
                className="rounded-xl bg-white/5 border border-white/10 p-4 flex flex-col"
              >
                <div className="text-white/60 text-[11px] uppercase tracking-wide">
                  {loc.name}
                </div>
                <div className="text-white text-2xl font-semibold leading-none mt-1">
                  {loc.temp}°C
                </div>
                <div className="text-white/70 text-[12px] capitalize mt-1 leading-tight">
                  {loc.desc}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
