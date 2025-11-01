"use client";
import Card from "./Card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

type ChartData = { [key: string]: string | number };

export default function ChartBox({
  title,
  data,
  dataKeyX,
  dataKeyY,
}: {
  title: string;
  data: ChartData[];
  dataKeyX: string;
  dataKeyY: string;
}) {
  return (
    <Card className="w-full">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium text-(--muted)">{title}</h3>
      </div>
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey={dataKeyX} stroke="#9aa4b2" />
            <YAxis stroke="#9aa4b2" />
            <Tooltip
              contentStyle={{
                background: "var(--panel)",
                border: "1px solid var(--border)",
                borderRadius: 10,
                color: "var(--text)",
              }}
            />
            <Bar dataKey={dataKeyY} fill="url(#grad)" radius={[8, 8, 0, 0]} />
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--grad-1)" />
                <stop offset="100%" stopColor="var(--grad-2)" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
