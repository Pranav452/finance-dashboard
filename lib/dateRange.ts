/**
 * Converts sidebar URL search-params (year / month) to YYYYMMDD date strings
 * for the stored procedure @FROMDATE / @TODATE parameters.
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

export function buildDateRange(
  year?: string | string[],
  month?: string | string[],
): DateRange {
  const y = Array.isArray(year)  ? year[0]  : year;
  const m = Array.isArray(month) ? month[0] : month;

  // No year selected → full dataset
  if (!y) {
    return { fromDate: "20200101", toDate: todayStr() };
  }

  const yearNum = parseInt(y, 10);

  if (m && m !== "all") {
    const monthNum = parseInt(m, 10);
    const mm = pad2(monthNum);
    const dd = pad2(lastDayOf(yearNum, monthNum));
    return { fromDate: `${yearNum}${mm}01`, toDate: `${yearNum}${mm}${dd}` };
  }

  return { fromDate: `${yearNum}0101`, toDate: `${yearNum}1231` };
}

/** Human-readable description of the active filter for the header chip */
export function filterSummaryLabel(params: {
  year?:   string | string[];
  month?:  string | string[];
  branch?: string | string[];
  mode?:   string | string[];
  client?: string | string[];
}): string {
  const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);
  const parts: string[] = [];

  const y = first(params.year);
  const m = first(params.month);
  if (y) parts.push(m && m !== "all" ? `${MONTH_NAMES[parseInt(m, 10) - 1]} ${y}` : `FY ${y}`);
  if (first(params.branch)) parts.push(`Branch: ${first(params.branch)}`);
  if (first(params.mode))   parts.push(`Mode: ${first(params.mode)}`);
  if (first(params.client)) parts.push(String(first(params.client)));
  return parts.length ? parts.join(" | ") : "All data";
}

export const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export const MONTH_SHORT = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec",
];
