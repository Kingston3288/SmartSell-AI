"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function RoiChart({ data }: { data: { name: string; cost: number; roi: number }[] }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
          <XAxis type="number" tickFormatter={(v) => `$${v / 1000}k`} tick={{ fill: "rgba(255,255,255,0.7)" }} />
          <YAxis dataKey="name" type="category" tick={{ fill: "rgba(255,255,255,0.7)" }} width={120} />
          <Tooltip
            contentStyle={{ background: "rgba(15,23,42,0.95)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12 }}
            formatter={(value: number, name) => `${name === "roi" ? "Return" : "Cost"}: $${value.toLocaleString()}`}
          />
          <Bar dataKey="cost" name="Cost" fill="rgba(255,255,255,0.25)" radius={[0, 10, 10, 0]} />
          <Bar dataKey="roi" name="Return" fill="var(--color-brand)" radius={[0, 10, 10, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
