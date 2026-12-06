
"use client";

import { Search, Bell, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/data": "Data Center",
  "/ai-assistant": "AI Assistant",
  "/agents": "Agent Activity",
  "/sales": "Sales Analytics",
  "/inventory": "Inventory",
  "/customers": "Customer Insights",
  "/recommendations": "Recommendations",
};

export default function Header() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || "Dashboard";

  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur-md md:px-8">
      <div>
        <p className="text-xs text-slate-400">Workspace / Overview</p>
        <h2 className="mt-1 text-xl font-bold tracking-tight">{title}</h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 md:flex">
          <Search size={16} className="text-slate-400" />
          <input
            placeholder="Search anything..."
            className="w-36 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        <button className="relative rounded-lg border border-slate-200 p-2.5 text-slate-500">
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        <button className="flex items-center gap-2 rounded-lg border border-slate-200 p-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-100 text-xs font-bold text-indigo-700">
            AD
          </div>
          <ChevronDown size={15} className="text-slate-400" />
        </button>
      </div>
    </header>
  );
}
