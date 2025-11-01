"use client";

import Card from "@/app/components/Card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

// veri tipi
type MonthlyStackRow = {
  m: string; // ay etiketi (ör: "Jan")
  a: number; // ilk seri
  b: number; // ikinci seri
};

type BarStackedProps = {
  data: MonthlyStackRow[];
};

export default function BarStacked({ data }: BarStackedProps) {
  return (
    <Card>
      <h3 className="mb-2 text-sm text-(--muted)">
        Aylık Oturumlar 
        {/* //(Stacked Bar) */}
      </h3>

      <div className="h-[260px]">
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="m" stroke="#9aa4b2" />
            <YAxis stroke="#9aa4b2" />

            <Tooltip
              contentStyle={{
                backgroundColor: "transparent", // 👈 arka plan yok
                border: "1px solid var(--border)",
                borderRadius: 10,
                color: "var(--text)",
              }}
              wrapperStyle={{
                backgroundColor: "transparent", // 👈 ekstra güvence
              }}
              cursor={false} // 👈 hover highlight yok
            />

            <Legend
              wrapperStyle={{
                color: "var(--muted)",
              }}
            />

            <defs>
              <linearGradient id="gb" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>

            <Bar
              dataKey="a"
              stackId="x"
              fill="url(#gb)"
              radius={[8, 8, 0, 0]}
              activeBar={false} // tıklayınca beyaz overlay olmasın
            />
            <Bar
              dataKey="b"
              stackId="x"
              fill="#f472b6"
              radius={[8, 8, 0, 0]}
              activeBar={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
