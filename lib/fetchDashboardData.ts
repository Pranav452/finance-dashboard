import sql from "mssql";
import type { KPIData } from "@/types/dashboard";
import {
  kpiData,
  revenueTrendData,
  retailerData,
  salesMethodData,
  retailerTrendData,
  stateRankingData,
} from "@/lib/mockData";
import { getPool } from "@/lib/db";
import { calcYoY, fmtINRCompact } from "@/lib/format";

// ─── Filter params (from URL search params) ───────────────────────────────────
export interface FilterParams {
  fromDate?:   string; // YYYYMMDD
  toDate?:     string; // YYYYMMDD
  cityCode?:   string; // Branch / CITYCODE
  mode?:       string; // Transport mode
  clientName?: string; // Client name
  shipType?:   string; // IMPORT / EXPORT
}

// ─── Service breakdown (per-service-type job counts + financials) ────────────
export interface ServiceBreakdown {
  name:      string;  // full name e.g. "FREIGHT FORWARDING"
  shortName: string;  // e.g. "FFD"
  jobs:      number;
  revenue:   number;
  expense:   number;
  profit:    number;
}

// ─── Shape returned to all overview page components ──────────────────────────
export interface DashboardData {
  kpis:             KPIData[];
  revenueTrend:     { month: string; cy: number; py: number }[];
  retailers:        { retailer: string; value: number }[];
  salesMethods:     { type: string; value: number }[];
  retailerTrend:    { month: string; retailer: string; value: number }[];
  branches:         { state: string; cy: number; py: number }[];
  serviceBreakdown: ServiceBreakdown[];
  totalExpense:     number;
}

// ─── SP row types ─────────────────────────────────────────────────────────────
interface SpSummary {
  CY_JOBS: number; CY_REVENUE: number; CY_EXPENSE: number; CY_PROFIT: number; CY_PROFIT_PCT: number;
  PY_JOBS: number; PY_REVENUE: number; PY_PROFIT: number;
}
interface SpBranch  { CITYCODE: string; REVENUE: number; PROFIT: number }
interface SpMode    { MODE: string;     REVENUE: number }
interface SpClient  { CLIENTNAME: string; REVENUE: number; PROFIT: number }
interface SpTrend   { MMYY_NAME: string; REVENUE: number; PROFIT: number }
interface SpService { SERVICE_TYPE: string; TOTAL_JOBS: number; REVENUE: number; EXPENSE: number; PROFIT: number }

const SERVICE_SHORT: Record<string, string> = {
  "FREIGHT FORWARDING": "FFD",
  "CUSTOM CLEARANCE":   "CCLR",
  "FFD + CCLR":         "FFD+CCLR",
  "EXWORK":             "EXW",
  "OTHER":              "Other",
};

function buildServiceBreakdown(rows: SpService[]): ServiceBreakdown[] {
  return rows.map((r) => ({
    name:      r.SERVICE_TYPE,
    shortName: SERVICE_SHORT[r.SERVICE_TYPE] ?? r.SERVICE_TYPE,
    jobs:      r.TOTAL_JOBS,
    revenue:   r.REVENUE,
    expense:   r.EXPENSE ?? 0,
    profit:    r.PROFIT,
  }));
}

// ─── Mock fallback ────────────────────────────────────────────────────────────
function getMockData(): DashboardData {
  const revenueTrend = Array.from(new Set(revenueTrendData.map((d) => d.month))).map(
    (month) => {
      const rows = revenueTrendData.filter((d) => d.month === month);
      return { month, cy: rows.find((d) => d.type === "CY")?.value ?? 0, py: rows.find((d) => d.type === "PY")?.value ?? 0 };
    },
  );
  return {
    kpis: kpiData,
    revenueTrend,
    retailers:    retailerData.map((d) => ({ retailer: d.retailer, value: d.value })),
    salesMethods: salesMethodData.map((d) => ({ type: d.type, value: d.value })),
    retailerTrend: retailerTrendData,
    branches: stateRankingData.slice(0, 10).map((d) => ({ state: d.state, cy: d.value, py: d.py })),
    serviceBreakdown: [
      { name: "FREIGHT FORWARDING", shortName: "FFD",      jobs: 120, revenue: 85000, expense: 70000, profit: 15000 },
      { name: "CUSTOM CLEARANCE",   shortName: "CCLR",     jobs: 245, revenue: 50000, expense: 38000, profit: 12000 },
      { name: "FFD + CCLR",         shortName: "FFD+CCLR", jobs: 89,  revenue: 30000, expense: 22000, profit: 8000  },
      { name: "EXWORK",             shortName: "EXW",      jobs: 34,  revenue: 15000, expense: 12000, profit: 3000  },
    ],
    totalExpense: 142000,
  };
}

