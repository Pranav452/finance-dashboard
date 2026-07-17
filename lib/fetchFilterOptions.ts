import { getPool } from "@/lib/db";
import { buildFYOptions } from "@/lib/dateRange";

export interface FilterOptions {
  years:     string[];
  fyOptions: { value: string; label: string }[];
  branches:  string[];
  modes:     string[];
  clients:   string[];
  shipTypes: string[];
}

const FALLBACK_YEARS = ["2026", "2025", "2024", "2023", "2022", "2021", "2020"];

const FALLBACK: FilterOptions = {
  years:     FALLBACK_YEARS,
  fyOptions: buildFYOptions(FALLBACK_YEARS),
  branches:  [],
  modes:     ["AIR", "SEA"],
  clients:   [],
  shipTypes: [],
};

export async function fetchFilterOptions(): Promise<FilterOptions> {
  try {
    const pool = await getPool();
    const result = await pool.request().execute("USP_DASHBOARD_FILTER_OPTIONS");

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sets = result.recordsets as any[][];

    const pluck = (set: Record<string, unknown>[], key: string): string[] =>
      (set ?? []).map((r) => String(r[key])).filter(Boolean);

    const years = pluck(sets[0], "YEAR_VAL");

    return {
      years,
      fyOptions: buildFYOptions(years.length ? years : FALLBACK_YEARS),
      branches:  pluck(sets[1], "CITYCODE"),
      modes:     pluck(sets[2], "MODE"),
      clients:   pluck(sets[3], "CLIENTNAME"),
      shipTypes: pluck(sets[4], "SHIPTYPE"),
    };
  } catch (err) {
    console.error("[fetchFilterOptions] failed — using fallback options:", err);
    return FALLBACK;
  }
}
