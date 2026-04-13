export default function DashboardHeader() {
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div>
        <h1 className="text-balance text-3xl font-bold text-zinc-900">
          Revenue and Profitability{" "}
          <span className="text-2xl font-normal text-zinc-400">| Overview</span>
        </h1>
        <p className="mt-1 text-pretty text-sm text-zinc-500">
          Comprehensive year-over-year financial performance analysis by channel,
          region, and key accounts.
        </p>
      </div>

      <div className="flex flex-col items-end gap-4">
        <div className="text-xs text-zinc-400">
          Filter applied: Year 2021 | Month Apr
        </div>
        <div className="flex gap-6 border-b border-zinc-200">
          <button className="border-b-2 border-zinc-900 pb-2 text-sm font-semibold text-zinc-900">
            Revenue
          </button>
          <button className="pb-2 text-sm font-semibold text-zinc-500 transition-colors hover:text-zinc-900">
            Profit
          </button>
          <button className="pb-2 text-sm font-semibold text-zinc-500 transition-colors hover:text-zinc-900">
            Unit Sold
          </button>
        </div>
      </div>
    </div>
  );
}
