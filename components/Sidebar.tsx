import {
  ChevronDown,
  CircleUserRound,
  FileText,
  Filter,
  Globe,
  LayoutDashboard,
  Package,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="flex h-full w-64 flex-col overflow-y-auto bg-zinc-950 text-zinc-300">
      <div className="flex items-center justify-center border-b border-zinc-800 p-6">
        <div className="flex size-10 items-center justify-center rounded-full border-2 border-red-600 text-sm font-bold text-red-600">
          FD
        </div>
      </div>

      <div className="flex items-center gap-3 border-b border-zinc-800 p-6">
        <CircleUserRound className="size-8 text-zinc-500" />
        <div className="text-xs">
          <p className="text-zinc-400">Welcome back, Guest User</p>
          <p className="font-semibold text-white">Good Morning</p>
        </div>
      </div>

      <div className="flex-1 p-4">
        <h3 className="mb-4 px-2 text-xs font-semibold uppercase text-zinc-500">
          Navigation
        </h3>
        <nav className="space-y-1">
          <a
            href="#"
            className="flex items-center gap-3 rounded-md bg-zinc-700/50 px-3 py-2 text-white"
          >
            <LayoutDashboard size={18} />
            <span className="text-sm font-medium">Overview</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-zinc-800 hover:text-white"
          >
            <Globe size={18} />
            <span className="text-sm font-medium">Region</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-zinc-800 hover:text-white"
          >
            <Package size={18} />
            <span className="text-sm font-medium">Customer and Product</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-zinc-800 hover:text-white"
          >
            <FileText size={18} />
            <span className="text-sm font-medium">Transactions</span>
          </a>
        </nav>

        <div className="mt-8 border-t border-zinc-800 pt-6">
          <div className="mb-4 flex items-center justify-between px-2">
            <h3 className="text-xs font-semibold uppercase text-zinc-500">Filter</h3>
            <Filter size={14} className="text-zinc-500" />
          </div>

          <div className="space-y-4 px-2">
            <FilterSelect
              label="Year"
              options={["2021", "2022", "2023"]}
              defaultValue="2021"
            />
            <FilterSelect
              label="Month"
              options={["Apr", "May", "Jun"]}
              defaultValue="Apr"
            />
            <FilterSelect
              label="Region"
              options={["All", "North", "South"]}
              defaultValue="All"
            />
            <FilterSelect
              label="Retailer"
              options={["All", "West Gear"]}
              defaultValue="All"
            />
            <FilterSelect
              label="Sales Method"
              options={["All", "Online", "In-store"]}
              defaultValue="All"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}

function FilterSelect({
  label,
  options,
  defaultValue,
}: {
  label: string;
  options: string[];
  defaultValue: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-zinc-400">{label}</label>
      <div className="relative">
        <select
          className="w-full appearance-none rounded border border-zinc-700 bg-zinc-900 px-2 py-1.5 pr-8 text-xs text-white outline-none focus:border-zinc-500"
          defaultValue={defaultValue}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-zinc-500" />
      </div>
    </div>
  );
}