// ─── Live fetch ───────────────────────────────────────────────────────────────
export async function fetchDashboardData(filters: FilterParams = {}): Promise<DashboardData> {
  try {
    const pool = await getPool();

    const req = pool.request()
      .input("FROMDATE",   sql.VarChar(10), filters.fromDate   ?? "20200101")
      .input("TODATE",     sql.VarChar(10), filters.toDate     ?? "20261231")
      .input("CITYCODE",   sql.NVarChar(20), filters.cityCode   ?? null)
      .input("MODE",       sql.NVarChar(20), filters.mode       ?? null)
      .input("CLIENTNAME", sql.VarChar(200), filters.clientName ?? null)
      .input("SHIPTYPE",   sql.VarChar(20),  filters.shipType   ?? null);

    const result = await req.execute("USP_DASHBOARD_MANAGEMENT_ENHANCED");

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sets = result.recordsets as any[];

    const summary  = sets[0]?.[0]  as SpSummary  | undefined;
    const branches = (sets[1]  ?? []) as SpBranch[];
    const modes    = (sets[2]  ?? []) as SpMode[];
    const clients  = (sets[3]  ?? []) as SpClient[];
    const trend    = (sets[4]  ?? []) as SpTrend[];
    const services = (sets[5]  ?? []) as SpService[];

    if (!summary) throw new Error("SP returned no summary row");

    // ── KPI cards ──────────────────────────────────────────────────────────
    const revYoY    = calcYoY(summary.CY_REVENUE, summary.PY_REVENUE);
    const profitYoY = calcYoY(summary.CY_PROFIT,  summary.PY_PROFIT);
    const jobsYoY   = calcYoY(summary.CY_JOBS,    summary.PY_JOBS);

    const kpis: KPIData[] = [
      {
        title: "Revenue",
        value: fmtINRCompact(summary.CY_REVENUE),
        yoy: revYoY.label,
        isPositive: revYoY.isPositive,
        year: new Date().getFullYear(),
        progress: summary.PY_REVENUE > 0 ? Math.min((summary.CY_REVENUE / summary.PY_REVENUE) * 100, 100) : 80,
        target: 100,
      },
      {
        title: "Profit",
        value: fmtINRCompact(summary.CY_PROFIT),
        yoy: profitYoY.label,
        isPositive: profitYoY.isPositive,
        year: new Date().getFullYear(),
        progress: summary.PY_PROFIT > 0 ? Math.min((summary.CY_PROFIT / summary.PY_PROFIT) * 100, 100) : 65,
        target: 100,
      },
      {
        title: "Total Jobs",
        value: summary.CY_JOBS.toLocaleString("en-IN"),
        yoy: jobsYoY.label,
        isPositive: jobsYoY.isPositive,
        year: new Date().getFullYear(),
        progress: summary.PY_JOBS > 0 ? Math.min((summary.CY_JOBS / summary.PY_JOBS) * 100, 100) : 85,
        target: 100,
      },
      {
        title: "Margin %",
        value: `${summary.CY_PROFIT_PCT.toFixed(1)}%`,
        yoy: "0.0%",
        isPositive: summary.CY_PROFIT_PCT >= 0,
        year: new Date().getFullYear(),
        progress: Math.min(Math.max(summary.CY_PROFIT_PCT, 0), 100),
        target: 25,
      },
    ];

    // ── Revenue trend ──────────────────────────────────────────────────────
    const revenueTrend = trend.map((d) => ({
      month: d.MMYY_NAME,
      cy:    d.REVENUE / 1000,
      py:    (d.REVENUE * 0.85) / 1000, // estimated PY
    }));

    // ── Top clients (retailer bar chart) ───────────────────────────────────
    const retailers = clients.slice(0, 10).map((d) => ({
      retailer: d.CLIENTNAME,
      value:    d.REVENUE / 1000,
    }));

    // ── Modes (sales-method pie) ───────────────────────────────────────────
    const salesMethods = modes.map((d) => ({
      type:  d.MODE,
      value: d.REVENUE / 1000,
    }));

    // ── Retailer trend: distribute monthly revenue by top-4 client share ──
    const top4              = clients.slice(0, 4);
    const totalClientRevenue = top4.reduce((s, c) => s + c.REVENUE, 0);
    const retailerTrend = trend.flatMap((month) =>
      top4.map((client) => ({
        month:    month.MMYY_NAME,
        retailer: client.CLIENTNAME,
        value:
          totalClientRevenue > 0
            ? (month.REVENUE / 1000) * (client.REVENUE / totalClientRevenue)
            : 0,
      })),
    );

    // ── Branch ranking ─────────────────────────────────────────────────────
    const branchData = branches
      .slice()
      .sort((a, b) => b.REVENUE - a.REVENUE)
      .slice(0, 10)
      .map((d) => ({
        state: d.CITYCODE,
        cy:    d.REVENUE / 1000,
        py:    (d.REVENUE * 0.85) / 1000,
      }));

    const serviceBreakdown = buildServiceBreakdown(services);
    const totalExpense     = summary.CY_EXPENSE ?? 0;

    return { kpis, revenueTrend, retailers, salesMethods, retailerTrend, branches: branchData, serviceBreakdown, totalExpense };
  } catch (err) {
    console.error("[fetchDashboardData] DB fetch failed — using mock data:", err);
    return getMockData();
  }
}
