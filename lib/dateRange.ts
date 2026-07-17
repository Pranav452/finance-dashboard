/**
 * Converts sidebar URL search-params (fy / month) to YYYYMMDD date strings
 * for the stored procedure @FROMDATE / @TODATE parameters.
 *
 * Indian Financial Year rules:
 *   fy=2026  →  FY 2025-26  →  20250401 … 20260331
 *   fy=2026 + month=06  →  Jun FY 2025-26  →  20250601 … 20250630
 *   fy=2026 + month=01  →  Jan FY 2025-26  →  20260101 … 20260131
 *   months Apr–Dec belong to fyEnd-1 (start year); Jan–Mar to fyEnd (end year)
 */

export interface DateRange {
  fromDate: string; // YYYYMMDD
  toDate:   string; // YYYYMMDD
}

const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function lastDayOf(year: number, month: number): number {
  if (month === 2 && year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) return 29;
  return MONTH_DAYS[month - 1];
}

function pad2(n: number): string {
  return n.toString().padStart(2, "0");
}

function todayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}`;
}

/** Returns the current FY end year (e.g. 2027 if today is May 2026) */
export function getCurrentFYEnd(): number {
  const now = new Date();
  return now.getMonth() + 1 >= 4 ? now.getFullYear() + 1 : now.getFullYear();
}

export function buildDateRange(
  year?:  string | string[],
  month?: string | string[],
  fy?:    string | string[],
): DateRange {
  const yStr  = Array.isArray(year)  ? year[0]  : year;
  const mStr  = Array.isArray(month) ? month[0] : month;
  const fyStr = Array.isArray(fy)    ? fy[0]    : fy;

  // ── Financial Year path ─────────────────────────────────────────────────────
  if (fyStr) {
    const fyEnd   = parseInt(fyStr, 10);   // e.g. 2026
    const fyStart = fyEnd - 1;             // e.g. 2025

    if (mStr && mStr !== "all") {
      const mNum = parseInt(mStr, 10);
      // Apr–Dec (4–12) belong to the first calendar year of the FY
      // Jan–Mar (1–3) belong to the second calendar year of the FY
      const calYear = mNum >= 4 ? fyStart : fyEnd;
      const mm = pad2(mNum);
      const dd = pad2(lastDayOf(calYear, mNum));
      return { fromDate: `${calYear}${mm}01`, toDate: `${calYear}${mm}${dd}` };
    }

    return { fromDate: `${fyStart}0401`, toDate: `${fyEnd}0331` };
  }

  // ── Legacy calendar-year path (kept for backward-compat) ───────────────────
  if (!yStr) {
    // Default: current financial year
    const fyEnd   = getCurrentFYEnd();
    const fyStart = fyEnd - 1;
    return { fromDate: `${fyStart}0401`, toDate: `${fyEnd}0331` };
  }

  const yearNum = parseInt(yStr, 10);

  if (mStr && mStr !== "all") {
    const monthNum = parseInt(mStr, 10);
    const mm = pad2(monthNum);
    const dd = pad2(lastDayOf(yearNum, monthNum));
    return { fromDate: `${yearNum}${mm}01`, toDate: `${yearNum}${mm}${dd}` };
  }

  return { fromDate: `${yearNum}0101`, toDate: `${yearNum}1231` };
}

/**
 * Generates Financial Year picker options from a list of calendar-year strings.
 *
 * Input:  ["2026","2025","2024","2023","2022","2021","2020"]
 * Output: [{value:"2026", label:"FY 2025-26"}, {value:"2025", label:"FY 2024-25"}, ...]
 *
 * Only includes years up to (and including) the current FY.
 * The current FY end year = current calendar year if we are in/after April, else current year.
 */
export function buildFYOptions(
  calendarYears: string[],
): { value: string; label: string }[] {
  const now      = new Date();
  const curMonth = now.getMonth() + 1; // 1-indexed
  const curYear  = now.getFullYear();
  // If we are in Jan–Mar we are still in the FY that started last April
  const currentFYEnd = curMonth >= 4 ? curYear + 1 : curYear;

  return calendarYears
    .map((y) => {
      const endYear   = parseInt(y, 10);
      const startYear = endYear - 1;
      return {
        value: String(endYear),
        label: `FY ${startYear}-${String(endYear).slice(2)}`,
      };
    })
    .filter((opt) => parseInt(opt.value, 10) <= currentFYEnd);
}

/** Human-readable description of the active filter for the header chip */
export function filterSummaryLabel(params: {
  year?:   string | string[];
  month?:  string | string[];
  branch?: string | string[];
  mode?:   string | string[];
  client?: string | string[];
  fy?:     string | string[];
}): string {
  const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);
  const parts: string[] = [];

  const fyStr = first(params.fy);
  const yStr  = first(params.year);
  const mStr  = first(params.month);

  if (fyStr) {
    const fyEnd   = parseInt(fyStr, 10);
    const fyStart = fyEnd - 1;
    const fyLabel = `FY ${fyStart}-${String(fyEnd).slice(2)}`;

    if (mStr && mStr !== "all") {
      const mNum = parseInt(mStr, 10);
      parts.push(`${MONTH_SHORT[mNum - 1]} ${fyLabel}`);
    } else {
      parts.push(fyLabel);
    }
  } else if (yStr) {
    parts.push(mStr && mStr !== "all" ? `${MONTH_NAMES[parseInt(mStr, 10) - 1]} ${yStr}` : yStr);
  }

  if (first(params.branch)) parts.push(`Branch: ${first(params.branch)}`);
  if (first(params.mode))   parts.push(`Mode: ${first(params.mode)}`);
  if (first(params.client)) parts.push(String(first(params.client)));
  if (parts.length) return parts.join(" | ");
  const fyEnd   = getCurrentFYEnd();
  const fyStart = fyEnd - 1;
  return `FY ${fyStart}-${String(fyEnd).slice(2)}`;
}

export const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export const MONTH_SHORT = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec",
];
