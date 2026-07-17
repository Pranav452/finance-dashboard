"use client";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";

// ─── Revenue Trend (CY vs PY grouped bar) ─────────────────────────────────────

const revenueChartConfig = {
  cy: { label: "CY", color: "#ef4444" },
  py: { label: "PY", color: "#d4d4d8" },
} satisfies ChartConfig;

export function RevenueTrendChart({
  data,
}: {
  data: { month: string; cy: number; py: number }[];
}) {
  return (
    <ChartContainer config={revenueChartConfig} className="h-full w-full !aspect-auto">
      <BarChart accessibilityLayer data={data} barGap={4} margin={{ left: 4, right: 4, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          interval={0}
          tickMargin={8}
          tick={{ fontSize: 11 }}
        />
        <YAxis tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="py" fill="var(--color-py)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="cy" fill="var(--color-cy)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}

// ─── Retailer / Client Bar Chart (horizontal) ─────────────────────────────────

const retailerBarConfig = {
  value: { label: "Revenue", color: "#22c55e" },
} satisfies ChartConfig;

export function RetailerBarChart({
  data,
}: {
  data: { retailer: string; value: number }[];
}) {
  return (
    <ChartContainer config={retailerBarConfig} className="h-full w-full !aspect-auto">
      <BarChart accessibilityLayer data={data} layout="vertical" margin={{ left: 4, right: 8, top: 4 }}>
        <CartesianGrid horizontal={false} />
        <XAxis type="number" tickLine={false} axisLine={false} />
        <YAxis
          dataKey="retailer"
          type="category"
          tickLine={false}
          axisLine={false}
          width={90}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
          {data.map((entry) => (
            <Cell
              key={`retailer-bar-${entry.retailer}`}
              fill={entry.value < 0 ? "#ef4444" : "#22c55e"}
            />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

// ─── Sales Method / Mode Pie Chart ────────────────────────────────────────────

export function SalesMethodPieChart({
  data,
}: {
  data: { type: string; value: number }[];
}) {
  const salesMethodConfig = Object.fromEntries(
    data.map((d, i) => [
      d.type,
      { label: d.type, color: ["#a1a1aa", "#52525b", "#71717a", "#3f3f46"][i % 4] },
    ]),
  ) satisfies ChartConfig;

  return (
    <ChartContainer config={salesMethodConfig} className="h-full w-full min-h-0 !aspect-auto">
      <PieChart accessibilityLayer margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
        <ChartTooltip content={<ChartTooltipContent nameKey="type" />} />
        <Pie
          data={data}
          dataKey="value"
          nameKey="type"
          innerRadius={42}
          outerRadius={64}
          strokeWidth={2}
        >
          {data.map((entry, i) => (
            <Cell
              key={`sales-method-${entry.type}`}
              fill={["#a1a1aa", "#52525b", "#71717a", "#3f3f46"][i % 4]}
            />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}

// ─── Retailer Trend Chart (multi-line, dynamic clients) ───────────────────────

const CLIENT_COLORS = ["#22c55e", "#71717a", "#eab308", "#ef4444"];

export function RetailerTrendChart({
  data,
  clients,
}: {
  data: { month: string; retailer: string; value: number }[];
  clients: string[];
}) {
  const config = Object.fromEntries(
    clients.map((name, i) => [name, { label: name, color: CLIENT_COLORS[i % CLIENT_COLORS.length] }]),
  ) satisfies ChartConfig;

  return (
    <ChartContainer config={config} className="h-full w-full !aspect-auto">
      <LineChart accessibilityLayer data={data} margin={{ left: 4, right: 4, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        {clients.map((clientName, i) => (
          <Line
            key={clientName}
            type="monotone"
            dataKey="value"
            data={data.filter((d) => d.retailer === clientName)}
            name={clientName}
            stroke={CLIENT_COLORS[i % CLIENT_COLORS.length]}
            strokeWidth={2}
            dot={false}
          />
        ))}
      </LineChart>
    </ChartContainer>
  );
}

// ─── State / Branch Top Chart (horizontal grouped bar) ────────────────────────

const stateTopConfig = {
  cy: { label: "CY", color: "#22c55e" },
  py: { label: "PY", color: "#3f3f46" },
} satisfies ChartConfig;

export function StateTopChart({
  data,
  className,
}: {
  data: { state: string; cy: number; py: number }[];
  className?: string;
}) {
  const dynamicH = Math.max(200, data.length * 28);
  return (
    <ChartContainer
      config={stateTopConfig}
      className={className ?? "w-full !aspect-auto"}
      style={{ height: className ? undefined : `${dynamicH}px` }}
    >
      <BarChart
        accessibilityLayer
        data={data}
        layout="vertical"
        barGap={2}
        margin={{ top: 4, right: 8, bottom: 4, left: 0 }}
      >
        <CartesianGrid horizontal={false} />
        <XAxis type="number" tickLine={false} axisLine={false} hide />
        <YAxis
          dataKey="state"
          type="category"
          tickLine={false}
          axisLine={false}
          width={72}
          tick={{ fontSize: 11 }}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="py" fill="var(--color-py)" radius={[0, 4, 4, 0]} />
        <Bar dataKey="cy" fill="var(--color-cy)" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ChartContainer>
  );
}

// ─── City Top Chart ───────────────────────────────────────────────────────────

export function CityTopChart({
  data,
}: {
  data: { city: string; cy: number; py: number }[];
}) {
  return (
    <ChartContainer config={stateTopConfig} className="h-[250px] w-full !aspect-auto">
      <BarChart
        accessibilityLayer
        data={data}
        layout="vertical"
        barGap={2}
        margin={{ top: 4, right: 8, bottom: 4, left: 0 }}
      >
        <CartesianGrid horizontal={false} />
        <XAxis type="number" tickLine={false} axisLine={false} hide />
        <YAxis
          dataKey="city"
          type="category"
          tickLine={false}
          axisLine={false}
          width={90}
          tick={{ fontSize: 11 }}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="py" fill="var(--color-py)" radius={[0, 4, 4, 0]} />
        <Bar dataKey="cy" fill="var(--color-cy)" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
