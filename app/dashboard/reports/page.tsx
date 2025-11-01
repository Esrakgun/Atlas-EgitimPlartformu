"use client";

import { MdDownload, MdArrowDownward } from "react-icons/md";

// data.ts içinden verileri çekiyoruz
import {
  statsTop,
  capacityPercent,
  leftFlow,
  tableMostAbsent,
  tableRiskClasses,
  rightSide,
} from "./data";


export default function ReportsPage() {
  return (
    <div
      className="min-h-screen w-full p-6 text-white relative"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, rgba(16,88,96,0.45) 0%, rgba(5,25,32,0.6) 40%, rgba(2,10,14,0.9) 80%)",
      }}
    >
      {/* header row: başlık + pdf butonu */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-white">Rapor Yönetimi</h1>
          <p className="text-sm text-white/70 max-w-xl">
            Haftalık devamsızlık akışı, sınıf yoğunluğu ve riskli gruplar. Bu
            ekran yönetici bakışı içindir.
          </p>
        </div>

        <button
          onClick={() => alert("PDF hazırlanıyor...")}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20
           text-white text-sm font-medium px-3 py-2 rounded-lg border border-white/30 shadow-[0_0_12px_rgba(0,0,0,0.6)]"
        >
          <MdDownload className="text-white text-lg" />
          PDF AL
        </button>
      </div>

      {/* TOP KPI STRIP */}
      <div className="grid gap-4 xl:grid-cols-5 md:grid-cols-3 grid-cols-1 mb-8">
        {statsTop.map((item, idx) => (
          <div
            key={idx}
            className="bg-[rgba(10,20,25,0.6)] border border-teal-500/30 rounded-xl p-4 shadow-[0_20px_60px_rgba(0,0,0,0.6)] flex flex-col justify-between min-h-[110px]"
          >
            <div className="text-xs text-white/70 font-medium tracking-wide">
              {item.label}
            </div>
            <div className={`text-3xl font-bold leading-tight ${item.accent}`}>
              {item.value}
            </div>
            <div className="text-[11px] text-white/60">{item.sub}</div>
          </div>
        ))}

        {/* Capacity gauge card */}
        <div className="bg-[rgba(10,20,25,0.6)] border border-teal-500/30 rounded-xl p-4 shadow-[0_20px_60px_rgba(0,0,0,0.6)] flex flex-col justify-between min-h-[110px]">
          <div className="text-xs text-white/70 font-medium tracking-wide">
            Sınıf Doluluk Oranı
          </div>

          {/* gauge bar */}
          <div className="mt-2">
            <div className="w-full h-4 rounded-md bg-linear-to-r from-sky-700 via-lime-500 to-rose-600 relative overflow-hidden border border-white/20">
              {/* pointer */}
              <div
                className="absolute -top-1 h-6 w-0.5 bg-white 
                shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                style={{ left: `${capacityPercent}%` }}
              />
            </div>
            <div className="text-right text-[11px] text-white/70 mt-1 font-medium">
              {capacityPercent.toFixed(0)}%
            </div>
          </div>

          <div className="text-[11px] text-white/60">
            Ortalama kapasite kullanımı
          </div>
        </div>
      </div>

      {/* FLOW + TABLES + RIGHT SIDE */}
      <section
        className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 
  shadow-[0_30px_120px_rgba(0,0,0,0.8)] relative overflow-auto min-h-[calc(100vh-400px)]"
        style={{ backdropFilter: "blur(12px)" }}
      >
        {/* hafif arkadaki ok gibi şerit */}
        <div className="absolute inset-x-0 top-8 h-[3px] bg-linear-to-r from-cyan-400/20 via-teal-300/30 to-teal-500/0 blur-[2px]" />

        <div className="flex flex-col xl:flex-row gap-6 relative z-10">
          {/* LEFT COLUMN: FLOW STEPS */}
          <div className="flex flex-col gap-3 w-full max-w-[220px] shrink-0 py-8">
            {leftFlow.map((step, i) => (
              <div
                key={i}
                className="bg-[rgba(10,20,25,0.8)] rounded-xl border border-white/20 p-4 shadow-[0_15px_40px_rgba(0,0,0,0.8)]"
              >
                <div className="flex flex-col space-y-1">
                  <div className="text-[11px] text-white/60 leading-snug font-medium">
                    {step.title}
                  </div>
                  <div
                    className={`text-3xl font-semibold leading-none ${step.color}`}
                  >
                    {step.value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CENTER COLUMN: SYNC CIRCLE + TABLES */}
          <div className="flex-1 flex flex-col gap-6 min-w-0 py-8">
            {/* SYNC CLUSTER */}
            <div className="flex flex-col lg:flex-row items-center justify-center gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="rounded-full border border-teal-400/40 bg-[rgba(0,30,35,0.7)] w-24 h-24 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.4)]">
                  <div className="text-3xl font-semibold text-teal-300 leading-none py-1">
                    27
                  </div>
                  <div className="text-[10px] text-white/70 px-2 leading-tight">
                    Saatte Güncellenen Kayıt
                  </div>
                </div>
                <div className="text-[11px] text-white/50 mt-2 flex items-center gap-1 font-medium">
                  <MdArrowDownward className="text-teal-300" />
                  <span>SİSTEM TARAMA</span>
                </div>
              </div>

              {/* tables wrapper */}
              <div className="flex-1 grid lg:grid-cols-2 gap-6 w-full">
                {/* TABLE 1 */}
                <div className="bg-[rgba(5,20,25,0.7)] border border-teal-400/40 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden">
                  <div className="px-4 py-3 border-b border-teal-400/30 text-teal-200 text-sm font-medium flex items-center justify-between">
                    <span>Ders Bazlı Devamsızlık</span>
                    <span className="text-[10px] text-white/50 font-normal">
                      (En çok kaçırılan dersler)
                    </span>
                  </div>
                  <table className="w-full text-left text-[12px] text-white/80">
                    <thead className="text-white/60 text-[11px] uppercase tracking-wide">
                      <tr>
                        <th className="px-4 py-2 font-medium">#</th>
                        <th className="px-4 py-2 font-medium">Ders</th>
                        <th className="px-4 py-2 font-medium text-right">
                          Yoklama
                        </th>
                        <th className="px-4 py-2 font-medium text-right">
                          Ort. Süre
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {tableMostAbsent.map((row, idx) => (
                        <tr key={row.lesson}>
                          <td className="px-4 py-2 text-white/60">{idx + 1}</td>
                          <td className="px-4 py-2 text-white">{row.lesson}</td>
                          <td className="px-4 py-2 text-right text-white/90">
                            {row.count}
                          </td>
                          <td className="px-4 py-2 text-right text-white/90">
                            {row.avg}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* TABLE 2 */}
                <div className="bg-[rgba(5,20,25,0.7)] border border-cyan-400/40 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden">
                  <div className="px-4 py-3 border-b border-cyan-400/30 text-cyan-200 text-sm font-medium flex items-center justify-between">
                    <span>Riskli Sınıflar</span>
                    <span className="text-[10px] text-white/50 font-normal">
                      (Düşük başarı / yüksek yoklama)
                    </span>
                  </div>
                  <table className="w-full text-left text-[12px] text-white/80">
                    <thead className="text-white/60 text-[11px] uppercase tracking-wide">
                      <tr>
                        <th className="px-4 py-2 font-medium">Sınıf</th>
                        <th className="px-4 py-2 font-medium text-right">
                          Öğrenci
                        </th>
                        <th className="px-4 py-2 font-medium text-right">
                          Ort. Not
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {tableRiskClasses.map((row) => (
                        <tr key={row.cls}>
                          <td className="px-4 py-2 text-white">{row.cls}</td>
                          <td className="px-4 py-2 text-right text-white/90">
                            {row.students}
                          </td>
                          <td className="px-4 py-2 text-right text-white/90">
                            {row.avgScore}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-3 w-full max-w-[230px] shrink-0 py-8">
            {rightSide.map((box, i) => (
              <div
                key={i}
                className={`rounded-xl border border-white/20 p-4 shadow-[0_15px_40px_rgba(0,0,0,0.8)] bg-linear-to-br ${box.grad}`}
              >
                <div className="flex flex-col space-y-1">
                  <div className="text-[11px] text-white/60 font-medium leading-snug">
                    {box.label}
                  </div>
                  <div className="text-3xl font-semibold text-white leading-none">
                    {box.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="absolute right-4 top-4 flex flex-col items-end text-[10px] text-white/60 font-medium">
          <div className="flex items-center gap-1 mb-1">
            <span className="w-3 h-2 rounded-sm bg-cyan-400" />
            <span className="w-3 h-2 rounded-sm bg-emerald-400" />
            <span className="w-3 h-2 rounded-sm bg-amber-400" />
            <span className="w-3 h-2 rounded-sm bg-orange-400" />
            <span className="w-3 h-2 rounded-sm bg-rose-500" />
          </div>
          <div className="text-right text-white/50">Düşük → Yüksek Risk</div>
        </div>

        
      </section>
    </div>
  );
}
