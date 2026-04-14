"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  CircleUserRound,
  FileText,
  Filter,
  Globe,
  LayoutDashboard,
  Package,
  RotateCcw,
} from "lucide-react";
import type { FilterOptions } from "@/lib/fetchFilterOptions";
import { MONTH_SHORT } from "@/lib/dateRange";

interface SidebarProps {
  filterOptions?: FilterOptions;
}

export default function Sidebar({ filterOptions }: SidebarProps) {
  const pathname     = usePathname();
  const router       = useRouter();
  const searchParams = useSearchParams();

  const isOverview        = pathname === "/overview" || pathname === "/";
  const isCustomerProduct = pathname === "/customer-product";
  const isTransactions    = pathname === "/transactions";

  // ── helpers ────────────────────────────────────────────────────────────────
  const get = (key: string) => searchParams.get(key) ?? "";

  const set = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value) params.delete(key);
    else params.set(key, value);
    router.push(`${pathname}?${params.toString()}`);
  };

  const resetAll  = () => router.push(pathname);
  const hasFilters = [...searchParams.entries()].length > 0;

  // ── dynamic options ────────────────────────────────────────────────────────
  const years     = filterOptions?.years     ?? ["2026","2025","2024","2023","2022","2021","2020"];
  const branches  = filterOptions?.branches  ?? [];
  const modes     = filterOptions?.modes     ?? ["AIR","SEA"];
  const clients   = filterOptions?.clients   ?? [];
  const shipTypes = filterOptions?.shipTypes ?? [];

  const monthOptions = MONTH_SHORT.map((label, i) => ({
    value: String(i + 1).padStart(2, "0"),
    label,
  }));

  return (
    <aside className="flex h-full w-64 flex-col overflow-y-auto bg-zinc-950 text-zinc-300">
      {/* Logo */}
      <div className="flex items-center justify-center border-b border-zinc-800 p-6">
        <div className="flex size-10 items-center justify-center rounded-full border-2 border-red-600 text-sm font-bold text-red-600">
          FD
        </div>
      </div>

      {/* User */}
      <div className="flex items-center gap-3 border-b border-zinc-800 p-6">
        <CircleUserRound className="size-8 text-zinc-500" />
        <div className="text-xs">
          <p className="text-zinc-400">Welcome back</p>
          <p className="font-semibold text-white">Manilal Group</p>
        </div>
      </div>

      <div className="flex-1 p-4">
        {/* Navigation */}
        <h3 className="mb-4 px-2 text-xs font-semibold uppercase text-zinc-500">Navigation</h3>
        <nav className="space-y-1">
          <Link
            href="/overview"
            className={`flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-zinc-800 hover:text-white ${isOverview ? "bg-zinc-700/50 text-white" : ""}`}
          >
            <LayoutDashboard size={18} />
            <span className="text-sm font-medium">Overview</span>
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-zinc-800 hover:text-white"
          >
            <Globe size={18} />
            <span className="text-sm font-medium">Region</span>
          </Link>
          <Link
            href="/customer-product"
            className={`flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-zinc-800 hover:text-white ${isCustomerProduct ? "bg-zinc-700/50 text-white" : ""}`}
          >
            <Package size={18} />
            <span className="text-sm font-medium">Customer &amp; Product</span>
          </Link>
          <Link
            href="/transactions"
            className={`flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-zinc-800 hover:text-white ${isTransactions ? "bg-zinc-700/50 text-white" : ""}`}
          >
            <FileText size={18} />
            <span className="text-sm font-medium">Transactions</span>
          </Link>
        </nav>

        {/* Filters */}
        <div className="mt-8 border-t border-zinc-800 pt-6">
          <div className="mb-4 flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-semibold uppercase text-zinc-500">Filters</h3>
              <Filter size={12} className="text-zinc-500" />
            </div>
            {hasFilters && (
              <button
                onClick={resetAll}
                title="Clear all filters"
                className="flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300"
              >
                <RotateCcw size={10} />
                Reset
              </button>
            )}
          </div>

          <div className="space-y-4 px-2">
            <FilterSelect
              label="Year"
              value={get("year")}
              onChange={(v) => set("year", v)}
              options={years.map((y) => ({ value: y, label: y }))}
              placeholder="All Years"
            />
            <FilterSelect
              label="Month"
              value={get("month")}
              onChange={(v) => set("month", v)}
              options={monthOptions}
              placeholder="All Months"
            />
            {branches.length > 0 && (
              <FilterSelect
                label="Branch"
                value={get("branch")}
                onChange={(v) => set("branch", v)}
                options={branches.map((b) => ({ value: b, label: b }))}
                placeholder="All Branches"
              />
            )}
            {modes.length > 0 && (
              <FilterSelect
                label="Mode"
                value={get("mode")}
                onChange={(v) => set("mode", v)}
                options={modes.map((m) => ({ value: m, label: m }))}
                placeholder="All Modes"
              />
            )}
            {shipTypes.length > 0 && (
              <FilterSelect
                label="Ship Type"
                value={get("shiptype")}
                onChange={(v) => set("shiptype", v)}
                options={shipTypes.map((s) => ({ value: s, label: s }))}
                placeholder="All Types"
              />
            )}
            {clients.length > 0 && (
              <FilterSelect
                label="Client"
                value={get("client")}
                onChange={(v) => set("client", v)}
                options={clients.map((c) => ({ value: c, label: c }))}
                placeholder="All Clients"
              />
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── Reusable controlled select ───────────────────────────────────────────────
function FilterSelect({
  label,
  value,
  onChange,
  options,
  placeholder = "All",
}: {
  label:       string;
  value:       string;
  onChange:    (value: string) => void;
  options:     { value: string; label: string }[];
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-zinc-400">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded border border-zinc-700 bg-zinc-900 px-2 py-1.5 pr-8 text-xs text-white outline-none focus:border-zinc-500"
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-zinc-500" />
      </div>
    </div>
  );
}
