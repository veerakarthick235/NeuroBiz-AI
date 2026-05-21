"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3, TrendingUp, ArrowUpRight, ArrowDownRight,
  DollarSign, Users, Target, Zap,
} from "lucide-react";
import { REVENUE_DATA } from "@/lib/data";

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("12m");
  const maxRevenue = Math.max(...REVENUE_DATA.map((d) => d.revenue));
  const maxLeads = Math.max(...REVENUE_DATA.map((d) => d.leads));

  const totalRevenue = REVENUE_DATA.reduce((sum, d) => sum + d.revenue, 0);
  const totalLeads = REVENUE_DATA.reduce((sum, d) => sum + d.leads, 0);
  const totalConversions = REVENUE_DATA.reduce((sum, d) => sum + d.conversions, 0);
  const avgConversion = ((totalConversions / totalLeads) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-400" />
            Analytics
          </h1>
          <p className="text-sm text-white/40 mt-1">Comprehensive business performance metrics</p>
        </div>
        <div className="flex rounded-xl bg-white/5 p-0.5 border border-white/5">
          {["3m", "6m", "12m", "All"].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                timeRange === range ? "bg-white/10 text-white" : "text-white/30 hover:text-white/60"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: DollarSign, label: "Total Revenue", value: `$${(totalRevenue / 1000).toFixed(0)}K`, change: 12.5, color: "emerald" },
          { icon: Users, label: "Total Leads", value: totalLeads.toLocaleString(), change: 8.3, color: "cyan" },
          { icon: Target, label: "Conversions", value: totalConversions.toLocaleString(), change: 15.2, color: "indigo" },
          { icon: Zap, label: "Avg Conv. Rate", value: `${avgConversion}%`, change: 3.2, color: "purple" },
        ].map((card) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-2xl glass border border-white/5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-${card.color}-500/10 flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 text-${card.color}-400`} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${
                card.change >= 0 ? "text-emerald-400" : "text-rose-400"
              }`}>
                {card.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {card.change >= 0 ? "+" : ""}{card.change}%
              </div>
            </div>
            <p className="text-2xl font-bold text-white">{card.value}</p>
            <p className="text-xs text-white/30 mt-1">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Revenue Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-6 rounded-2xl glass border border-white/5"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-semibold text-white">Revenue vs Leads</h3>
          <div className="flex gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-indigo-500" />
              <span className="text-white/40">Revenue</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-cyan-500" />
              <span className="text-white/40">Leads</span>
            </div>
          </div>
        </div>
        <div className="relative h-64">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-[10px] text-white/15 w-12">
            <span>$108K</span>
            <span>$75K</span>
            <span>$42K</span>
            <span>$0</span>
          </div>
          {/* Chart */}
          <div className="ml-14 flex items-end gap-3 h-56">
            {REVENUE_DATA.map((data, index) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-0.5 items-end" style={{ height: "100%" }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.revenue / maxRevenue) * 100}%` }}
                    transition={{ duration: 0.5, delay: index * 0.04 }}
                    className="flex-1 rounded-t bg-gradient-to-t from-indigo-600/50 to-indigo-400/50 hover:from-indigo-500/70 hover:to-indigo-300/70 transition-colors cursor-pointer"
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.leads / maxLeads) * 80}%` }}
                    transition={{ duration: 0.5, delay: index * 0.04 + 0.1 }}
                    className="flex-1 rounded-t bg-gradient-to-t from-cyan-600/40 to-cyan-400/40 hover:from-cyan-500/60 hover:to-cyan-300/60 transition-colors cursor-pointer"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="ml-14 flex mt-2">
            {REVENUE_DATA.map((data) => (
              <span key={data.month} className="flex-1 text-center text-[10px] text-white/20">{data.month}</span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Conversion Funnel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl glass border border-white/5"
      >
        <h3 className="text-sm font-semibold text-white mb-6">Conversion Funnel</h3>
        <div className="space-y-3">
          {[
            { stage: "Website Visitors", value: 24850, pct: 100 },
            { stage: "Leads Generated", value: 6960, pct: 28 },
            { stage: "Qualified Leads", value: 2847, pct: 11.5 },
            { stage: "Proposals Sent", value: 1240, pct: 5 },
            { stage: "Deals Closed", value: 706, pct: 2.8 },
          ].map((step, i) => (
            <div key={step.stage} className="flex items-center gap-4">
              <span className="text-xs text-white/40 w-32 shrink-0">{step.stage}</span>
              <div className="flex-1 h-8 rounded-lg bg-white/[0.03] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${step.pct}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="h-full rounded-lg bg-gradient-to-r from-indigo-500/40 to-cyan-500/40 flex items-center justify-end pr-2"
                >
                  {step.pct > 10 && (
                    <span className="text-[10px] text-white font-medium">{step.value.toLocaleString()}</span>
                  )}
                </motion.div>
              </div>
              <span className="text-xs font-medium text-white/50 w-12 text-right">{step.pct}%</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
