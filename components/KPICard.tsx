import type { KPIData } from "@/types/dashboard";

export default function KPICard({ data }: { data: KPIData }) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">{data.title}</h3>

      <div className="mb-4 mt-3 flex items-baseline justify-between gap-2">
        <span className="text-3xl font-bold tabular-nums text-zinc-900">
          {data.value}
        </span>
        <span
          className={`flex shrink-0 items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
            data.isPositive
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-600"
          }`}
        >
          YoY: {data.yoy}
          {data.isPositive ? " ▲" : " ▼"}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-[11px] font-medium tabular-nums text-zinc-400">
          {data.year}
        </span>
        <div className="relative h-2 flex-1 rounded-full bg-zinc-100">
          <div
            className="absolute left-0 top-0 h-full rounded-full bg-green-400"
            style={{ width: `${data.progress}%` }}
          />
          {data.target != null && (
            <div
              className="absolute top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-zinc-500"
              style={{ left: `${data.target}%` }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
