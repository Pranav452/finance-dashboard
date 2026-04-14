import sql from "mssql";
import { transactionData } from "@/lib/mockTransactionData";
import { getPool } from "@/lib/db";
import type { FilterParams } from "@/lib/fetchDashboardData";

// ─── Real schema from TBL_SHIPMENT_SUMMARY_JOB ───────────────────────────────
export interface ShipmentJob {
  jobNo:       string;
  docDate:     string;
  mmyyName:    string;
  clientName:  string;
  cityCode:    string;
  mode:        string;
  shipType:    string;
  pol:         string;
  pod:         string;
  agentName:   string;
  serviceType: string;
  totPaid:     number;
  totReco:     number;
  totDiff:     number;
  profitPct:   number;
}

interface SpTransaction {
  JOBNO: string; DOCDATE: string; MMYY_NAME: string; CLIENTNAME: string;
  CITYCODE: string; MODE: string; SHIPTYPE: string; POL: string; POD: string;
  AGENTNAME: string; SERVICE_TYPE: string;
  TOT_PAID: number; TOT_RECO: number; TOT_DIFF: number; PROFIT_PCT: number;
}

/** Map mock transaction data to ShipmentJob shape for fallback rendering */
function mockToShipment(): ShipmentJob[] {
  return transactionData.map((t, i) => ({
    jobNo:       `MOCK-${String(i + 1).padStart(4, "0")}`,
    docDate:     t.date,
    mmyyName:    t.date.slice(3, 5) + "/" + t.date.slice(6),
    clientName:  t.retailer,
    cityCode:    t.state.slice(0, 3).toUpperCase(),
    mode:        t.method === "Online" ? "AIR" : "SEA",
    shipType:    "IMPORT",
    pol:         "ORIGIN",
    pod:         t.city.toUpperCase(),
    agentName:   "N/A",
    serviceType: "FREIGHT FORWARDING",
    totPaid:     t.revenue - t.profit,
    totReco:     t.revenue,
    totDiff:     t.profit,
    profitPct:   t.profitPct,
  }));
}

export async function fetchTransactionData(filters: FilterParams = {}): Promise<ShipmentJob[]> {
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
    const rows  = (sets[15] ?? []) as SpTransaction[]; // recordset index 15

    return rows.map((r) => ({
      jobNo:       r.JOBNO       ?? "",
      docDate:     r.DOCDATE     ?? "",
      mmyyName:    r.MMYY_NAME   ?? "",
      clientName:  r.CLIENTNAME  ?? "",
      cityCode:    r.CITYCODE    ?? "",
      mode:        r.MODE        ?? "",
      shipType:    r.SHIPTYPE    ?? "",
      pol:         r.POL         ?? "",
      pod:         r.POD         ?? "",
      agentName:   r.AGENTNAME   ?? "",
      serviceType: r.SERVICE_TYPE ?? "",
      totPaid:     r.TOT_PAID    ?? 0,
      totReco:     r.TOT_RECO    ?? 0,
      totDiff:     r.TOT_DIFF    ?? 0,
      profitPct:   r.PROFIT_PCT  ?? 0,
    }));
  } catch (err) {
    console.error("[fetchTransactionData] DB fetch failed — using mock data:", err);
    return mockToShipment();
  }
}
