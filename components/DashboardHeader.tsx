interface DashboardHeaderProps {
  title?:         string;
  subtitle?:      string;
  description?:   string;
  filterSummary?: string;
}

export default function DashboardHeader({
  title         = "Revenue and Profitability",
  subtitle      = "| Overview",
  description   = "Comprehensive year-over-year financial performance analysis by channel, region, and key accounts.",
  filterSummary = "All data",
}: DashboardHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-6">
      <div className="min-w-0">
        <h1 className="text-balance text-2xl font-bold text-zinc-900 md:text-3xl">
          {title}{" "}
          <span className="text-xl font-normal text-zinc-400 md:text-2xl">{subtitle}</span>
        </h1>
        <p className="mt-1 text-pretty text-sm text-zinc-500">{description}</p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-3">
        <div className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-500 shadow-sm">
          <span className="size-1.5 rounded-full bg-green-500" />
          {filterSummary}
        </div>

        <div className="flex gap-5 border-b border-zinc-200">
          {["Revenue", "Profit", "Jobs"].map((tab, i) => (
            <button
              key={tab}
              className={`pb-2 text-sm font-semibold transition-colors ${
                i === 0
                  ? "border-b-2 border-zinc-900 text-zinc-900"
                  : "text-zinc-400 hover:text-zinc-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
