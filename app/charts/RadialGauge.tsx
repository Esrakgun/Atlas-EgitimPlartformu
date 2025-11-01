"use client";
import Card from "@/app/components/Card";
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";



export default function RadialGauge({
  value,
  label = "Tamamlanma",
}: {
  value: number;
  label?: string;
}) {
  const data = [{ name: label, value, fill: "url(#rg)" }];

  return (
    <Card>
      <h3 className="mb-2 text-sm text-(--muted)">{label}</h3>

      <div className="relative h-[220px]">
        <ResponsiveContainer>
          <RadialBarChart
            data={data}
            innerRadius="70%"
            outerRadius="100%"
            startAngle={180}
            endAngle={0}
          >
            <defs>
              <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar dataKey="value" cornerRadius={20} />
          </RadialBarChart>
        </ResponsiveContainer>

        {/* yüzdelik yazı (ortada, gradient ile) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-violet-500 drop-shadow-[0_0_6px_rgba(0,0,0,0.4)]">
            {value}%
          </span>

          <span className="text-xs text-(--muted) mt-1">Toplam</span>
        </div>
      </div>
    </Card>
  );
}
