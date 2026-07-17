"use client";

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import type { ServiceTrendRow } from "@/lib/fetchCustomerData";

// Re-export so the page can import the type from here too
export type { ServiceTrendRow };

const serviceChartConfig = {
  CCLR_REV:   { label: "Customs Clearance",  color: "#22c55e" },
  FFD_REV:    { label: "Freight Forwarding",  color: "#3b82f6" },
  EXW_REV:    { label: "Ex-Works",            color: "#eab308" },
  FFDCLR_REV: { label: "FFD + Clearance",     color: "#ef4444" },
  OTHER_REV:  { label: "Other",               color: "#a1a1aa" },
} satisfies ChartConfig;

export default function ProductTrendGrid({ data }: { data: ServiceTrendRow[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-[210px] w-full items-center justify-center">
        <p className="text-xs text-zinc-400">No service trend data available</p>
      </div>
    );
  }

  const chartData = data.map((d) => ({
    month:      d.MMYY_NAME,
    CCLR_REV:   d.CCLR_REV   / 1000,
    FFD_REV:    d.FFD_REV    / 1000,
    EXW_REV:    d.EXW_REV    / 1000,
    FFDCLR_REV: d.FFDCLR_REV / 1000,
    OTHER_REV:  d.OTHER_REV  / 1000,
  }));

  return (
    <ChartContainer config={serviceChartConfig} className="h-[210px] w-full !aspect-auto">
      <LineChart
        accessibilityLayer
        data={chartData}
        margin={{ left: 4, right: 8, top: 8, bottom: 8 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} interval={0} tick={{ fontSize: 9 }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10 }} unit="K" />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Line dataKey="CCLR_REV"   type="monotone" stroke="var(--color-CCLR_REV)"   dot={false} strokeWidth={1.75} />
        <Line dataKey="FFD_REV"    type="monotone" stroke="var(--color-FFD_REV)"    dot={false} strokeWidth={1.75} />
        <Line dataKey="EXW_REV"    type="monotone" stroke="var(--color-EXW_REV)"    dot={false} strokeWidth={1.75} />
        <Line dataKey="FFDCLR_REV" type="monotone" stroke="var(--color-FFDCLR_REV)" dot={false} strokeWidth={1.75} />
        <Line dataKey="OTHER_REV"  type="monotone" stroke="var(--color-OTHER_REV)"  dot={false} strokeWidth={1.75} />
      </LineChart>
    </ChartContainer>
  );
}
