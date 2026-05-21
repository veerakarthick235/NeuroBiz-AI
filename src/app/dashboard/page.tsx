"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  DollarSign, Users, TrendingUp, Zap, ArrowUpRight, ArrowDownRight,
  Brain, UserPlus, CheckCircle, MessageCircle, Calendar, Globe,
  Target, FileText, AlertTriangle, Lightbulb, BarChart3,
} from "lucide-react";
import {
  DASHBOARD_METRICS, REVENUE_DATA, AI_INSIGHTS, ACTIVITY_TIMELINE, LEADS_DATA,
} from "@/lib/data";
import { formatCurrency, formatNumber, formatPercentage } from "@/lib/utils";

const metricIconMap: Record<string, React.ElementType> = {
  DollarSign, Users, TrendingUp, Zap,
};

const activityIconMap: Record<string, React.ElementType> = {
  UserPlus, CheckCircle, Brain, MessageCircle, Calendar, Globe, Target, FileText,
};

const insightIconMap: Record<string, React.ElementType> = {
  TrendingUp, AlertTriangle, Zap, BarChart3,
};

const colorMap: Record<string, string> = {
  emerald: "text-emerald-400 bg-emerald-500/10",
  cyan: "text-cyan-400 bg-cyan-500/10",
  indigo: "text-indigo-400 bg-indigo-500/10",
  purple: "text-purple-400 bg-purple-500/10",
  amber: "text-amber-400 bg-amber-500/10",
  rose: "text-rose-400 bg-rose-500/10",
};

export default function DashboardPage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const maxRevenue = Math.max(...REVENUE_DATA.map((d) => d.revenue));

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-white/40 mt-1">Welcome back. Here&apos;s your business overview.</p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DASHBOARD_METRICS.map((metric, index) => {
          const Icon = metricIconMap[metric.icon];
          const colors = colorMap[metric.color];

          return (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group p-5 rounded-2xl glass border border-white/5 hover:border-white/10 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors}`}>
                  {Icon && <Icon className="w-5 h-5" />}
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${
                  metric.change >= 0 ? "text-emerald-400" : "text-rose-400"
                }`}>
                  {metric.change >= 0 ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  {formatPercentage(metric.change)}
                </div>
              </div>
              <p className="text-2xl font-bold text-white">
                {metric.format === "currency"
                  ? formatCurrency(metric.value)
                  : metric.format === "percentage"
                  ? `${metric.value}%`
                  : formatNumber(metric.value)}
              </p>
              <p className="text-xs text-white/30 mt-1">{metric.title}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts + AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="lg:col-span-2 p-6 rounded-2xl glass border border-white/5"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-semibold text-white">Revenue Overview</h3>
              <p className="text-xs text-white/30 mt-0.5">Monthly revenue for 2026</p>
            </div>
            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                <span className="text-white/40">Revenue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-cyan-500" />
                <span className="text-white/40">Conversions</span>
              </div>
            </div>
          </div>
          <div className="flex items-end gap-2 h-52">
            {REVENUE_DATA.map((data, index) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={isLoaded ? { height: `${(data.revenue / maxRevenue) * 100}%` } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.04 }}
                  className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600/50 to-cyan-500/50 hover:from-indigo-500/70 hover:to-cyan-400/70 transition-colors cursor-pointer relative group"
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 hidden group-hover:block px-2 py-1 rounded-lg bg-white/10 backdrop-blur text-[10px] text-white whitespace-nowrap z-10">
                    ${(data.revenue / 1000).toFixed(0)}K
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
          <div className="flex mt-2">
            {REVENUE_DATA.map((data) => (
              <span key={data.month} className="flex-1 text-center text-[10px] text-white/20">
                {data.month}
              </span>
            ))}
          </div>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="p-6 rounded-2xl glass border border-white/5"
        >
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">AI Insights</h3>
              <p className="text-[10px] text-white/30">Auto-generated recommendations</p>
            </div>
          </div>
          <div className="space-y-3">
            {AI_INSIGHTS.map((insight) => {
              const Icon = insightIconMap[insight.icon];
              return (
                <div
                  key={insight.id}
                  className={`p-3 rounded-xl border transition-colors cursor-pointer hover:bg-white/[0.02] ${
                    insight.priority === "high"
                      ? "border-rose-500/20 bg-rose-500/[0.03]"
                      : "border-white/5 bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      insight.type === "opportunity" ? "bg-emerald-500/10 text-emerald-400" :
                      insight.type === "warning" ? "bg-rose-500/10 text-rose-400" :
                      insight.type === "optimization" ? "bg-amber-500/10 text-amber-400" :
                      "bg-indigo-500/10 text-indigo-400"
                    }`}>
                      {Icon && <Icon className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-white">{insight.title}</p>
                      <p className="text-[11px] text-white/30 mt-0.5 line-clamp-2">{insight.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Activity Timeline + Top Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Activity Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="p-6 rounded-2xl glass border border-white/5"
        >
          <h3 className="text-sm font-semibold text-white mb-5">Recent Activity</h3>
          <div className="space-y-4">
            {ACTIVITY_TIMELINE.slice(0, 6).map((activity) => {
              const Icon = activityIconMap[activity.icon];
              const colors = colorMap[activity.color];
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${colors}`}>
                    {Icon && <Icon className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white">{activity.action}</p>
                    <p className="text-[11px] text-white/30 truncate">{activity.detail}</p>
                  </div>
                  <span className="text-[10px] text-white/20 whitespace-nowrap">{activity.time}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Top Leads */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="p-6 rounded-2xl glass border border-white/5"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-white">Top Leads</h3>
            <a href="/dashboard/leads" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
              View all →
            </a>
          </div>
          <div className="space-y-3">
            {LEADS_DATA.slice(0, 5).map((lead) => (
              <div key={lead.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all cursor-pointer">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold ${
                  lead.score >= 90 ? "bg-emerald-500/15 text-emerald-400" :
                  lead.score >= 75 ? "bg-amber-500/15 text-amber-400" :
                  "bg-white/5 text-white/40"
                }`}>
                  {lead.score}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white">{lead.name}</p>
                  <p className="text-[10px] text-white/30">{lead.contact}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-white">{lead.value}</p>
                  <p className={`text-[10px] ${
                    lead.status === "Hot" ? "text-emerald-400" :
                    lead.status === "Warm" ? "text-amber-400" :
                    "text-white/30"
                  }`}>{lead.status}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Pipeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="p-6 rounded-2xl glass border border-white/5"
      >
        <h3 className="text-sm font-semibold text-white mb-5">Lead Pipeline</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {[
            { stage: "Discovery", count: 2, value: "$43K", color: "bg-white/5" },
            { stage: "Qualification", count: 3, value: "$115K", color: "bg-indigo-500/10" },
            { stage: "Proposal", count: 2, value: "$96K", color: "bg-cyan-500/10" },
            { stage: "Negotiation", count: 2, value: "$119K", color: "bg-purple-500/10" },
            { stage: "Closed Won", count: 2, value: "$77K", color: "bg-emerald-500/10" },
          ].map((stage) => (
            <div key={stage.stage} className={`p-4 rounded-xl border border-white/5 ${stage.color}`}>
              <p className="text-[10px] text-white/30 uppercase tracking-wider">{stage.stage}</p>
              <p className="text-xl font-bold text-white mt-1">{stage.count}</p>
              <p className="text-xs text-white/40 mt-0.5">{stage.value}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
