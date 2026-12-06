"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  CircleDollarSign,
  Lightbulb,
  PackageCheck,
  Users,
  X,
} from "lucide-react";

type Category = "Sales" | "Inventory" | "Customers";

type Recommendation = {
  id: number;
  title: string;
  category: Category;
  priority: "High" | "Medium" | "Low";
  description: string;
  impact: string;
  agent: string;
  action: string;
  details: string;
  implemented?: boolean;
};

const recommendations: Recommendation[] = [
  {
    id: 1,
    title: "Promote high-performing products",
    category: "Sales",
    priority: "High",
    description: "Wireless Headphones and Smart Watch Pro are outperforming their category averages.",
    impact: "₹75,000 potential revenue",
    agent: "Sales Growth Agent",
    action: "Launch a featured products campaign",
    details: "Feature these products in homepage placements and paid social campaigns for the next 14 days.",
  },
  {
    id: 2,
    title: "Reorder critically low-stock products",
    category: "Inventory",
    priority: "High",
    description: "Five fast-moving products are below their recommended stock threshold.",
    impact: "Prevent ₹52,000 in missed sales",
    agent: "Inventory Agent",
    action: "Create purchase orders for priority SKUs",
    details: "Prioritize Smart Watch Pro, Laptop Backpack, and USB-C Charger to maintain an estimated 21-day stock cover.",
  },
  {
    id: 3,
    title: "Offer targeted discounts to at-risk customers",
    category: "Customers",
    priority: "High",
    description: "A group of high-value customers has not made a purchase in the last 60 days.",
    impact: "₹38,000 retention opportunity",
    agent: "Customer Insights Agent",
    action: "Send a 15% win-back offer",
    details: "Target 124 customers with a personalized offer based on their last purchased category.",
  },
  {
    id: 4,
    title: "Optimize pricing for low-performing products",
    category: "Sales",
    priority: "Medium",
    description: "Several products have lower conversion rates than comparable items in their category.",
    impact: "₹28,000 projected uplift",
    agent: "Pricing Agent",
    action: "Test adjusted price points",
    details: "Run a two-week price test on Bluetooth Speaker and selected accessories, measuring conversion and margin.",
  },
  {
    id: 5,
    title: "Improve customer retention with personalized offers",
    category: "Customers",
    priority: "Medium",
    description: "Repeat buyers respond best to recommendations matched to their previous purchases.",
    impact: "₹32,000 repeat revenue",
    agent: "Retention Agent",
    action: "Set up personalized follow-up journeys",
    details: "Create post-purchase recommendations for the top three customer segments and measure repeat order rate.",
    implemented: true,
  },
  {
    id: 6,
    title: "Bundle frequently purchased products",
    category: "Sales",
    priority: "Low",
    description: "Wireless Headphones and USB-C Charger are frequently purchased in the same order.",
    impact: "₹20,000 average order value uplift",
    agent: "Merchandising Agent",
    action: "Create a limited-time product bundle",
    details: "Offer the bundle at a modest discount and surface it on product pages and in cart recommendations.",
  },
];

const stats = [
  { title: "Total Recommendations", value: "12", note: "Across all business areas", icon: Lightbulb, color: "bg-indigo-50 text-indigo-600" },
  { title: "High Priority", value: "4", note: "Need attention this week", icon: CheckCircle2, color: "bg-red-50 text-red-600" },
  { title: "Potential Revenue Impact", value: "₹2,45,000", note: "Estimated opportunity", icon: CircleDollarSign, color: "bg-emerald-50 text-emerald-600" },
  { title: "Implemented", value: "5", note: "Recommendations completed", icon: PackageCheck, color: "bg-blue-50 text-blue-600" },
];

const filters = ["All", "Sales", "Inventory", "Customers"] as const;

export default function RecommendationsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [implemented, setImplemented] = useState<number[]>(
    recommendations.filter((item) => item.implemented).map((item) => item.id),
  );
  const [selected, setSelected] = useState<Recommendation | null>(null);

  const visibleRecommendations = useMemo(
    () => recommendations.filter((item) => filter === "All" || item.category === filter),
    [filter],
  );

  const markImplemented = (id: number) => {
    setImplemented((current) => (current.includes(id) ? current : [...current, id]));
  };

  return (
    <div className="space-y-6 p-6 lg:p-8">
      <div>
        <p className="mb-2 text-xs text-slate-400">Workspace / Recommendations</p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Business Recommendations</h1>
        <p className="mt-1 text-sm text-slate-500">AI-powered insights and actionable strategies.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.title}</p>
                <div className={`rounded-lg p-2 ${stat.color}`}><Icon size={19} /></div>
              </div>
              <p className="mt-4 text-2xl font-bold text-slate-900">{stat.value}</p>
              <p className="mt-2 text-xs text-slate-400">{stat.note}</p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${filter === item ? "bg-indigo-600 text-white shadow-sm" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {visibleRecommendations.map((recommendation) => {
          const isImplemented = implemented.includes(recommendation.id);
          return (
            <article key={recommendation.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600"><Lightbulb size={19} /></div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{recommendation.category}</span>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${recommendation.priority === "High" ? "bg-red-50 text-red-700" : recommendation.priority === "Medium" ? "bg-amber-50 text-amber-700" : "bg-blue-50 text-blue-700"}`}>{recommendation.priority} priority</span>
                    </div>
                    <h2 className="mt-3 font-semibold text-slate-900">{recommendation.title}</h2>
                  </div>
                </div>
                {isImplemented && <span className="shrink-0 text-xs font-semibold text-emerald-600">Implemented</span>}
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-600">{recommendation.description}</p>
              <div className="mt-4 grid grid-cols-1 gap-3 border-y border-slate-100 py-4 sm:grid-cols-2">
                <div><p className="text-xs text-slate-400">Expected impact</p><p className="mt-1 text-sm font-semibold text-emerald-600">{recommendation.impact}</p></div>
                <div><p className="text-xs text-slate-400">Responsible agent</p><p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-700"><Users size={14} className="text-slate-400" />{recommendation.agent}</p></div>
              </div>
              <p className="mt-4 text-sm text-slate-600"><span className="font-medium text-slate-800">Suggested action:</span> {recommendation.action}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={() => setSelected(recommendation)} className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">View Details</button>
                <button disabled={isImplemented} onClick={() => markImplemented(recommendation.id)} className={`rounded-lg px-3.5 py-2 text-sm font-medium ${isImplemented ? "cursor-default bg-emerald-50 text-emerald-700" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}>{isImplemented ? "Implemented" : "Mark as Implemented"}</button>
              </div>
            </article>
          );
        })}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" role="dialog" aria-modal="true" aria-labelledby="recommendation-title">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div><p className="text-xs font-medium text-indigo-600">{selected.category} recommendation</p><h2 id="recommendation-title" className="mt-1 text-lg font-semibold text-slate-900">{selected.title}</h2></div>
              <button onClick={() => setSelected(null)} aria-label="Close details" className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"><X size={20} /></button>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">{selected.details}</p>
            <div className="mt-5 rounded-lg bg-slate-50 p-4"><p className="text-xs text-slate-400">Suggested action</p><p className="mt-1 text-sm font-medium text-slate-800">{selected.action}</p></div>
            <button onClick={() => setSelected(null)} className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
