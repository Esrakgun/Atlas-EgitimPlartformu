"use client";

import Card from "@/app/components/Card";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  LabelList,
} from "recharts";
import React from "react";

const COLORS = ["#38bdf8", "#a855f7", "#f472b6"];

type ChartDatum = { name: string; value: number };

type DonutChartProps = {
  data: ChartDatum[];
  title: string;
};

// Bu label bileşeninin alacağı props'u biz tanımlıyoruz
type CustomLabelProps = {
  // Recharts'ın LabelList içinden geçirdiği değerler:
  x?: number;
  y?: number;
  value?: number;
  index?: number;
  textAnchor?: string;
  dominantBaseline?: string;

  // Ek olarak bizden gelenler:
  data: ChartDatum[];
  total: number;
};

// Label renderer (her dilimde görünen yazı)
const CustomLabel: React.FC<CustomLabelProps> = ({
  x,
  y,
  value,
  index,
  textAnchor,
  dominantBaseline,
  data,
  total,
}) => {
  // index yoksa veya dışarı taşarsa boş dön
  if (index === undefined || !data[index]) return null;

  const item = data[index];
  const pct = total ? Math.round((item.value / total) * 100) : 0;

  return (
    <text
      x={x}
      y={y}
      fill="#fff"
      fontSize={12}
      textAnchor={textAnchor as any}
      dominantBaseline={dominantBaseline as any}
    >
      {item.name} {pct}%
    </text>
  );
};

export default function DonutChart({ data, title }: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <Card>
      <h3 className="mb-2 text-sm text-(--muted)">{title}</h3>

      <div className="h-[260px] relative">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}

              {/* Burada artık kendi label componentimizi kullanıyoruz */}
              <LabelList
                position="outside"
                stroke="none"
                content={
                  <CustomLabel
                    data={data}
                    total={total}
                  />
                }
              />
            </Pie>

            <Tooltip
              contentStyle={{
                background: "var(--panel)",
                border: "1px solid var(--border)",
                borderRadius: 10,
              }}
              labelStyle={{ color: "var(--text)" }}
              itemStyle={{ color: "var(--text)" }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Ortadaki toplam kutucuk */}
        <div className="absolute inset-0 grid place-items-center pointer-events-none">
          <div className="text-center">
            <div className="text-2xl font-semibold text-white">{total}</div>
            <div className="text-xs text-white/70">Toplam</div>
          </div>
        </div>
      </div>
    </Card>
  );
}
