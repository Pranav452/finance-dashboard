import { fmtINR, fmtINRSigned, fmtPct } from "@/lib/format";

const fmtNum = (num: number) => num.toLocaleString("en-IN");

interface RowData {
  name: string;
  revenue: number;
  py: number;
  yoy: number;
  yoyPct: number;
}

export function PerformanceTable({
  data,
  maxRevenue,
  nameLabel,
}: {
  data: RowData[];
  maxRevenue: number;
  nameLabel: string;
}) {
  const totals = data.reduce(
    (acc, row) => ({
      revenue: acc.revenue + row.revenue,
      py: acc.py + row.py,
      yoy: acc.yoy + row.yoy,
    }),
    { revenue: 0, py: 0, yoy: 0 },
  );
  const totalYoyPct = totals.py === 0 ? 0 : (totals.yoy / totals.py) * 100;

  return (
    <div className="flex h-full min-h-0 w-full flex-col text-xs">
      <table className="w-full table-fixed text-left">
        <colgroup>
          <col className="w-[30%]" />
          <col className="w-[22%]" />
          <col className="w-[16%]" />
          <col className="w-[16%]" />
          <col className="w-[16%]" />
        </colgroup>
        <thead>
          <tr className="border-b-2 border-zinc-200 bg-white font-semibold text-zinc-800">
            <th className="py-2 font-semibold">
              {nameLabel} <span className="ml-1 text-[10px]">▼</span>
            </th>
            <th className="py-2 text-right">Revenue</th>
            <th className="py-2 text-right">Last Year</th>
            <th className="py-2 text-right">Δ YoY</th>
            <th className="w-32 py-2 text-right">Δ YoY%</th>
          </tr>
        </thead>
      </table>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <table className="w-full table-fixed text-left">
          <colgroup>
            <col className="w-[30%]" />
            <col className="w-[22%]" />
            <col className="w-[16%]" />
            <col className="w-[16%]" />
            <col className="w-[16%]" />
          </colgroup>
          <tbody>
          {data.map((row) => (
            <tr
              key={row.name}
              className="border-b border-zinc-100 transition-colors hover:bg-zinc-50"
            >
              <td className="max-w-[130px] truncate py-1.5 text-zinc-600">{row.name}</td>
              <td className="min-w-[110px] py-1.5">
                <div className="relative flex h-6 w-full items-center justify-end pr-2">
                  <div
                    className="absolute bottom-1 left-0 top-1 rounded-sm bg-zinc-200"
                    style={{ width: `${(row.revenue / maxRevenue) * 100}%` }}
                  />
                  <span className="relative z-10 text-zinc-800 tabular-nums">
                    {fmtINR(row.revenue)}
                  </span>
                </div>
              </td>
              <td className="py-1.5 text-right text-zinc-600 tabular-nums">
                {fmtINR(row.py)}
              </td>
              <td
                className={`py-1.5 text-right font-medium tabular-nums ${
                  row.yoy > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {fmtINRSigned(row.yoy)}
              </td>
              <td className="flex h-full items-center justify-end gap-2 py-1.5">
                <DeviationBar value={row.yoyPct} />
                <span
                  className={`w-12 text-right font-semibold tabular-nums ${
                    row.yoyPct > 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {fmtPct(row.yoyPct)}
                </span>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>

      <table className="w-full table-fixed text-left">
        <colgroup>
          <col className="w-[30%]" />
          <col className="w-[22%]" />
          <col className="w-[16%]" />
          <col className="w-[16%]" />
          <col className="w-[16%]" />
        </colgroup>
        <tfoot className="border-t-2 border-zinc-200 bg-white font-semibold text-zinc-800">
          <tr>
            <td className="py-2">Total</td>
            <td className="py-2 pr-2 text-right tabular-nums">{fmtINR(totals.revenue)}</td>
            <td className="py-2 text-right tabular-nums">{fmtINR(totals.py)}</td>
            <td className="py-2 text-right text-green-600 tabular-nums">
              {fmtINRSigned(totals.yoy)}
            </td>
            <td className="py-2 pr-0 text-right text-green-600 tabular-nums">
              {fmtPct(totalYoyPct)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function DeviationBar({ value }: { value: number }) {
  const isPositive = value >= 0;
  const width = Math.min(Math.abs(value), 100);

  return (
    <div className="flex h-2.5 w-12 items-center">
      <div className="flex h-full w-1/2 justify-end pr-px">
        {!isPositive ? (
          <div className="h-full rounded-sm bg-red-500" style={{ width: `${width}%` }} />
        ) : null}
      </div>
      <div className="flex h-full w-1/2 justify-start pl-px">
        {isPositive ? (
          <div className="h-full rounded-sm bg-green-500" style={{ width: `${width}%` }} />
        ) : null}
      </div>
    </div>
  );
}
