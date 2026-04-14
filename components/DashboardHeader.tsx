interface DashboardHeaderProps {
  title?:         string;
  subtitle?:      string;
  description?:   string;
  filterSummary?: string; // e.g. "FY 2025 | Branch: BOM | Mode: AIR"
}

export default function DashboardHeader({
  title         = "Revenue and Profitability",
  subtitle      = "| Overview",
  description   = "Comprehensive year-over-year financial performance analysis by channel, region, and key accounts.",
  filterSummary = "All data",
}: DashboardHeaderProps) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div>
        <h1 className="text-balance text-3xl font-bold text-zinc-900">
          {title}{" "}
          <span className="text-2xl font-normal text-zinc-400">{subtitle}</span>
        </h1>
        <p className="mt-1 text-pretty text-sm text-zinc-500">{description}</p>
      </div>

      <div className="flex flex-col items-end gap-3">
        {/* Active filter chip */}
        <div className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-500 shadow-sm">
          <span className="size-1.5 rounded-full bg-green-500" />
          {filterSummary}
        </div>

        <div className="flex gap-6 border-b border-zinc-200">
          <button className="border-b-2 border-zinc-900 pb-2 text-sm font-semibold text-zinc-900">
            Revenue
          </button>
          <button className="pb-2 text-sm font-semibold text-zinc-500 transition-colors hover:text-zinc-900">
            Profit
          </button>
          <button className="pb-2 text-sm font-semibold text-zinc-500 transition-colors hover:text-zinc-900">
            Jobs
          </button>
        </div>
      </div>
    </div>
  );
}
