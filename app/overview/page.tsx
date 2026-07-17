import ChartCard from "@/components/ChartCard";
import DashboardHeader from "@/components/DashboardHeader";
import {
  RetailerBarChart,
  RetailerTrendChart,
  RevenueTrendChart,
  SalesMethodPieChart,
  StateTopChart,
} from "@/components/DashboardCharts";
import KPICard from "@/components/KPICard";
import RevenueMap from "@/components/RevenueMap";
import Sidebar from "@/components/Sidebar";
import ServiceCountCards from "@/components/ServiceCountCards";
import ExpenseCard from "@/components/ExpenseCard";
import { fetchDashboardData } from "@/lib/fetchDashboardData";
import { fetchFilterOptions } from "@/lib/fetchFilterOptions";
import { buildDateRange, filterSummaryLabel } from "@/lib/dateRange";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function OverviewPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params        = await searchParams;
  const filterOptions = await fetchFilterOptions();

  const { fromDate, toDate } = buildDateRange(params.year, params.month, params.fy);
  const cityCode   = typeof params.branch   === "string" ? params.branch   : undefined;
  const mode       = typeof params.mode     === "string" ? params.mode     : undefined;
  const clientName = typeof params.client   === "string" ? params.client   : undefined;
  const shipType   = typeof params.shiptype === "string" ? params.shiptype : undefined;

  const {
    kpis, revenueTrend, retailers, salesMethods, retailerTrend, branches,
    serviceBreakdown, totalExpense,
  } = await fetchDashboardData({ fromDate, toDate, cityCode, mode, clientName, shipType });

  // Top-4 unique client names in insertion order (for RetailerTrendChart lines)
  const clients = Array.from(new Set(retailerTrend.map((d) => d.retailer))).slice(0, 4);

  const cyRevenue = serviceBreakdown.reduce((s, d) => s + d.revenue, 0) || totalExpense / 0.6;

  const summary = filterSummaryLabel({
    year:   params.year,
    month:  params.month,
    branch: params.branch,
    mode:   params.mode,
    client: params.client,
    fy:     params.fy,
  });

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-zinc-950 p-2">
      <Sidebar filterOptions={filterOptions} />

      <main className="flex flex-1 flex-col overflow-y-auto rounded-3xl bg-zinc-50">
        <div className="mx-auto w-full max-w-[1600px] p-8">
          <DashboardHeader filterSummary={summary} />

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-4">
            <div className="flex flex-col gap-5 lg:col-span-3">

              {/* ── Row 1: financial KPI cards ── */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                {kpis.map((kpi) => (
                  <KPICard key={kpi.title} data={kpi} />
                ))}
              </div>

              {/* ── Row 2: service-count cards + expense card ── */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
                <ServiceCountCards data={serviceBreakdown} />
                <ExpenseCard
                  totalExpense={totalExpense}
                  totalRevenue={cyRevenue}
                  serviceBreakdown={serviceBreakdown}
                />
              </div>

              {/* ── Row 3: Revenue Trend ── */}
              <ChartCard title="Revenue Trend" subtitle="CY vs PY (₹ thousands)" className="h-[300px]">
                <RevenueTrendChart data={revenueTrend} />
              </ChartCard>

              {/* ── Row 4: three analysis charts ── */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <ChartCard title="Revenue by Client" subtitle="Top 10" className="h-[280px]">
                  <RetailerBarChart data={retailers} />
                </ChartCard>

                <ChartCard title="Revenue Trend" subtitle="by Client" className="h-[280px]">
                  <RetailerTrendChart data={retailerTrend} clients={clients} />
                </ChartCard>

                <ChartCard title="Revenue" subtitle="by Mode" className="h-[280px]">
                  <SalesMethodPieChart data={salesMethods} />
                </ChartCard>
              </div>
            </div>

            {/* ── Right sidebar: branch map ── */}
            <div className="lg:col-span-1">
              <ChartCard title="Revenue by Branch" className="h-auto">
                <div className="flex flex-col gap-4">
                  <div>
                    <RevenueMap />
                  </div>

                  <div>
                    <h4 className="mb-0.5 text-sm font-semibold text-zinc-800">Branch [Top 10]</h4>
                    <p className="mb-3 text-[10px] text-zinc-400">CY vs PY (est.)</p>
                    <StateTopChart data={branches} />
                  </div>
                </div>
              </ChartCard>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
