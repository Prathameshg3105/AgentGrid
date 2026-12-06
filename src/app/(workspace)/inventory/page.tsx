
"use client";

import { useMemo, useState } from "react";
import {
  Package,
  Boxes,
  AlertTriangle,
  XCircle,
  Search,
  Plus,
  Download,
  Filter,
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const inventory = [
  { id: "PRD-001", name: "Wireless Headphones", category: "Electronics", stock: 145, price: 1500, status: "In Stock" },
  { id: "PRD-002", name: "Smart Watch Pro", category: "Electronics", stock: 12, price: 2500, status: "Low Stock" },
  { id: "PRD-003", name: "Running Shoes", category: "Fashion", stock: 86, price: 1800, status: "In Stock" },
  { id: "PRD-004", name: "Bluetooth Speaker", category: "Electronics", stock: 0, price: 2200, status: "Out of Stock" },
  { id: "PRD-005", name: "Laptop Backpack", category: "Accessories", stock: 8, price: 800, status: "Low Stock" },
  { id: "PRD-006", name: "Cotton T-Shirt", category: "Fashion", stock: 210, price: 500, status: "In Stock" },
  { id: "PRD-007", name: "USB-C Charger", category: "Electronics", stock: 5, price: 650, status: "Low Stock" },
  { id: "PRD-008", name: "Office Chair", category: "Home & Living", stock: 0, price: 6500, status: "Out of Stock" },
];

const stockData = [
  { name: "Electronics", stock: 162 },
  { name: "Fashion", stock: 296 },
  { name: "Accessories", stock: 8 },
  { name: "Home & Living", stock: 0 },
];

const stats = [
  { title: "Total Products", value: "1,248", note: "Across all categories", icon: Package, color: "bg-indigo-50 text-indigo-600" },
  { title: "Stock Value", value: "₹28.5L", note: "Total inventory value", icon: Boxes, color: "bg-blue-50 text-blue-600" },
  { title: "Low Stock Items", value: "24", note: "Need replenishment", icon: AlertTriangle, color: "bg-amber-50 text-amber-600" },
  { title: "Out of Stock", value: "8", note: "Products unavailable", icon: XCircle, color: "bg-red-50 text-red-600" },
];

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      const matchesFilter = filter === "All" || item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <div className="space-y-6 p-6 lg:p-8">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs text-slate-400">
            Workspace / Inventory
          </p>
          <h1 className="text-2xl font-bold text-slate-900">
            Inventory Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor stock levels, manage products, and prevent inventory shortages.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 shadow-sm hover:bg-slate-50">
            <Download size={16} />
            Export
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700">
            <Plus size={17} />
            Add Product
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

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
              <p className="mt-2 text-xs text-slate-400">{stat.note}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* Stock distribution */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">Stock Distribution</h2>
          <p className="mt-1 text-xs text-slate-400">
            Current inventory status
          </p>

          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: "In Stock", value: 1216, color: "#10b981" },
                    { name: "Low Stock", value: 24, color: "#f59e0b" },
                    { name: "Out of Stock", value: 8, color: "#ef4444" },
                  ]}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={88}
                  paddingAngle={4}
                >
                  {[
                    { color: "#10b981" },
                    { color: "#f59e0b" },
                    { color: "#ef4444" },
                  ].map((item, index) => (
                    <Cell key={index} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {[
              { label: "In Stock", value: "1,216", color: "bg-emerald-500" },
              { label: "Low Stock", value: "24", color: "bg-amber-500" },
              { label: "Out of Stock", value: "8", color: "bg-red-500" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                  {item.label}
                </div>
                <span className="font-semibold text-slate-800">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category stock */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <h2 className="font-semibold text-slate-900">Inventory by Category</h2>
          <p className="mt-1 text-xs text-slate-400">
            Product quantity across categories
          </p>

          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stockData} barSize={42}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef0f4" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="stock" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Low stock alerts */}
      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-5">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-amber-100 p-2 text-amber-700">
            <AlertTriangle size={19} />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-slate-900">
              Inventory Alerts
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              24 products are running low on stock and 8 products are currently unavailable.
              Review these items to avoid missed sales.
            </p>
            <button
              onClick={() => {
                setFilter("Low Stock");
                setSearch("");
              }}
              className="mt-3 text-sm font-semibold text-amber-800 hover:underline"
            >
              Review low stock items →
            </button>
          </div>
        </div>
      </div>

      {/* Inventory table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <h2 className="font-semibold text-slate-900">All Products</h2>
            <p className="mt-1 text-xs text-slate-400">
              Manage and monitor your inventory
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-52 rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-400"
              />
            </div>

            <div className="relative">
              <Filter size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-600 outline-none focus:border-indigo-400"
              >
                <option>All</option>
                <option>In Stock</option>
                <option>Low Stock</option>
                <option>Out of Stock</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">SKU</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Quantity</th>
                <th className="px-5 py-3 font-medium">Unit Price</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredInventory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {item.name}
                  </td>
                  <td className="px-5 py-4 text-slate-500">{item.id}</td>
                  <td className="px-5 py-4 text-slate-500">{item.category}</td>
                  <td className="px-5 py-4 font-medium text-slate-700">
                    {item.stock}
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    ₹{item.price.toLocaleString("en-IN")}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        item.status === "In Stock"
                          ? "bg-emerald-50 text-emerald-700"
                          : item.status === "Low Stock"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredInventory.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-400">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400">
          <span>Showing {filteredInventory.length} of {inventory.length} demo products</span>
          <span>Inventory data is for demonstration purposes</span>
        </div>
      </div>

    </div>
  );
}
