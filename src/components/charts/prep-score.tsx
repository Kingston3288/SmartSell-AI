"use client";

import { RadialBar, RadialBarChart, ResponsiveContainer } from "recharts";

export function PrepScoreChart({ value, potential }: { value: number; potential: number }) {
  const data = [
    { name: "Current", value, fill: "var(--color-brand)" },
    { name: "Potential", value: potential, fill: "rgba(255,255,255,0.2)" },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <RadialBarChart
          innerRadius="50%"
          outerRadius="110%"
          startAngle={180}
          endAngle={-180}
          data={data}
        >
          <RadialBar minAngle={15} background clockWise dataKey="value" cornerRadius={12} />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
}
