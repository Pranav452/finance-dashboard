/**
 * Indian Rupee (₹) formatting utilities used across all dashboard pages.
 * All monetary values in the DB are in INR.
 */

/** Compact ₹ label for KPI cards:  ₹1.25Cr  |  ₹12.5L  |  ₹9.8K */
export function fmtINRCompact(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 10_000_000) return `${sign}₹${(abs / 10_000_000).toFixed(2)}Cr`;
  if (abs >= 100_000)   return `${sign}₹${(abs / 100_000).toFixed(1)}L`;
  if (abs >= 1_000)     return `${sign}₹${(abs / 1_000).toFixed(1)}K`;
  return `${sign}₹${Math.round(abs).toLocaleString("en-IN")}`;
}

/** Full ₹ with Indian comma grouping — for tables */
export function fmtINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

/** Signed ₹ for YoY delta cells:  +₹1,23,456  |  -₹45,000 */
export function fmtINRSigned(value: number): string {
  const formatted = fmtINR(Math.abs(value));
  if (value > 0) return `+${formatted}`;
  if (value < 0) return `-${fmtINR(Math.abs(value))}`;
  return formatted;
}

/** YoY % label + polarity from CY and PY values */
export function calcYoY(cy: number, py: number): { label: string; isPositive: boolean } {
  if (py === 0) return { label: "— %", isPositive: true };
  const pct = ((cy - py) / Math.abs(py)) * 100;
  const isPositive = pct >= 0;
  return {
    label: `${isPositive ? "+" : ""}${pct.toFixed(1)}%`,
    isPositive,
  };
}

/** Simple percent string */
export function fmtPct(value: number): string {
  return `${value >= 0 ? "▲" : "▼"}${Math.abs(value).toFixed(1)}%`;
}
