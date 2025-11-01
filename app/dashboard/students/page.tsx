"use client";

import Image from "next/image";
import {
  STUDENTS,
  COMPLETED_TODAY,
  PENDING_BY_STUDENT,
  STUDY_TIME_SERIES,
  TODAY_AVG_SUCCESS,
} from "../constants/students";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from "recharts";

export default function StudentsPage() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-8 space-y-10">
      <h1 className="text-2xl font-bold mb-2">🎓 Öğrenci Başarı Dashboard</h1>
      <p className="text-white/70 mb-8">
        Öğrencilerin çalışma performansları, konu tamamlama süreleri, puan
        trendleri ve görev durumları.
      </p>

      {/* Öğrenci Kartları */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-10 gap-y-10">
        {STUDENTS.map((s) => (
          <div
            key={s.id}
            className="bg-[#1e1b4b] rounded-2xl p-6 shadow-lg flex flex-col items-center text-center border border-transparent hover:border-cyan-400/40 transition"
          >
            <div className="relative aspect-square w-36 rounded-2xl overflow-hidden mb-4">
              <Image
                src={s.photo || "/students/default.jpg"}
                alt={s.name}
                fill
                className="object-cover rounded-2xl"
              />
            </div>

            <div className="text-lg font-semibold">{s.name}</div>
            <div className="text-sm text-white/70 mb-4">Öğrenci</div>

            <div className="w-full space-y-2 text-sm">
              <div className="bg-white/5 px-3 py-2 rounded-md flex justify-between">
                <span className="text-white/70">İlk Doğru Süresi</span>
                <span className="font-bold">{s.firstCorrectTime}</span>
              </div>
              <div className="bg-white/5 px-3 py-2 rounded-md flex justify-between">
                <span className="text-white/70">Konu Tamamlama</span>
                <span className="font-bold text-cyan-300">
                  {s.topicCompletionTime}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Üst Grafikler */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Bugün tamamlanan kaynaklar */}
        <div className="bg-[#1e1b4b] rounded-2xl p-6 shadow-md">
          <div className="font-semibold mb-2">Bugün Tamamlanan Kaynaklar</div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={COMPLETED_TODAY}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.1)"
              />
              <XAxis dataKey="name" stroke="#fff" />
              <YAxis stroke="#fff" allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid #312e81",
                }}
              />
              <Bar dataKey="count" fill="#22d3ee" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Günlük ortalama çalışma süresi */}
        <div className="bg-[#1e1b4b] rounded-2xl p-6 shadow-md">
          <div className="font-semibold mb-2">
            Günlük Ortalama Çalışma Süresi
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={STUDY_TIME_SERIES}>
              <CartesianGrid stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="date" stroke="#fff" />
              <YAxis stroke="#fff" />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid #312e81",
                }}
              />
              <Line
                type="monotone"
                dataKey="hours"
                stroke="#22d3ee"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[#1e1b4b] rounded-2xl p-6 shadow-md flex flex-col items-center justify-center">
          <div className="font-semibold mb-2">Bugünkü Ortalama Başarı</div>

          <ResponsiveContainer
            width="100%"
            height={200}
            className="font-semibold mb-5"
          >
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="95%"
              barSize={16}
              data={[
                {
                  name: "today",
                  value: TODAY_AVG_SUCCESS.value,
                  fill: "#22d3ee",
                },
              ]} // renk data’da
              startAngle={90}
              endAngle={-270}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, TODAY_AVG_SUCCESS.max]} // örn. [0, 100]
                tick={false}
              />
              <RadialBar dataKey="value" /> {/* yalın, problem yok */}
            </RadialBarChart>
          </ResponsiveContainer>

          <div className="text-center -mt-6">
            <div className="text-3xl font-bold text-white">
              {TODAY_AVG_SUCCESS.label}
            </div>
            <div className="text-sm text-white/70">Başarı Oranı</div>
          </div>
        </div>
      </div>

      {/* Alt Grafikler */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#1e1b4b] rounded-2xl p-6 shadow-md">
          <div className="font-semibold mb-3">Bekleyen Görev Dağılımı</div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={PENDING_BY_STUDENT}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.1)"
              />
              <XAxis dataKey="name" stroke="#fff" />
              <YAxis stroke="#fff" allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid #312e81",
                }}
              />
              <Legend wrapperStyle={{ color: "#fff" }} />
              <Bar dataKey="video" stackId="a" fill="#22d3ee" name="Video" />
              <Bar dataKey="reading" stackId="a" fill="#f59e0b" name="Okuma" />
              <Bar dataKey="quiz" stackId="a" fill="#a78bfa" name="Quiz" />
              <Bar
                dataKey="assignment"
                stackId="a"
                fill="#34d399"
                name="Ödev"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
