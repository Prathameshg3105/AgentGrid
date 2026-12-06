
import {
  Activity,
  Bot,
  CheckCircle2,
  Clock3,
  Cpu,
  Database,
  MessageSquare,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const agents = [
  {
    name: "Manager Agent",
    role: "Workflow orchestration",
    description: "Coordinates tasks and combines insights from all agents.",
    status: "Processing",
    task: "Consolidating weekly business report",
    progress: 78,
    icon: Bot,
    color: "violet",
  },
  {
    name: "Sales Agent",
    role: "Sales intelligence",
    description: "Analyzes revenue trends and identifies sales opportunities.",
    status: "Active",
    task: "Analyzing monthly sales performance",
    progress: 65,
    icon: TrendingUp,
    color: "blue",
  },
  {
    name: "Inventory Agent",
    role: "Inventory monitoring",
    description: "Monitors stock levels and predicts inventory shortages.",
    status: "Active",
    task: "Checking low-stock product levels",
    progress: 42,
    icon: Database,
    color: "purple",
  },
  {
    name: "Customer Support Agent",
    role: "Customer intelligence",
    description: "Analyzes customer reviews and feedback sentiment.",
    status: "Idle",
    task: "Waiting for new customer feedback",
    progress: 0,
    icon: MessageSquare,
    color: "amber",
  },
  {
    name: "Business Analyst Agent",
    role: "Business insights",
    description: "Converts business data into actionable recommendations.",
    status: "Active",
    task: "Generating business growth insights",
    progress: 89,
    icon: Cpu,
    color: "emerald",
  },
];

const activities = [
  {
    title: "Weekly business report generated",
    detail: "Manager Agent consolidated insights from all agents.",
    time: "2 minutes ago",
    type: "success",
  },
  {
    title: "Inventory shortage detected",
    detail: "Inventory Agent identified 12 products with low stock.",
    time: "8 minutes ago",
    type: "warning",
  },
  {
    title: "Sales analysis completed",
    detail: "Sales Agent identified a 12.8% revenue increase.",
    time: "15 minutes ago",
    type: "info",
  },
  {
    title: "Customer sentiment analysis completed",
    detail: "Customer Support Agent analyzed 248 customer reviews.",
    time: "24 minutes ago",
    type: "success",
  },
  {
    title: "New business opportunity identified",
    detail: "Business Analyst Agent suggested a targeted promotion.",
    time: "32 minutes ago",
    type: "insight",
  },
];

const colorStyles: Record<string, string> = {
  violet: "bg-violet-50 text-violet-600",
  blue: "bg-blue-50 text-blue-600",
  purple: "bg-purple-50 text-purple-600",
  amber: "bg-amber-50 text-amber-600",
  emerald: "bg-emerald-50 text-emerald-600",
};

const statusStyles: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Processing: "bg-violet-50 text-violet-700",
  Idle: "bg-slate-100 text-slate-500",
};

export default function AgentsPage() {
  const activeCount = agents.filter(
    (agent) => agent.status !== "Idle"
  ).length;

  return (
    <div className="space-y-7 p-6 lg:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
            <span>Workspace</span>
            <span>/</span>
            <span>Agent Activity</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Agent Activity
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor your AI workforce and track agent operations.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50">
          <RefreshCw size={16} />
          Refresh activity
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Agents",
            value: "05",
            note: "All agents registered",
            icon: Bot,
            color: "text-indigo-600 bg-indigo-50",
          },
          {
            label: "Active Agents",
            value: String(activeCount).padStart(2, "0"),
            note: "Currently working",
            icon: Activity,
            color: "text-emerald-600 bg-emerald-50",
          },
          {
            label: "Tasks Completed",
            value: "128",
            note: "Across all agents today",
            icon: CheckCircle2,
            color: "text-blue-600 bg-blue-50",
          },
          {
            label: "Avg. Response Time",
            value: "2.4s",
            note: "Across agent operations",
            icon: Zap,
            color: "text-amber-600 bg-amber-50",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{stat.label}</p>
              <div className={`rounded-lg p-2 ${stat.color}`}>
                <stat.icon size={19} />
              </div>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">
              {stat.value}
            </h2>
            <p className="mt-1 text-xs text-slate-400">{stat.note}</p>
          </div>
        ))}
      </div>

      {/* Agent cards */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Your AI workforce
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Overview of all five specialized agents.
            </p>
          </div>
          <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {activeCount} of 5 working
          </span>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          {agents.map((agent) => (
            <div
              key={agent.name}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${colorStyles[agent.color]}`}
                  >
                    <agent.icon size={23} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {agent.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {agent.role}
                    </p>
                  </div>
                </div>

                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[agent.status]}`}
                >
                  {agent.status}
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-500">
                {agent.description}
              </p>

              <div className="mt-5 rounded-lg bg-slate-50 p-3">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Activity size={14} />
                  Current task
                </div>
                <p className="mt-2 text-sm font-medium text-slate-800">
                  {agent.task}
                </p>

                {agent.progress > 0 && (
                  <div className="mt-3">
                    <div className="mb-1.5 flex justify-between text-xs">
                      <span className="text-slate-400">Task progress</span>
                      <span className="font-medium text-slate-600">
                        {agent.progress}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-indigo-500"
                        style={{ width: `${agent.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Activity timeline */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Recent agent activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Latest updates from your AI workforce.
            </p>
          </div>
          <span className="rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500">
            Today
          </span>
        </div>

        <div className="space-y-5">
          {activities.map((activity, index) => (
            <div key={activity.title} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    activity.type === "success"
                      ? "bg-emerald-50 text-emerald-600"
                      : activity.type === "warning"
                        ? "bg-amber-50 text-amber-600"
                        : activity.type === "insight"
                          ? "bg-violet-50 text-violet-600"
                          : "bg-blue-50 text-blue-600"
                  }`}
                >
                  {activity.type === "success" ? (
                    <CheckCircle2 size={17} />
                  ) : activity.type === "warning" ? (
                    <Activity size={17} />
                  ) : activity.type === "insight" ? (
                    <Sparkles size={17} />
                  ) : (
                    <TrendingUp size={17} />
                  )}
                </div>
                {index !== activities.length - 1 && (
                  <div className="mt-2 h-7 w-px bg-slate-200" />
                )}
              </div>

              <div className="min-w-0 flex-1 pb-2">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <h3 className="text-sm font-medium text-slate-800">
                    {activity.title}
                  </h3>
                  <span className="flex shrink-0 items-center gap-1 text-xs text-slate-400">
                    <Clock3 size={12} />
                    {activity.time}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  {activity.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex items-center gap-2 rounded-lg border border-indigo-100 bg-indigo-50/60 p-4 text-sm text-indigo-800">
        <Users size={18} className="shrink-0" />
        <p>
          <span className="font-semibold">AgentGrid orchestration:</span>{" "}
          The Manager Agent coordinates specialized agents to deliver
          consolidated business insights.
        </p>
      </div>
    </div>
  );
}
