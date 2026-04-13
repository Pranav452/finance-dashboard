import type { KPIData } from "@/types/dashboard";

export default function KPICard({ data }: { data: KPIData }) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-100 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-zinc-700">{data.title}</h3>

      <div className="mb-4 mt-2 flex items-baseline justify-between">
        <span className="text-3xl font-bold text-zinc-900 tabular-nums">
          {data.value}
        </span>
        <span
          className={`flex items-center text-xs font-semibold tabular-nums ${
            data.isPositive ? "text-green-600" : "text-red-600"
          }`}
        >
          YoY: {data.yoy}
          {data.isPositive ? " ▲" : " ▼"}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs font-medium text-zinc-400 tabular-nums">
          {data.year}
        </span>
        <div className="relative h-3 flex-1 rounded-sm bg-zinc-200">
          <div
            className="absolute left-0 top-0 h-full rounded-sm bg-green-400"
            style={{ width: `${data.progress}%` }}
          />
          <div
            className="absolute bottom-[-3px] top-[-3px] w-1 rounded-full bg-zinc-600"
            style={{ left: `${data.target}%` }}
          />
        </div>
      </div>
    </div>
  );
}
