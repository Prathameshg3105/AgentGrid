
"use client";

import {
  ArrowUpRight,
  ArrowDownRight,
  IndianRupee,
  ShoppingCart,
  Boxes,
  AlertTriangle,
  Sparkles,
  CircleCheck,
  Clock3,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { summarizeSales, useImportedSalesData } from "@/lib/sales-data";

const revenueData = [
  { month: "Jan", revenue: 42000 },
  { month: "Feb", revenue: 51000 },
  { month: "Mar", revenue: 47000 },
  { month: "Apr", revenue: 65000 },
  { month: "May", revenue: 59000 },
  { month: "Jun", revenue: 78000 },
  { month: "Jul", revenue: 72000 },
  { month: "Aug", revenue: 92000 },
  { month: "Sep", revenue: 85000 },
  { month: "Oct", revenue: 105000 },
  { month: "Nov", revenue: 98000 },
  { month: "Dec", revenue: 125000 },
];

const salesData = [
  { name: "Mon", sales: 42 },
  { name: "Tue", sales: 65 },
  { name: "Wed", sales: 48 },
  { name: "Thu", sales: 85 },
  { name: "Fri", sales: 58 },
  { name: "Sat", sales: 96 },
  { name: "Sun", sales: 72 },
];

const agents = [
  { name: "Sales Agent", task: "Analyzing sales trends", status: "Active", color: "bg-blue-500" },
  { name: "Inventory Agent", task: "Checking stock levels", status: "Active", color: "bg-violet-500" },
  { name: "Customer Support", task: "Review sentiment analysis", status: "Idle", color: "bg-amber-500" },
  { name: "Business Analyst", task: "Generating insights", status: "Active", color: "bg-emerald-500" },
  { name: "Manager Agent", task: "Coordinating workflows", status: "Active", color: "bg-pink-500" },
];

const recommendations = [
  {
    title: "Inventory shortage detected",
    description: "12 products may run out within the next 7 days. Consider replenishment.",
    tag: "Inventory",
    priority: "High",
    icon: AlertTriangle,
    color: "text-amber-600 bg-amber-50",
  },
  {
    title: "Revenue opportunity identified",
    description: "Electronics sales are trending upward. Consider a targeted promotion.",
    tag: "Sales",
    priority: "Medium",
    icon: Sparkles,
    color: "text-blue-600 bg-blue-50",
  },
  {
    title: "Customer satisfaction improving",
    description: "Positive customer feedback increased by 14% this month.",
    tag: "Customers",
    priority: "Low",
    icon: Sparkles,
    color: "text-emerald-600 bg-emerald-50",
  },
];

function MetricCard({
  title,
  value,
  change,
  positive,
  icon: Icon,
  iconColor,
}: {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: React.ElementType;
  iconColor: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`rounded-lg p-2 ${iconColor}`}>
          <Icon size={19} />
        </div>
      </div>

      <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
        {value}
      </h2>

      <div className="mt-2 flex items-center gap-1 text-xs">
        {positive ? (
          <ArrowUpRight size={15} className="text-emerald-600" />
        ) : (
          <ArrowDownRight size={15} className="text-red-500" />
        )}

        <span className={positive ? "font-semibold text-emerald-600" : "font-semibold text-red-500"}>
          {change}
        </span>

        <span className="text-slate-400">vs last month</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const importedSales = useImportedSalesData();
  const salesSummary = importedSales ? summarizeSales(importedSales) : null;
  const chartRevenue = salesSummary?.revenueData ?? revenueData;
  const chartSales = salesSummary ? salesSummary.revenueData.map((item) => ({ name: item.month, sales: item.orders })) : salesData;
  return (
    <div className="space-y-6 p-5 md:p-8">

      {/* Business Overview */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold">Business overview</h3>
          <p className="mt-1 text-sm text-slate-500">
            Here&apos;s what&apos;s happening with your business today.
          </p>
        </div>

        <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
          Last 12 months
        </button>
      </div>

      {/* KPI Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Total Revenue" value={salesSummary ? `₹${Math.round(salesSummary.totalRevenue).toLocaleString("en-IN")}` : "₹12,84,500"} change="+12.8%" positive icon={IndianRupee} iconColor="bg-indigo-50 text-indigo-600" />
        <MetricCard title="Total Orders" value={salesSummary ? salesSummary.orders.toLocaleString("en-IN") : "2,456"} change="+8.2%" positive icon={ShoppingCart} iconColor="bg-blue-50 text-blue-600" />
        <MetricCard title="Products Sold" value={salesSummary ? salesSummary.units.toLocaleString("en-IN") : "8,549"} change="+6.4%" positive icon={Boxes} iconColor="bg-violet-50 text-violet-600" />
        <MetricCard title="Low Stock Items" value="24" change="+4 items" positive={false} icon={AlertTriangle} iconColor="bg-amber-50 text-amber-600" />
      </section>

      {/* Revenue and Weekly Sales */}
      <section className="grid gap-6 xl:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold">Revenue overview</h3>
              <p className="mt-1 text-xs text-slate-400">
                Monthly revenue performance
              </p>
            </div>
            <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              +18.6% this year
            </span>
          </div>

          <div className="mt-6 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartRevenue}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString("en-IN")}`, "Revenue"]} />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revenueFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-bold">Weekly sales</h3>
          <p className="mt-1 text-xs text-slate-400">
            Orders completed this week
          </p>

          <div className="mt-6 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartSales}>
                <CartesianGrid stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="sales" fill="#6366f1" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <p className="text-xs text-slate-400">Total orders this week</p>
            <p className="mt-1 text-2xl font-bold">466</p>
          </div>
        </div>
      </section>

      {/* Agent Activity and Recommendations */}
      <section className="grid gap-6 xl:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">AI Agent activity</h3>
              <p className="mt-1 text-xs text-slate-400">
                Live overview of your AI workforce
              </p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              4 Online
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {agents.map((agent) => (
              <div key={agent.name} className="flex items-center gap-3">
                <div className={`h-2.5 w-2.5 rounded-full ${agent.color}`} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{agent.name}</p>
                  <p className="mt-0.5 truncate text-xs text-slate-400">
                    {agent.task}
                  </p>
                </div>
                <span className={`text-xs font-medium ${agent.status === "Active" ? "text-emerald-600" : "text-slate-400"}`}>
                  {agent.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">Business recommendations</h3>
              <p className="mt-1 text-xs text-slate-400">
                Insights generated by your AI agents
              </p>
            </div>
            <Sparkles size={19} className="text-indigo-500" />
          </div>

          <div className="mt-5 space-y-4">
            {recommendations.map((item) => (
              <div key={item.title} className="flex gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.color}`}>
                  <item.icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold">{item.title}</p>
                    <span className="text-[10px] font-medium text-slate-400">
                      {item.priority}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                  <span className="mt-2 inline-block rounded bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-500">
                    {item.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h3 className="font-bold">Recent activity</h3>
          <p className="mt-1 text-xs text-slate-400">
            Latest updates across your workspace
          </p>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <CircleCheck className="mt-0.5 text-emerald-500" size={18} />
            <div>
              <p className="text-sm font-medium">Sales report generated</p>
              <p className="mt-1 text-xs text-slate-400">Business Analyst · 5 min ago</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock3 className="mt-0.5 text-blue-500" size={18} />
            <div>
              <p className="text-sm font-medium">Inventory scan completed</p>
              <p className="mt-1 text-xs text-slate-400">Inventory Agent · 18 min ago</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 text-violet-500" size={18} />
            <div>
              <p className="text-sm font-medium">New business insight found</p>
              <p className="mt-1 text-xs text-slate-400">Manager Agent · 32 min ago</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="pb-3 text-center text-xs text-slate-400">
        AgentGrid Ops · AI-powered Business Intelligence Platform
      </footer>
    </div>
  );
}
