"use client";
import Card from "@/app/components/Card";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

type RadarPoint = {
  k: string; // kategori (ör: Matematik, Fen Bilimleri)
  s: number; // skor / başarı yüzdesi
};

type RadarScoreProps = {
  data: RadarPoint[];
};

export default function RadarScore({ data }: RadarScoreProps) {
  return (
    <Card>
      <h3 className="mb-2 text-sm text-(--muted)">Ders Bazlı Başarı Haritası</h3>
      <div className="h-[260px]">
        <ResponsiveContainer>
          <RadarChart data={data}>
            <PolarGrid stroke="#2a2e45" />
            <PolarAngleAxis
              dataKey="k"
              tick={{ fill: "#9aa4b2", fontSize: 11 }}
            />
            <Tooltip
              formatter={(value: number) => `${value}% başarı`}
              contentStyle={{
                background: "var(--panel)",
                border: "1px solid var(--border)",
                borderRadius: 10,
                color: "var(--text)",
              }}
            />
            <Radar
              dataKey="s"
              stroke="#38bdf8"
              fill="#38bdf8"
              fillOpacity={0.35}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
