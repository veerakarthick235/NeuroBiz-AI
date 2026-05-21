"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Brain, TrendingUp, AlertTriangle, Zap, BarChart3, Lightbulb,
  RefreshCw, Loader2, ArrowUpRight,
} from "lucide-react";

interface Insight {
  type: string;
  title: string;
  description: string;
  priority: string;
  confidence: number;
  impact: string;
}

const typeIcons: Record<string, React.ElementType> = {
  opportunity: TrendingUp,
  warning: AlertTriangle,
  optimization: Zap,
  insight: BarChart3,
  forecast: Lightbulb,
};

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  opportunity: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20" },
  warning: { bg: "bg-rose-500/10", text: "text-rose-400", border: "border-rose-500/20" },
  optimization: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20" },
  insight: { bg: "bg-indigo-500/10", text: "text-indigo-400", border: "border-indigo-500/20" },
  forecast: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/20" },
};

export default function InsightsPage() {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchInsights = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/ai/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context: "dashboard", type: filter === "all" ? undefined : filter }),
      });
      const data = await res.json();
      if (data.success) setInsights(data.insights);
    } catch {
      console.error("Failed to fetch insights");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, [filter]);

  const filteredInsights = filter === "all" ? insights : insights.filter((i) => i.type === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Brain className="w-6 h-6 text-indigo-400" />
            AI Business Insights
          </h1>
          <p className="text-sm text-white/40 mt-1">AI-generated recommendations based on your business data</p>
        </div>
        <button
          onClick={fetchInsights}
          disabled={isLoading}
          className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm text-white/60 flex items-center gap-2 transition-all border border-white/5 w-fit"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {["all", "opportunity", "warning", "optimization", "insight", "forecast"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-2 rounded-xl text-xs font-medium transition-all capitalize ${
              filter === type
                ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20"
                : "bg-white/5 text-white/40 hover:text-white/60 border border-white/5"
            }`}
          >
            {type === "all" ? "All Insights" : type}
          </button>
        ))}
      </div>

      {/* Insights */}
      {isLoading ? (
        <div className="flex items-center justify-center p-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-indigo-400 animate-spin mx-auto mb-3" />
            <p className="text-sm text-white/30">Analyzing your business data...</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredInsights.map((insight, index) => {
            const Icon = typeIcons[insight.type] || Lightbulb;
            const colors = typeColors[insight.type] || typeColors.insight;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`p-6 rounded-2xl glass border ${colors.border} hover:bg-white/[0.02] transition-all cursor-pointer group`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors.bg}`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-medium ${
                      insight.priority === "high" ? "bg-rose-500/15 text-rose-400" :
                      insight.priority === "medium" ? "bg-amber-500/15 text-amber-400" :
                      "bg-white/5 text-white/30"
                    }`}>
                      {insight.priority}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white/10 group-hover:text-white/30 transition-colors" />
                  </div>
                </div>

                <h3 className="text-sm font-semibold text-white mb-2">{insight.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed mb-4">{insight.description}</p>

                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="text-[10px] text-white/20">Confidence</p>
                      <p className="text-xs font-semibold text-white">{Math.round(insight.confidence * 100)}%</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/20">Impact</p>
                      <p className={`text-xs font-semibold ${colors.text}`}>{insight.impact}</p>
                    </div>
                  </div>
                  <button className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
                    Take Action →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
