
"use client";

import {
  Users,
  UserCheck,
  Star,
  Heart,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const growthData = [
  { month: "Jan", customers: 420 },
  { month: "Feb", customers: 480 },
  { month: "Mar", customers: 510 },
  { month: "Apr", customers: 590 },
  { month: "May", customers: 620 },
  { month: "Jun", customers: 710 },
  { month: "Jul", customers: 760 },
  { month: "Aug", customers: 820 },
  { month: "Sep", customers: 890 },
  { month: "Oct", customers: 940 },
  { month: "Nov", customers: 1020 },
  { month: "Dec", customers: 1180 },
];

const sentimentData = [
  { name: "Positive", value: 72, color: "#10b981" },
  { name: "Neutral", value: 19, color: "#f59e0b" },
  { name: "Negative", value: 9, color: "#ef4444" },
];

const segments = [
  { name: "Loyal Customers", count: "1,240", percentage: 38, color: "bg-indigo-500" },
  { name: "Regular Customers", count: "980", percentage: 30, color: "bg-blue-500" },
  { name: "New Customers", count: "720", percentage: 22, color: "bg-violet-500" },
  { name: "At-risk Customers", count: "320", percentage: 10, color: "bg-amber-500" },
];

const reviews = [
  {
    name: "Rahul Sharma",
    initials: "RS",
    review: "Excellent product quality and fast delivery. Very satisfied!",
    rating: 5,
    sentiment: "Positive",
    date: "2 hours ago",
  },
  {
    name: "Priya Patil",
    initials: "PP",
    review: "Good service, but product availability could be improved.",
    rating: 3,
    sentiment: "Neutral",
    date: "5 hours ago",
  },
  {
    name: "Amit Deshmukh",
    initials: "AD",
    review: "Received the wrong product. Customer support was slow.",
    rating: 2,
    sentiment: "Negative",
    date: "Yesterday",
  },
  {
    name: "Sneha Kulkarni",
    initials: "SK",
    review: "Great experience. Will definitely purchase again!",
    rating: 5,
    sentiment: "Positive",
    date: "Yesterday",
  },
];

const stats = [
  {
    title: "Total Customers",
    value: "3,260",
    change: "+12.8%",
    icon: Users,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    positive: true,
  },
  {
    title: "Returning Customers",
    value: "2,140",
    change: "+8.4%",
    icon: UserCheck,
    color: "text-blue-600",
    bg: "bg-blue-50",
    positive: true,
  },
  {
    title: "Customer Satisfaction",
    value: "94.2%",
    change: "+3.2%",
    icon: Heart,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    positive: true,
  },
  {
    title: "Average Rating",
    value: "4.6/5",
    change: "+0.3",
    icon: Star,
    color: "text-amber-600",
    bg: "bg-amber-50",
    positive: true,
  },
];

export default function CustomersPage() {
  return (
    <div className="space-y-6 p-6 lg:p-8">

      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-slate-400">
            Workspace / Customer Insights
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Customer Insights
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Understand customer behavior, satisfaction, and sentiment.
          </p>
        </div>

        <button className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm hover:bg-slate-50">
          Last 12 months
        </button>
      </div>

      {/* Stats */}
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
                <div className={`rounded-lg p-2 ${stat.bg}`}>
                  <Icon size={19} className={stat.color} />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-slate-900">
                {stat.value}
              </h2>

              <p className="mt-2 flex items-center gap-1 text-xs font-medium text-emerald-600">
                <TrendingUp size={14} />
                {stat.change}
                <span className="font-normal text-slate-400">
                  vs last month
                </span>
              </p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* Customer Growth */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="mb-6">
            <h3 className="font-semibold text-slate-900">
              Customer Growth
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Monthly customer acquisition
            </p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="customerGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="customers"
                  stroke="#6366f1"
                  strokeWidth={3}
                  fill="url(#customerGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sentiment */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900">
            Customer Sentiment
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Analysis of customer feedback
          </p>

          <div className="relative mt-3 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={82}
                  paddingAngle={4}
                  stroke="none"
                >
                  {sentimentData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-slate-900">72%</span>
              <span className="text-xs text-slate-400">Positive</span>
            </div>
          </div>

          <div className="space-y-3">
            {sentimentData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-semibold text-slate-800">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Customer Segments */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="font-semibold text-slate-900">
          Customer Segments
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          Customer distribution by engagement
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-5">
            {segments.map((segment) => (
              <div key={segment.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">
                    {segment.name}
                  </span>
                  <span className="text-slate-500">
                    {segment.count} · {segment.percentage}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${segment.color}`}
                    style={{ width: `${segment.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-center rounded-xl bg-indigo-50 p-6">
            <Sparkles size={22} className="text-indigo-600" />
            <h4 className="mt-3 font-semibold text-indigo-950">
              Customer Retention Opportunity
            </h4>
            <p className="mt-2 text-sm leading-6 text-indigo-800">
              320 customers are currently at risk of becoming inactive.
              Consider targeted offers and personalized follow-ups to
              improve retention.
            </p>
            <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-indigo-700">
              AI-generated insight <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </div>

      {/* Recent Reviews */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div>
            <h3 className="font-semibold text-slate-900">
              Recent Customer Reviews
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Feedback analyzed by Customer Support Agent
            </p>
          </div>
          <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
            View all reviews
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="flex flex-wrap items-start gap-4 p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                {review.initials}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-slate-800">
                    {review.name}
                  </p>
                  <span className="text-xs text-slate-400">{review.date}</span>
                </div>

                <p className="mt-1 text-sm text-slate-600">
                  {review.review}
                </p>

                <div className="mt-2 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={13}
                      className={
                        index < review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-200"
                      }
                    />
                  ))}
                </div>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  review.sentiment === "Positive"
                    ? "bg-emerald-50 text-emerald-700"
                    : review.sentiment === "Neutral"
                    ? "bg-amber-50 text-amber-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {review.sentiment}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
