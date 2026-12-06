
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Database,
  Bot,
  Activity,
  ChartNoAxesCombined,
  Package,
  Users,
  Lightbulb,
  Zap,
  Sparkles,
  MoreHorizontal,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Data Center", href: "/data", icon: Database },
  { name: "AI Assistant", href: "/ai-assistant", icon: Bot },
  { name: "Agent Activity", href: "/agents", icon: Activity },
  { name: "Sales Analytics", href: "/sales", icon: ChartNoAxesCombined },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "Customer Insights", href: "/customers", icon: Users },
  { name: "Recommendations", href: "/recommendations", icon: Lightbulb },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <Zap size={22} />
        </div>
        <div>
          <h1 className="text-lg font-bold">AgentGrid</h1>
          <p className="text-xs text-slate-400">Business Intelligence</p>
        </div>
      </div>

      <div className="px-4 py-6">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <item.icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-4">
        <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-indigo-900">
            <Sparkles size={16} />
            AI Insights
          </div>
          <p className="mt-2 text-xs leading-5 text-indigo-700">
            Your agents have discovered 8 new business opportunities.
          </p>
          <Link href="/recommendations" className="mt-3 block text-xs font-semibold text-indigo-700">
            Explore insights →
          </Link>
        </div>

        <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-sm font-bold">
            AD
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">Admin User</p>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>
          <MoreHorizontal size={18} className="text-slate-400" />
        </div>
      </div>
    </aside>
  );
}
