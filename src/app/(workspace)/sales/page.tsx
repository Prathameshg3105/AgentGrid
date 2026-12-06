
"use client";

import {
  ArrowUpRight,
  ArrowDownRight,
  IndianRupee,
  ShoppingCart,
  Package,
  TrendingUp,
  CalendarDays,
  Download,
} from "lucide-react";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { summarizeSales, useImportedSalesData } from "@/lib/sales-data";

const revenueData = [
  { month: "Jan", revenue: 85000, orders: 420 },
  { month: "Feb", revenue: 92000, orders: 460 },
  { month: "Mar", revenue: 78000, orders: 390 },
  { month: "Apr", revenue: 110000, orders: 530 },
  { month: "May", revenue: 98000, orders: 490 },
  { month: "Jun", revenue: 125000, orders: 610 },
  { month: "Jul", revenue: 118000, orders: 580 },
  { month: "Aug", revenue: 145000, orders: 690 },
  { month: "Sep", revenue: 132000, orders: 650 },
  { month: "Oct", revenue: 158000, orders: 740 },
  { month: "Nov", revenue: 148000, orders: 710 },
  { month: "Dec", revenue: 182000, orders: 850 },
];

const categoryData = [
  { name: "Electronics", value: 38, color: "#6366f1" },
  { name: "Clothing", value: 27, color: "#8b5cf6" },
  { name: "Home & Living", value: 20, color: "#06b6d4" },
  { name: "Others", value: 15, color: "#f59e0b" },
];

const products = [
  { name: "Wireless Headphones", category: "Electronics", sales: 1248, revenue: "₹18,72,000", growth: "+18.4%" },
  { name: "Smart Watch Pro", category: "Electronics", sales: 986, revenue: "₹14,79,000", growth: "+12.8%" },
  { name: "Running Shoes", category: "Fashion", sales: 854, revenue: "₹8,54,000", growth: "+9.2%" },
  { name: "Laptop Backpack", category: "Accessories", sales: 742, revenue: "₹5,93,600", growth: "+7.5%" },
  { name: "Bluetooth Speaker", category: "Electronics", sales: 625, revenue: "₹5,00,000", growth: "-2.1%" },
];

const stats = [
  {
    title: "Total Revenue",
    value: "₹12,84,500",
    change: "+12.8%",
    description: "vs last month",
    icon: IndianRupee,
    positive: true,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Total Orders",
    value: "2,456",
    change: "+8.2%",
    description: "vs last month",
    icon: ShoppingCart,
    positive: true,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Units Sold",
    value: "8,549",
    change: "+6.4%",
    description: "vs last month",
    icon: Package,
    positive: true,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Average Order Value",
    value: "₹523",
    change: "-2.4%",
    description: "vs last month",
    icon: TrendingUp,
    positive: false,
    color: "bg-amber-50 text-amber-600",
  },
];

export default function SalesAnalyticsPage() {
  const importedSales = useImportedSalesData();
  const salesRecords = importedSales ?? [];
  const salesSummary = importedSales ? summarizeSales(importedSales) : null;
  const displayRevenueData = salesSummary?.revenueData ?? revenueData;
  const displayStats = salesSummary ? stats.map((stat) => ({
    ...stat,
    value: stat.title === "Total Revenue" ? `₹${Math.round(salesSummary.totalRevenue).toLocaleString("en-IN")}` : stat.title === "Total Orders" ? salesSummary.orders.toLocaleString("en-IN") : stat.title === "Units Sold" ? salesSummary.units.toLocaleString("en-IN") : `₹${Math.round(salesSummary.averageOrderValue).toLocaleString("en-IN")}`,
  })) : stats;
  const displayProducts = salesSummary ? salesSummary.products.map((product) => ({ ...product, revenue: `₹${Math.round(product.revenue).toLocaleString("en-IN")}`, growth: "+Imported" })) : products;
  const displayCategoryData = salesSummary ? (() => {
    const totals = new Map<string, number>();
    salesRecords.filter((record) => record.status.toLowerCase() === "completed").forEach((record) => totals.set(record.category, (totals.get(record.category) ?? 0) + record.revenue));
    const total = [...totals.values()].reduce((sum, value) => sum + value, 0);
    const colors = ["#6366f1", "#8b5cf6", "#06b6d4", "#f59e0b", "#10b981"];
    return [...totals.entries()].map(([name, value], index) => ({ name, value: total ? Math.round((value / total) * 100) : 0, color: colors[index % colors.length] }));
  })() : categoryData;
  return (
    <div className="space-y-6 p-6 lg:p-8">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 text-xs text-slate-400">
            Workspace / Sales Analytics
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Sales Analytics
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track revenue, understand sales performance, and discover trends.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 shadow-sm hover:bg-slate-50">
            <CalendarDays size={16} />
            Last 12 months
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {displayStats.map((stat) => {
          const Icon = stat.icon;
          const ChangeIcon = stat.positive ? ArrowUpRight : ArrowDownRight;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.title}</p>
                <div className={`rounded-lg p-2 ${stat.color}`}>
                  <Icon size={19} />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-slate-900">
                {stat.value}
              </h2>

              <div className="mt-2 flex items-center gap-1 text-xs">
                <ChangeIcon
                  size={15}
                  className={stat.positive ? "text-emerald-600" : "text-red-500"}
                />
                <span className={stat.positive ? "font-semibold text-emerald-600" : "font-semibold text-red-500"}>
                  {stat.change}
                </span>
                <span className="text-slate-400">{stat.description}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue and orders charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-slate-900">Revenue Overview</h2>
              <p className="mt-1 text-xs text-slate-400">
                Monthly revenue performance
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              +18.6% this year
            </span>
          </div>

          <div className="mt-6 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={displayRevenueData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef0f4" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />
                <Tooltip
                  formatter={(value) => [`₹${Number(value).toLocaleString("en-IN")}`, "Revenue"]}
                  contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0" }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">Sales by Category</h2>
          <p className="mt-1 text-xs text-slate-400">
            Revenue contribution by category
          </p>

          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={displayCategoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={88}
                  paddingAngle={4}
                >
                  {displayCategoryData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {displayCategoryData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </div>
                <span className="font-semibold text-slate-800">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly orders chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h2 className="font-semibold text-slate-900">Monthly Orders</h2>
          <p className="mt-1 text-xs text-slate-400">
            Number of completed orders throughout the year
          </p>
        </div>

        <div className="mt-6 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={displayRevenueData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef0f4" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0" }} />
              <Bar dataKey="orders" fill="#6366f1" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top selling products */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="font-semibold text-slate-900">Top Selling Products</h2>
            <p className="mt-1 text-xs text-slate-400">
              Best performing products by sales volume
            </p>
          </div>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
            View all →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Units Sold</th>
                <th className="px-5 py-3 font-medium">Revenue</th>
                <th className="px-5 py-3 font-medium">Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayProducts.map((product) => (
                <tr key={product.name} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {product.name}
                  </td>
                  <td className="px-5 py-4 text-slate-500">
                    {product.category}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {product.sales.toLocaleString("en-IN")}
                  </td>
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {product.revenue}
                  </td>
                  <td className={`px-5 py-4 font-medium ${product.growth.startsWith("+") ? "text-emerald-600" : "text-red-500"}`}>
                    {product.growth}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
