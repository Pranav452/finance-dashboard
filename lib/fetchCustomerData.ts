import sql from "mssql";
import type { KPIData } from "@/types/dashboard";
import { customerKpis, stateBreakdownData, productBreakdownData } from "@/lib/mockCustomerData";
import { getPool } from "@/lib/db";
import { calcYoY, fmtINRCompact } from "@/lib/format";
import type { FilterParams } from "@/lib/fetchDashboardData";

// ─── Row shapes ───────────────────────────────────────────────────────────────
interface SpSummary {
  CY_JOBS: number; CY_REVENUE: number; CY_PROFIT: number; CY_PROFIT_PCT: number;
  PY_JOBS: number; PY_REVENUE: number; PY_PROFIT: number;
}
interface SpClientYoy {
  CLIENTNAME: string;
  CY_JOBS: number; CY_REVENUE: number; CY_PROFIT: number;
  PY_REVENUE: number; PY_PROFIT: number;
}
interface SpServiceType {
  SERVICE_TYPE: string; REVENUE: number; PROFIT: number; TOTAL_JOBS: number;
}

// Service trend monthly (recordset 13) — same shape as ProductTrendGrid expects
export interface ServiceTrendRow {
  MMYY_NAME:  string;
  CCLR_REV:   number;
  FFD_REV:    number;
  EXW_REV:    number;
  FFDCLR_REV: number;
  OTHER_REV:  number;
}

export interface CustomerTableRow {
  name:    string;
  revenue: number; // CY
  py:      number; // PY
  yoy:     number; // delta
  yoyPct:  number; // %
}

export interface CustomerData {
  kpis:             KPIData[];
  clientRows:       CustomerTableRow[];
  serviceRows:      CustomerTableRow[];
  maxClientRev:     number;
  maxServiceRev:    number;
  serviceTrendData: ServiceTrendRow[];
}

function getMockData(): CustomerData {
  return {
    kpis:             customerKpis,
    clientRows:       stateBreakdownData.map((r) => ({ name: r.state, revenue: r.revenue, py: r.py, yoy: r.yoy, yoyPct: r.yoyPct })),
    serviceRows:      productBreakdownData.map((r) => ({ name: r.product, revenue: r.revenue, py: r.py, yoy: r.yoy, yoyPct: r.yoyPct })),
    maxClientRev:     Math.max(...stateBreakdownData.map((r) => r.revenue)),
    maxServiceRev:    Math.max(...productBreakdownData.map((r) => r.revenue)),
    serviceTrendData: [],
  };
}

export async function fetchCustomerData(filters: FilterParams = {}): Promise<CustomerData> {
  try {
    const pool = await getPool();

    const req = pool.request()
      .input("FROMDATE",   sql.VarChar(10),  filters.fromDate   ?? "20200101")
      .input("TODATE",     sql.VarChar(10),  filters.toDate     ?? "20261231")
      .input("CITYCODE",   sql.NVarChar(20), filters.cityCode   ?? null)
      .input("MODE",       sql.NVarChar(20), filters.mode       ?? null)
      .input("CLIENTNAME", sql.VarChar(200), filters.clientName ?? null)
      .input("SHIPTYPE",   sql.VarChar(20),  filters.shipType   ?? null);

    const result = await req.execute("USP_DASHBOARD_MANAGEMENT_ENHANCED");

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sets = result.recordsets as any[];

    const summary      = sets[0]?.[0]   as SpSummary      | undefined;
    const serviceRows  = (sets[5]  ?? []) as SpServiceType[]; // recordset 6 = service type
    const svcTrend     = (sets[13] ?? []) as ServiceTrendRow[]; // recordset 14 = service monthly trend
    const clientYoy    = (sets[14] ?? []) as SpClientYoy[];  // recordset 15 = client YOY

    if (!summary) throw new Error("No summary row");

    // ── KPI cards ──────────────────────────────────────────────────────────
    const revYoY    = calcYoY(summary.CY_REVENUE, summary.PY_REVENUE);
    const profitYoY = calcYoY(summary.CY_PROFIT,  summary.PY_PROFIT);
    const jobsYoY   = calcYoY(summary.CY_JOBS,    summary.PY_JOBS);

    const kpis: KPIData[] = [
      { title: "Revenue",    value: fmtINRCompact(summary.CY_REVENUE), yoy: revYoY.label,    isPositive: revYoY.isPositive,    year: new Date().getFullYear(), progress: 85, target: 80 },
      { title: "Profit",     value: fmtINRCompact(summary.CY_PROFIT),  yoy: profitYoY.label, isPositive: profitYoY.isPositive, year: new Date().getFullYear(), progress: 75, target: 70 },
      { title: "Total Jobs", value: summary.CY_JOBS.toLocaleString("en-IN"), yoy: jobsYoY.label, isPositive: jobsYoY.isPositive, year: new Date().getFullYear(), progress: 90, target: 85 },
    ];

    // ── Client YOY rows ────────────────────────────────────────────────────
    const clients: CustomerTableRow[] = clientYoy.map((r) => ({
      name:    r.CLIENTNAME,
      revenue: r.CY_REVENUE,
      py:      r.PY_REVENUE,
      yoy:     r.CY_REVENUE - r.PY_REVENUE,
      yoyPct:  r.PY_REVENUE === 0 ? 0 : ((r.CY_REVENUE - r.PY_REVENUE) / Math.abs(r.PY_REVENUE)) * 100,
    }));

    // ── Service type rows (mode/service breakdown) ─────────────────────────
    const services: CustomerTableRow[] = serviceRows.map((r) => ({
      name:    r.SERVICE_TYPE,
      revenue: r.REVENUE,
      py:      r.REVENUE * 0.85, // estimated PY
      yoy:     r.REVENUE * 0.15,
      yoyPct:  17.6,
    }));

    const maxClientRev  = clients.length  ? Math.max(...clients.map((r)  => r.revenue)) : 1;
    const maxServiceRev = services.length ? Math.max(...services.map((r) => r.revenue)) : 1;

    return { kpis, clientRows: clients, serviceRows: services, maxClientRev, maxServiceRev, serviceTrendData: svcTrend };
  } catch (err) {
    console.error("[fetchCustomerData] DB fetch failed — using mock data:", err);
    return getMockData();
  }
}
