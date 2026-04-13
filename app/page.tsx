import ChartCard from "@/components/ChartCard";
import DashboardHeader from "@/components/DashboardHeader";
import KPICard from "@/components/KPICard";
import Sidebar from "@/components/Sidebar";
import type { KPIData } from "@/types/dashboard";

export default function DashboardPage() {
  const kpis: KPIData[] = [
    {
      title: "Revenue",
      value: "$2.5M",
      yoy: "+9.6%",
      isPositive: true,
      year: 2021,
      progress: 80,
      target: 85,
    },
    {
      title: "Profit",
      value: "$494.3K",
      yoy: "+9.9%",
      isPositive: true,
      year: 2021,
      progress: 65,
      target: 70,
    },
    {
      title: "Unit Sold",
      value: "51.3K",
      yoy: "+5.1%",
      isPositive: true,
      year: 2021,
      progress: 85,
      target: 80,
    },
    {
      title: "Invoices",
      value: "203.0",
      yoy: "+3.6%",
      isPositive: true,
      year: 2021,
      progress: 90,
      target: 88,
    },
  ];

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-zinc-950 p-2">
      <Sidebar />

      <main className="flex flex-1 flex-col overflow-y-auto rounded-3xl bg-zinc-50">
        <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col gap-6 p-8">
          <DashboardHeader />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {kpis.map((kpi) => (
              <KPICard key={kpi.title} data={kpi} />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <ChartCard
              className="min-h-[300px] lg:col-span-2"
              title="Revenue Trend"
              subtitle="CY vs PY"
              action={
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-zinc-400">Line Chart</span>
                  <div className="relative h-4 w-8 rounded-full bg-zinc-800">
                    <div className="absolute right-0.5 top-0.5 size-3 rounded-full bg-white" />
                  </div>
                </div>
              }
            >
              <div className="flex h-full w-full items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 bg-zinc-50">
                <p className="text-pretty px-4 text-center text-sm font-medium text-zinc-400">
                  Ant Design G2 column and line dual axis chart goes here
                </p>
              </div>
            </ChartCard>

            <ChartCard
              className="row-span-2 min-h-[300px] lg:col-span-1"
              title="Revenue by State"
            >
              <div className="mb-4 flex h-40 w-full items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 bg-zinc-50">
                <p className="text-pretty px-4 text-center text-sm font-medium text-zinc-400">
                  L7 geospatial map goes here
                </p>
              </div>

              <div className="mb-4 mt-8 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-zinc-800">City [Top 10]</h4>
                  <p className="text-xs text-zinc-400">CY vs PY</p>
                </div>
                <div className="flex overflow-hidden rounded border border-zinc-300 text-xs">
                  <button className="bg-white px-2 py-1 text-zinc-600">State</button>
                  <button className="bg-zinc-800 px-2 py-1 text-white">City</button>
                </div>
              </div>

              <div className="flex h-[300px] w-full items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 bg-zinc-50">
                <p className="text-pretty px-4 text-center text-sm font-medium text-zinc-400">
                  Ant Design horizontal bar chart goes here
                </p>
              </div>
            </ChartCard>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:col-span-2 lg:-mt-[420px] lg:w-[66%] lg:grid-cols-3">
            <ChartCard title="Revenue by Retailer" subtitle="CY vs PY" className="min-h-[300px]">
              <div className="flex h-full w-full items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 bg-zinc-50">
                <p className="text-pretty px-4 text-center text-sm font-medium text-zinc-400">
                  Horizontal stacked bar chart goes here
                </p>
              </div>
            </ChartCard>

            <ChartCard
              title="Revenue Trend"
              subtitle="by Retailer"
              className="min-h-[300px]"
              action={
                <div className="flex overflow-hidden rounded border border-zinc-300 text-xs">
                  <button className="bg-zinc-800 px-2 py-1 text-white">
                    Retailer
                  </button>
                  <button className="bg-white px-2 py-1 text-zinc-600">
                    Product
                  </button>
                </div>
              }
            >
              <div className="flex h-full w-full items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 bg-zinc-50">
                <p className="text-pretty px-4 text-center text-sm font-medium text-zinc-400">
                  Multiple tiny line and sparkline charts go here
                </p>
              </div>
            </ChartCard>

            <ChartCard title="Revenue" subtitle="by Sales Method" className="min-h-[300px]">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 bg-zinc-50">
                <p className="text-sm font-medium text-zinc-400">
                  Donut pie chart goes here
                </p>
              </div>
            </ChartCard>
          </div>
        </div>
      </main>
    </div>
  );
}
