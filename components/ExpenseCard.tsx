import type { ServiceBreakdown } from "@/lib/fetchDashboardData";
import { fmtINRCompact, fmtINR } from "@/lib/format";
import { TrendingDown } from "lucide-react";

export default function ExpenseCard({
  totalExpense,
  totalRevenue,
  serviceBreakdown,
}: {
  totalExpense:     number;
  totalRevenue:     number;
  serviceBreakdown: ServiceBreakdown[];
}) {
  const expensePct = totalRevenue > 0 ? (totalExpense / totalRevenue) * 100 : 0;
  const maxExpense = Math.max(...serviceBreakdown.map((s) => s.expense), 1);

  // Palette per service
  const BAR_COLOR: Record<string, string> = {
    FFD:        "bg-blue-500",
    CCLR:       "bg-emerald-500",
    "FFD+CCLR": "bg-violet-500",
    EXW:        "bg-amber-500",
    Other:      "bg-zinc-400",
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-red-100 bg-red-50 p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex size-9 items-center justify-center rounded-lg bg-white shadow-sm text-red-500">
          <TrendingDown size={18} />
        </div>
        <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold text-red-700">
          {expensePct.toFixed(1)}% of Revenue
        </span>
      </div>

      {/* Total expense */}
      <div>
        <p className="text-[11px] font-medium text-zinc-500">Total Expense</p>
        <p className="mt-0.5 text-3xl font-bold tabular-nums text-red-600">
          {fmtINRCompact(totalExpense)}
        </p>
        <p className="mt-0.5 text-[10px] text-zinc-400">{fmtINR(totalExpense)} full amount</p>
      </div>

      {/* Breakdown bars */}
      <div className="flex flex-col gap-2 border-t border-white/60 pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-zinc-400">
          Expense by Service
        </p>
        {serviceBreakdown
          .filter((s) => s.expense > 0)
          .sort((a, b) => b.expense - a.expense)
          .map((svc) => {
            const pct = (svc.expense / maxExpense) * 100;
            const barColor = BAR_COLOR[svc.shortName] ?? "bg-zinc-400";
            return (
              <div key={svc.shortName} className="flex items-center gap-2">
                {/* Label */}
                <span className="w-[68px] shrink-0 text-[10px] font-medium text-zinc-600">
                  {svc.shortName}
                </span>
                {/* Bar */}
                <div className="relative h-3 flex-1 overflow-hidden rounded-sm bg-white/70">
                  <div
                    className={`absolute inset-y-0 left-0 rounded-sm ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {/* Amount */}
                <span className="w-[52px] shrink-0 text-right text-[10px] tabular-nums text-zinc-600">
                  {fmtINRCompact(svc.expense)}
                </span>
              </div>
            );
          })}
      </div>
    </div>
  );
}
