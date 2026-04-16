import type { ServiceBreakdown } from "@/lib/fetchDashboardData";
import { fmtINRCompact } from "@/lib/format";
import { Ship, Plane, Package, Layers } from "lucide-react";

const SERVICE_META: Record<string, { icon: React.ElementType; color: string; bg: string; border: string }> = {
  FFD:      { icon: Ship,    color: "text-blue-600",   bg: "bg-blue-50",   border: "border-blue-100" },
  CCLR:     { icon: Layers,  color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
  "FFD+CCLR": { icon: Package, color: "text-violet-600", bg: "bg-violet-50", border: "border-violet-100" },
  EXW:      { icon: Plane,   color: "text-amber-600",  bg: "bg-amber-50",  border: "border-amber-100" },
};

const SERVICE_LABEL: Record<string, string> = {
  FFD:        "Freight Forwarding",
  CCLR:       "Custom Clearance",
  "FFD+CCLR": "FFD + Clearance",
  EXW:        "Ex-Works",
};

export default function ServiceCountCards({
  data,
}: {
  data: ServiceBreakdown[];
}) {
  // keep only the 4 named services, in a fixed order
  const ORDER = ["FFD", "CCLR", "FFD+CCLR", "EXW"];
  const map   = Object.fromEntries(data.map((d) => [d.shortName, d]));
  const rows  = ORDER.map((key) => map[key]).filter(Boolean);

  return (
    <>
      {rows.map((svc) => {
        const meta       = SERVICE_META[svc.shortName] ?? SERVICE_META["CCLR"];
        const Icon       = meta.icon;
        const isProfit   = svc.profit >= 0;
        const marginPct  = svc.revenue > 0 ? (svc.profit / svc.revenue) * 100 : 0;

        return (
          <div
            key={svc.shortName}
            className={`flex flex-col gap-3 rounded-xl border ${meta.border} ${meta.bg} p-4 shadow-sm`}
          >
            {/* Header row */}
            <div className="flex items-start justify-between">
              <div className={`flex size-9 items-center justify-center rounded-lg bg-white shadow-sm ${meta.color}`}>
                <Icon size={18} />
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  isProfit ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                }`}
              >
                {isProfit ? "▲" : "▼"} {Math.abs(marginPct).toFixed(1)}% margin
              </span>
            </div>

            {/* Job count — the big number */}
            <div>
              <p className="text-[11px] font-medium text-zinc-500">
                {SERVICE_LABEL[svc.shortName] ?? svc.name}
              </p>
              <p className={`mt-0.5 text-3xl font-bold tabular-nums ${meta.color}`}>
                {svc.jobs.toLocaleString("en-IN")}
                <span className="ml-1 text-xs font-normal text-zinc-400">jobs</span>
              </p>
            </div>

            {/* Revenue / Expense row */}
            <div className="flex items-center justify-between border-t border-white/60 pt-2 text-[11px]">
              <div>
                <p className="text-zinc-400">Revenue</p>
                <p className="font-semibold text-zinc-700">{fmtINRCompact(svc.revenue)}</p>
              </div>
              <div className="text-right">
                <p className="text-zinc-400">Expense</p>
                <p className="font-semibold text-red-500">{fmtINRCompact(svc.expense)}</p>
              </div>
              <div className="text-right">
                <p className="text-zinc-400">Profit</p>
                <p className={`font-semibold ${isProfit ? "text-green-600" : "text-red-600"}`}>
                  {fmtINRCompact(svc.profit)}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
