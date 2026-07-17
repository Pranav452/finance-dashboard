import Sidebar from "@/components/Sidebar";
import TransactionTable from "@/components/TransactionTable";
import { fetchTransactionData } from "@/lib/fetchTransactionData";
import { fetchFilterOptions } from "@/lib/fetchFilterOptions";
import { buildDateRange, filterSummaryLabel } from "@/lib/dateRange";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function TransactionsPage({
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

  const transactions = await fetchTransactionData({ fromDate, toDate, cityCode, mode, clientName, shipType });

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

      <main className="relative flex flex-1 flex-col overflow-y-auto rounded-3xl bg-zinc-50">
        <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col gap-6 p-8">
          <div className="mb-2 flex items-end justify-between">
            <div>
              <h1 className="text-balance text-3xl font-bold text-zinc-900">
                Revenue and Profitability{" "}
                <span className="text-2xl font-normal text-zinc-500">| Transactions</span>
              </h1>
              <p className="mt-1 text-sm text-zinc-500">Detailed Shipment Transaction Report.</p>
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-500 shadow-sm">
              <span className="size-1.5 rounded-full bg-green-500" />
              {summary}
            </div>
          </div>

          <div className="min-h-0 flex-1">
            <TransactionTable data={transactions} />
          </div>
        </div>
      </main>
    </div>
  );
}
