import type { ShipmentJob } from "@/lib/fetchTransactionData";
import { fmtINR } from "@/lib/format";

export default function TransactionTable({ data }: { data: ShipmentJob[] }) {
  const maxReco = Math.max(...data.map((d) => d.totReco), 1);
  const maxDiff = Math.max(...data.map((d) => Math.abs(d.totDiff)), 1);

  const totalReco   = data.reduce((s, d) => s + d.totReco, 0);
  const totalPaid   = data.reduce((s, d) => s + d.totPaid, 0);
  const totalDiff   = data.reduce((s, d) => s + d.totDiff, 0);
  const avgProfitPct = totalReco === 0 ? 0 : (totalDiff / totalReco) * 100;

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-zinc-100 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-100 p-5">
        <h3 className="text-lg font-bold text-zinc-800">Shipment Transaction Report</h3>
        <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-500">
          {data.length.toLocaleString("en-IN")} records
        </span>
      </div>

      {/* Table */}
      <div className="relative flex-1 overflow-auto">
        <table className="w-full whitespace-nowrap text-left text-xs">
          <thead className="sticky top-0 z-20 bg-[#463831] text-white">
            <tr>
              <th className="border-r border-[#5c4a41] px-3 py-3 font-medium">Job No</th>
              <th className="border-r border-[#5c4a41] px-3 py-3 font-medium">Date</th>
              <th className="border-r border-[#5c4a41] px-3 py-3 font-medium">Client</th>
              <th className="border-r border-[#5c4a41] px-3 py-3 font-medium">Branch</th>
              <th className="border-r border-[#5c4a41] px-3 py-3 font-medium">Mode</th>
              <th className="border-r border-[#5c4a41] px-3 py-3 font-medium">Type</th>
              <th className="border-r border-[#5c4a41] px-3 py-3 font-medium">Service</th>
              <th className="border-r border-[#5c4a41] px-3 py-3 font-medium">POL</th>
              <th className="border-r border-[#5c4a41] px-3 py-3 font-medium">POD</th>
              <th className="border-r border-[#5c4a41] px-3 py-3 font-medium">Agent</th>
              <th className="w-[130px] border-r border-[#5c4a41] px-3 py-3 text-right font-medium">
                Expense (₹)
              </th>
              <th className="w-[130px] border-r border-[#5c4a41] px-3 py-3 text-right font-medium">
                Revenue (₹)
              </th>
              <th className="w-[130px] border-r border-[#5c4a41] px-3 py-3 text-right font-medium">
                Profit (₹)
              </th>
              <th className="w-[72px] px-3 py-3 text-right font-medium">Margin%</th>
            </tr>
          </thead>

          <tbody className="text-zinc-600">
            {data.map((row, idx) => (
              <tr
                key={`${row.jobNo}-${idx}`}
                className="border-b border-zinc-100 transition-colors hover:bg-zinc-50"
              >
                <td className="px-3 py-2 font-mono text-zinc-500">{row.jobNo || "—"}</td>
                <td className="px-3 py-2">{row.docDate || row.mmyyName}</td>
                <td className="max-w-[140px] truncate px-3 py-2">{row.clientName}</td>
                <td className="px-3 py-2">{row.cityCode}</td>
                <td className="px-3 py-2">
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${row.mode === "AIR" ? "bg-sky-100 text-sky-700" : "bg-blue-100 text-blue-700"}`}>
                    {row.mode}
                  </span>
                </td>
                <td className="px-3 py-2">{row.shipType}</td>
                <td className="max-w-[120px] truncate px-3 py-2 text-zinc-500">{row.serviceType}</td>
                <td className="px-3 py-2">{row.pol || "—"}</td>
                <td className="px-3 py-2">{row.pod || "—"}</td>
                <td className="max-w-[100px] truncate px-3 py-2 text-zinc-500">{row.agentName || "—"}</td>

                {/* Expense */}
                <td className="px-3 py-2 text-right tabular-nums text-zinc-500">
                  {fmtINR(row.totPaid)}
                </td>

                {/* Revenue bar */}
                <td className="px-3 py-2">
                  <div className="relative flex h-full w-full items-center justify-end">
                    <div
                      className="absolute inset-y-0 left-0 z-0 rounded-sm bg-zinc-100"
                      style={{ width: `${(row.totReco / maxReco) * 100}%` }}
                    />
                    <span className="relative z-10 tabular-nums">{fmtINR(row.totReco)}</span>
                  </div>
                </td>

                {/* Profit bar */}
                <td className="px-3 py-2">
                  <div className="relative flex h-full w-full items-center justify-end">
                    <div
                      className={`absolute inset-y-0 left-0 z-0 rounded-sm ${row.totDiff >= 0 ? "bg-green-100" : "bg-red-100"}`}
                      style={{ width: `${(Math.abs(row.totDiff) / maxDiff) * 100}%` }}
                    />
                    <span className={`relative z-10 tabular-nums font-medium ${row.totDiff >= 0 ? "text-green-700" : "text-red-600"}`}>
                      {fmtINR(row.totDiff)}
                    </span>
                  </div>
                </td>

                {/* Margin % */}
                <td className={`px-3 py-2 text-right font-semibold tabular-nums ${row.profitPct >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {row.profitPct.toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>

          <tfoot className="sticky bottom-0 z-20 bg-[#463831] font-bold text-white">
            <tr>
              <td colSpan={10} className="border-r border-[#5c4a41] px-3 py-3">
                Total ({data.length.toLocaleString("en-IN")} jobs)
              </td>
              <td className="border-r border-[#5c4a41] px-3 py-3 text-right tabular-nums">
                {fmtINR(totalPaid)}
              </td>
              <td className="border-r border-[#5c4a41] px-3 py-3 text-right tabular-nums">
                {fmtINR(totalReco)}
              </td>
              <td className="border-r border-[#5c4a41] px-3 py-3 text-right tabular-nums">
                {fmtINR(totalDiff)}
              </td>
              <td className="px-3 py-3 text-right tabular-nums">
                {avgProfitPct.toFixed(1)}%
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
