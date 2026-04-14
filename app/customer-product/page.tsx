import ChartCard from "@/components/ChartCard";
import { PerformanceTable } from "@/components/DataTable";
import DashboardHeader from "@/components/DashboardHeader";
import KPICard from "@/components/KPICard";
import ProductTrendGrid from "@/components/ProductTrendGrid";
import Sidebar from "@/components/Sidebar";
import { fetchCustomerData } from "@/lib/fetchCustomerData";
import { fetchFilterOptions } from "@/lib/fetchFilterOptions";
import { buildDateRange, filterSummaryLabel } from "@/lib/dateRange";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function CustomerProductPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params        = await searchParams;
  const filterOptions = await fetchFilterOptions();

  const { fromDate, toDate } = buildDateRange(params.year, params.month);
  const cityCode   = typeof params.branch   === "string" ? params.branch   : undefined;
  const mode       = typeof params.mode     === "string" ? params.mode     : undefined;
  const clientName = typeof params.client   === "string" ? params.client   : undefined;
  const shipType   = typeof params.shiptype === "string" ? params.shiptype : undefined;

  const { kpis, clientRows, serviceRows, maxClientRev, maxServiceRev } =
    await fetchCustomerData({ fromDate, toDate, cityCode, mode, clientName, shipType });

  const summary = filterSummaryLabel({
    year:   params.year,
    month:  params.month,
    branch: params.branch,
    mode:   params.mode,
    client: params.client,
  });

  // ProductTrendGrid needs ServiceTrendRow[] — pass empty if no data
  // (recordset 13 from SP is fetched inside fetchCustomerData; expose via a
  //  separate prop if you need it — for now use empty array as placeholder)
  const serviceTrendData: import("@/components/ProductTrendGrid").ServiceTrendRow[] = [];

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-zinc-950 p-2">
      <Sidebar filterOptions={filterOptions} />

      <main className="flex flex-1 flex-col overflow-y-auto rounded-3xl bg-zinc-50">
        <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col gap-4 p-8">
          <DashboardHeader
            title="Revenue and Profitability"
            subtitle="| Customer and Product"
            description="Comparative YOY Analysis of Core KPIs by Customer and Product."
            filterSummary={summary}
          />

          <div className="mt-2 grid min-h-0 flex-1 grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left column */}
            <div className="flex min-h-0 flex-col gap-6 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {kpis.map((kpi) => (
                  <KPICard key={kpi.title} data={kpi} />
                ))}
              </div>

              <ChartCard
                title="Revenue Breakdown"
                subtitle="by Client (YOY)"
                className="min-h-0 flex-1 overflow-hidden"
              >
                <div className="mt-4 h-[calc(100%-2rem)] min-h-0 pr-2">
                  <PerformanceTable
                    data={clientRows.map((r) => ({ name: r.name, revenue: r.revenue, py: r.py, yoy: r.yoy, yoyPct: r.yoyPct }))}
                    maxRevenue={maxClientRev}
                    nameLabel="Client"
                  />
                </div>
              </ChartCard>
            </div>

            {/* Right column */}
            <div className="flex min-h-0 flex-col gap-6 lg:col-span-5">
              <ChartCard
                title="Revenue Trend"
                subtitle="by Service Type (₹K)"
                className="h-[300px]"
              >
                <div className="mt-3">
                  <ProductTrendGrid data={serviceTrendData} />
                </div>
              </ChartCard>

              <ChartCard
                title="Revenue Breakdown"
                subtitle="by Service Type (YOY)"
                className="min-h-0 flex-1 overflow-hidden"
              >
                <div className="mt-4 h-[calc(100%-2rem)] min-h-0 pr-2">
                  <PerformanceTable
                    data={serviceRows.map((r) => ({ name: r.name, revenue: r.revenue, py: r.py, yoy: r.yoy, yoyPct: r.yoyPct }))}
                    maxRevenue={maxServiceRev}
                    nameLabel="Service"
                  />
                </div>
              </ChartCard>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
