"use client";

import { useState, useMemo } from "react";
import type { ShipmentJob } from "@/lib/fetchTransactionData";
import { fmtINR } from "@/lib/format";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGE_SIZE = 50;

export default function TransactionTable({ data }: { data: ShipmentJob[] }) {
  const [page, setPage] = useState(0);

  const totalPages = Math.max(1, Math.ceil(data.length / PAGE_SIZE));
  const pageData   = useMemo(
    () => data.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
    [data, page],
  );

  const maxReco = useMemo(() => Math.max(...data.map((d) => d.totReco), 1), [data]);
  const maxDiff = useMemo(() => Math.max(...data.map((d) => Math.abs(d.totDiff)), 1), [data]);

  const totalReco      = useMemo(() => data.reduce((s, d) => s + d.totReco,  0), [data]);
  const totalPaid      = useMemo(() => data.reduce((s, d) => s + d.totPaid,  0), [data]);
  const totalDiff      = useMemo(() => data.reduce((s, d) => s + d.totDiff,  0), [data]);
  const avgProfitPct   = totalReco === 0 ? 0 : (totalDiff / totalReco) * 100;

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-zinc-100 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4">
        <h3 className="text-base font-bold text-zinc-800">Shipment Transaction Report</h3>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-500">
            {data.length.toLocaleString("en-IN")} records
          </span>
          {/* Pagination controls */}
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="flex size-7 items-center justify-center rounded border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={14} />
              </button>
              <span className="min-w-[80px] text-center text-xs text-zinc-500">
                {page + 1} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page === totalPages - 1}
                className="flex size-7 items-center justify-center rounded border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>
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
            {pageData.map((row, idx) => (
              <tr
                key={`${row.jobNo}-${page * PAGE_SIZE + idx}`}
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

                <td className="px-3 py-2 text-right tabular-nums text-zinc-500">
                  {fmtINR(row.totPaid)}
                </td>

                <td className="px-3 py-2">
                  <div className="relative flex h-full w-full items-center justify-end">
                    <div
                      className="absolute inset-y-0 left-0 z-0 rounded-sm bg-zinc-100"
                      style={{ width: `${(row.totReco / maxReco) * 100}%` }}
                    />
                    <span className="relative z-10 tabular-nums">{fmtINR(row.totReco)}</span>
                  </div>
                </td>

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

      {/* Pagination footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-zinc-100 px-5 py-3">
          <span className="text-xs text-zinc-400">
            Showing {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, data.length)} of {data.length.toLocaleString("en-IN")}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(0)}
              disabled={page === 0}
              className="rounded px-2 py-1 text-xs text-zinc-500 transition-colors hover:bg-zinc-100 disabled:opacity-40"
            >
              First
            </button>
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="flex size-7 items-center justify-center rounded border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-50 disabled:opacity-40"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="min-w-[90px] text-center text-xs text-zinc-600">
              Page {page + 1} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              className="flex size-7 items-center justify-center rounded border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-50 disabled:opacity-40"
            >
              <ChevronRight size={14} />
            </button>
            <button
              onClick={() => setPage(totalPages - 1)}
              disabled={page === totalPages - 1}
              className="rounded px-2 py-1 text-xs text-zinc-500 transition-colors hover:bg-zinc-100 disabled:opacity-40"
            >
              Last
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
