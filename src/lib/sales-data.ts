"use client";

import { useEffect, useState } from "react";

export type SalesRecord = {
  orderId: string;
  orderDate: string;
  productName: string;
  category: string;
  quantity: number;
  revenue: number;
  status: string;
};

type SalesDataset = { uploadId: number; records: SalesRecord[] };

export const SALES_DATA_EVENT = "agentgrid-sales-data-updated";
const SALES_DATA_KEY = "agentgrid-sales-data";
const requiredHeaders = ["order_id", "order_date", "product_name", "category", "quantity", "revenue_inr", "order_status"];

export function toSalesRecords(rows: string[][]): { records?: SalesRecord[]; error?: string } {
  const headers = rows[0]?.map((value) => value.trim().toLowerCase());
  if (!headers) return { error: "The sales CSV is missing a header row." };
  const missing = requiredHeaders.filter((header) => !headers.includes(header));
  if (missing.length) return { error: `Sales CSV is missing: ${missing.join(", ")}.` };
  const index = (header: string) => headers.indexOf(header);
  const records: SalesRecord[] = [];
  for (const row of rows.slice(1)) {
    const quantity = Number(row[index("quantity")]);
    const revenue = Number(row[index("revenue_inr")]);
    const orderDate = row[index("order_date")]?.trim();
    if (!row[index("order_id")]?.trim() || !orderDate || !Number.isFinite(quantity) || quantity <= 0 || !Number.isFinite(revenue) || revenue < 0 || Number.isNaN(Date.parse(orderDate))) {
      return { error: "The sales CSV contains an invalid order, date, quantity, or revenue value." };
    }
    records.push({ orderId: row[index("order_id")].trim(), orderDate, productName: row[index("product_name")].trim(), category: row[index("category")].trim(), quantity, revenue, status: row[index("order_status")].trim() });
  }
  return records.length ? { records } : { error: "The sales CSV has no valid data rows." };
}

export function saveSalesDataset(uploadId: number, records: SalesRecord[]) {
  window.localStorage.setItem(SALES_DATA_KEY, JSON.stringify({ uploadId, records }));
  window.dispatchEvent(new Event(SALES_DATA_EVENT));
}

export function removeSalesDataset(uploadId: number) {
  const current = readSalesDataset();
  if (current?.uploadId === uploadId) window.localStorage.removeItem(SALES_DATA_KEY);
  window.dispatchEvent(new Event(SALES_DATA_EVENT));
}

function readSalesDataset(): SalesDataset | null {
  try {
    const saved = window.localStorage.getItem(SALES_DATA_KEY);
    const dataset = saved ? JSON.parse(saved) as SalesDataset : null;
    return dataset && Array.isArray(dataset.records) ? dataset : null;
  } catch { return null; }
}

export function useImportedSalesData() {
  const [records, setRecords] = useState<SalesRecord[] | null>(null);
  useEffect(() => {
    const update = () => setRecords(readSalesDataset()?.records ?? null);
    const timer = window.setTimeout(update, 0);
    window.addEventListener(SALES_DATA_EVENT, update);
    return () => { window.clearTimeout(timer); window.removeEventListener(SALES_DATA_EVENT, update); };
  }, []);
  return records;
}

export function summarizeSales(records: SalesRecord[]) {
  const completed = records.filter((record) => record.status.toLowerCase() === "completed");
  const totalRevenue = completed.reduce((sum, record) => sum + record.revenue, 0);
  const units = completed.reduce((sum, record) => sum + record.quantity, 0);
  const months = new Map<string, { revenue: number; orders: number }>();
  const products = new Map<string, { category: string; sales: number; revenue: number }>();
  completed.forEach((record) => {
    const month = record.orderDate.slice(0, 7);
    const currentMonth = months.get(month) ?? { revenue: 0, orders: 0 };
    months.set(month, { revenue: currentMonth.revenue + record.revenue, orders: currentMonth.orders + 1 });
    const product = products.get(record.productName) ?? { category: record.category, sales: 0, revenue: 0 };
    products.set(record.productName, { ...product, sales: product.sales + record.quantity, revenue: product.revenue + record.revenue });
  });
  return { totalRevenue, orders: completed.length, units, averageOrderValue: completed.length ? totalRevenue / completed.length : 0, revenueData: [...months.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([month, value]) => ({ month: new Date(`${month}-01T00:00:00`).toLocaleString("en-IN", { month: "short" }), ...value })), products: [...products.entries()].map(([name, value]) => ({ name, ...value })).sort((a, b) => b.revenue - a.revenue).slice(0, 5) };
}
