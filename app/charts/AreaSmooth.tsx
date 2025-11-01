"use client";


import Card from "@/app/components/Card";
import {AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,} from "recharts";

// type tanımı: veri key'lerini senin kullandığın isimlerle eşledim
type AreaDataPoint = {
  t: string;      // zaman etiketi (ör: "10:00")
  primary: number; // grafik değeri
};

type AreaSmoothProps = {
  data: AreaDataPoint[];
};


export default function AreaSmooth({ data }: AreaSmoothProps) {
  return (
    <Card>
      <h3 className="mb-2 text-sm text-(--muted)">Saatlik Trafik </h3>
      {/* (Area) */}
      <div className="h-[260px]">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid stroke="#2a2e45" strokeDasharray="2 4" />
            <XAxis dataKey="t" stroke="#9aa4b2" />
            <YAxis stroke="#9aa4b2" />
            <Tooltip contentStyle={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 10, color: "var(--text)" }} />
            <defs>
              <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="primary" stroke="#38bdf8" fill="url(#ag)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
