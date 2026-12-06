
"use client";

import { useRef, useState } from "react";
import {
  Bot,
  Send,
  Sparkles,
  User,
  TrendingUp,
  Package,
  Users,
  BarChart3,
  ArrowUpRight,
  Plus,
  Clock,
} from "lucide-react";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  agent?: string;
  time: string;
};

const suggestions = [
  {
    icon: TrendingUp,
    title: "Analyze sales performance",
    description: "Understand revenue trends and top-performing products.",
    prompt: "Analyze my sales performance this month.",
  },
  {
    icon: Package,
    title: "Check inventory health",
    description: "Identify low-stock items and potential shortages.",
    prompt: "Check my inventory and identify products that need restocking.",
  },
  {
    icon: Users,
    title: "Analyze customer feedback",
    description: "Discover customer sentiment and common complaints.",
    prompt: "Analyze customer feedback and identify common issues.",
  },
  {
    icon: BarChart3,
    title: "Business performance report",
    description: "Get an overview of your business performance.",
    prompt: "Generate a business performance report.",
  },
];

const mockResponses: {
  keywords: string[];
  agent: string;
  response: string;
}[] = [
  {
    keywords: ["sales", "revenue", "performance"],
    agent: "Sales Agent + Business Analyst",
    response:
      "Your business generated ₹12,84,500 in revenue during the selected period, representing a 12.8% increase compared with the previous month.\n\nKey findings:\n• Total orders: 2,456\n• Products sold: 8,549\n• Revenue growth: 12.8%\n• Saturday recorded the highest sales activity.\n\nRecommendation: Focus promotional campaigns on your best-performing product categories to maintain this growth.",
  },
  {
    keywords: ["inventory", "stock", "restock", "shortage"],
    agent: "Inventory Agent",
    response:
      "Your inventory analysis indicates that 24 products currently have low stock levels.\n\nKey findings:\n• 12 products may run out within the next 7 days.\n• Several fast-moving products require replenishment.\n• Overstocking should be reviewed for slower-moving items.\n\nRecommendation: Prioritize replenishment of the 12 products at risk of running out.",
  },
  {
    keywords: ["customer", "feedback", "review", "sentiment"],
    agent: "Customer Support Agent",
    response:
      "Customer feedback analysis indicates an improvement in overall customer satisfaction.\n\nKey findings:\n• Positive feedback increased by 14% this month.\n• Product quality is a recurring positive theme.\n• Delivery delays and response times are areas to monitor.\n\nRecommendation: Continue improving customer support response times and investigate recurring delivery complaints.",
  },
  {
    keywords: ["report", "business", "overview"],
    agent: "Manager Agent + Business Analyst",
    response:
      "Here is your business performance summary based on the current demo dashboard data.\n\nBusiness overview:\n• Total revenue: ₹12,84,500\n• Total orders: 2,456\n• Products sold: 8,549\n• Low-stock items: 24\n\nYour sales performance is trending positively, but inventory shortages need attention.\n\nRecommendation: Prioritize inventory replenishment while continuing sales activities that are driving revenue growth.",
  },
];

function getResponse(prompt: string) {
  const normalized = prompt.toLowerCase();

  return (
    mockResponses.find((item) =>
      item.keywords.some((keyword) => normalized.includes(keyword))
    ) ?? {
      agent: "Manager Agent",
      response:
        "I've received your business query. In the full AgentGrid system, the Manager Agent will coordinate with the relevant specialist agents to analyze your business data and generate actionable recommendations.\n\nTry asking about sales performance, inventory health, customer feedback, or your business overview.",
    }
  );
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const nextMessageId = useRef(0);

  function sendMessage(prompt?: string) {
    const question = (prompt ?? input).trim();

    if (!question || isThinking) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMessage: Message = {
      id: ++nextMessageId.current,
      role: "user",
      content: question,
      time: now,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsThinking(true);

    // Demo response. Replace with API integration later.
    window.setTimeout(() => {
      const result = getResponse(question);

      const assistantMessage: Message = {
        id: ++nextMessageId.current,
        role: "assistant",
        content: result.response,
        agent: result.agent,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((previous) => [...previous, assistantMessage]);
      setIsThinking(false);
    }, 1000);
  }

  function startNewChat() {
    setMessages([]);
    setInput("");
    setIsThinking(false);
  }

  return (
    <div className="flex min-h-[calc(100vh-80px)] flex-col bg-slate-50">

      {/* Page heading */}
      <div className="border-b border-slate-200 bg-white px-5 py-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                <Sparkles size={19} />
              </div>
              <h1 className="text-xl font-bold text-slate-900">
                AI Assistant
              </h1>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              Your intelligent business partner. Ask questions and get actionable insights.
            </p>
          </div>

          <button
            onClick={startNewChat}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            <Plus size={16} />
            New conversation
          </button>
        </div>
      </div>

      {/* Chat area */}
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6 md:px-8">

        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center py-10">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <Bot size={32} />
            </div>

            <h2 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">
              How can I help your business?
            </h2>

            <p className="mt-2 max-w-md text-center text-sm leading-6 text-slate-500">
              Ask me about sales, inventory, customers, or business performance. I&apos;ll help turn your business data into actionable insights.
            </p>

            <div className="mt-10 grid w-full gap-3 sm:grid-cols-2">
              {suggestions.map((item) => (
                <button
                  key={item.title}
                  onClick={() => sendMessage(item.prompt)}
                  className="group rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-indigo-300 hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600 transition group-hover:bg-indigo-100">
                      <item.icon size={19} />
                    </div>
                    <span className="text-sm font-semibold text-slate-800">
                      {item.title}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-3 flex items-center gap-1 text-xs font-medium text-indigo-600">
                    Ask AgentGrid <ArrowUpRight size={13} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 space-y-6 pb-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <Bot size={19} />
                  </div>
                )}

                <div className={`max-w-[85%] ${message.role === "user" ? "order-first" : ""}`}>
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.role === "user"
                        ? "bg-indigo-600 text-white"
                        : "border border-slate-200 bg-white text-slate-700 shadow-sm"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="mb-3 flex items-center gap-2 border-b border-slate-100 pb-2">
                        <Sparkles size={14} className="text-indigo-600" />
                        <span className="text-xs font-semibold text-indigo-600">
                          {message.agent}
                        </span>
                      </div>
                    )}

                    <p className="whitespace-pre-line text-sm leading-7">
                      {message.content}
                    </p>
                  </div>

                  <p className={`mt-1 flex items-center gap-1 text-[11px] text-slate-400 ${
                    message.role === "user" ? "justify-end" : ""
                  }`}>
                    <Clock size={11} />
                    {message.time}
                  </p>
                </div>

                {message.role === "user" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-600">
                    <User size={18} />
                  </div>
                )}
              </div>
            ))}

            {isThinking && (
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <Bot size={19} />
                </div>
                <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
                  <span className="animate-pulse">
                    AgentGrid is analyzing your query...
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Input area */}
        <div className="sticky bottom-0 mt-6 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-200/50">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="flex items-end gap-3"
          >
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ask anything about your business..."
              rows={2}
              className="max-h-32 min-h-12 flex-1 resize-none bg-transparent px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />

            <button
              type="submit"
              disabled={!input.trim() || isThinking}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          </form>

          <div className="mt-2 flex items-center justify-between px-3 text-[11px] text-slate-400">
            <span>AgentGrid can make mistakes. Verify important business decisions.</span>
            <span>Enter to send · Shift + Enter for new line</span>
          </div>
        </div>

      </div>
    </div>
  );
}
