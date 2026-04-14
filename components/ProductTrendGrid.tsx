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

// ─── Row shape from SP recordset 14 (SERVICE TYPE MONTHLY TREND) ─────────────
export interface ServiceTrendRow {
  MMYY_NAME:  string;
  CCLR_REV:   number;
  FFD_REV:    number;
  EXW_REV:    number;
  FFDCLR_REV: number;
  OTHER_REV:  number;
}

const serviceChartConfig = {
  CCLR_REV:   { label: "Customs Clearance",  color: "#22c55e" },
  FFD_REV:    { label: "Freight Forwarding",  color: "#3b82f6" },
  EXW_REV:    { label: "Ex-Works",            color: "#eab308" },
  FFDCLR_REV: { label: "FFD + Clearance",     color: "#ef4444" },
  OTHER_REV:  { label: "Other",               color: "#a1a1aa" },
} satisfies ChartConfig;

export default function ProductTrendGrid({ data }: { data: ServiceTrendRow[] }) {
  // Normalise to ₹ thousands for readability on axis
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
