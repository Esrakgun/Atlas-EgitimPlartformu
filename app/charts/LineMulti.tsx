"use client";
import Card from "@/app/components/Card";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";

// ✅ veri tipi
type LineMultiPoint = {
  day: string;  // X eksenindeki gün etiketi
  v1: number;   // birinci seri değeri
  v2: number;   // ikinci seri değeri
};

type LineMultiProps = {
  data: LineMultiPoint[];
};

export default function LineMulti({ data }: LineMultiProps){
  return (
    <Card>
      <h3 className="mb-2 text-sm text-(--muted)">Haftalık Giriş (Çoklu / Kesikli & Noktalı)</h3>
      <div className="h-[260px]">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid stroke="#2a2e45" strokeDasharray="3 3" />
            <XAxis dataKey="day" stroke="#9aa4b2" />
            <YAxis stroke="#9aa4b2" />
            <Tooltip contentStyle={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 10, color: "var(--text)" }} />
            <defs>
              <linearGradient id="c1" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
            <Line type="monotone" dataKey="v1" stroke="url(#c1)" strokeWidth={3} dot={{ r: 2, stroke:"#38bdf8" }} />
            <Line type="monotone" dataKey="v2" stroke="#f472b6" strokeWidth={2} strokeDasharray="6 6" dot={{ r: 0 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
