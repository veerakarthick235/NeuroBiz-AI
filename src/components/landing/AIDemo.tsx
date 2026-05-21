"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Users, DollarSign, Brain, ArrowUpRight, Sparkles } from "lucide-react";

const insights = [
  "Analyzing lead conversion patterns across 2,847 customers...",
  "Revenue forecast: +18.6% growth trajectory detected for Q3...",
  "3 high-priority leads identified with 92%+ conversion probability...",
  "Recommendation: Increase WhatsApp outreach to warm leads by 30%...",
  "Optimizing workflow: Auto-scheduling follow-ups for 12 stale leads...",
];

export default function AIDemo() {
  const [currentInsight, setCurrentInsight] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const text = insights[currentInsight];
    let charIndex = 0;
    setDisplayText("");
    setIsTyping(true);

    const typeInterval = setInterval(() => {
      if (charIndex < text.length) {
        setDisplayText(text.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
        setTimeout(() => {
          setCurrentInsight((prev) => (prev + 1) % insights.length);
        }, 2000);
      }
    }, 30);

    return () => clearInterval(typeInterval);
  }, [currentInsight]);

  const revenueData = [42, 48, 52, 58, 64, 72, 68, 78, 85, 92, 98, 108];
  const leadData = [320, 380, 420, 460, 510, 580, 540, 620, 680, 740, 790, 860];
  const maxRevenue = Math.max(...revenueData);
  const maxLeads = Math.max(...leadData);

  return (
    <section id="demo" className="relative py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-indigo-600/5 blur-[120px]" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
            <Brain className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-xs font-medium text-cyan-300">Live AI Demo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-white">See AI in action, </span>
            <span className="gradient-text">in real-time</span>
          </h2>
          <p className="mt-5 text-lg text-white/40">
            Watch how NeuroBiz AI analyzes your business data and generates actionable insights instantly.
          </p>
        </motion.div>

        {/* Demo content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Revenue Chart */}
            <div className="lg:col-span-2 glass rounded-2xl p-6 border border-white/5">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-semibold text-white">Revenue Analytics</h3>
                  <p className="text-xs text-white/40 mt-1">Monthly revenue trend — 2026</p>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                  <ArrowUpRight className="w-3 h-3" />
                  +12.5%
                </div>
              </div>
              <div className="flex items-end gap-2 h-48">
                {revenueData.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(value / maxRevenue) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    className="flex-1 rounded-t-lg bg-gradient-to-t from-indigo-600/60 to-cyan-500/60 hover:from-indigo-500/80 hover:to-cyan-400/80 transition-colors cursor-pointer relative group"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 hidden group-hover:block px-2 py-1 rounded bg-white/10 text-[10px] text-white whitespace-nowrap">
                      ${value}K
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between mt-2">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
                  <span key={m} className="text-[9px] text-white/20 flex-1 text-center">{m}</span>
                ))}
              </div>
            </div>

            {/* Metrics Panel */}
            <div className="space-y-4">
              {[
                { icon: DollarSign, label: "Projected Revenue", value: "$1.28M", sub: "Next Quarter", color: "emerald" },
                { icon: Users, label: "Lead Pipeline", value: "847", sub: "Active Leads", color: "cyan" },
                { icon: TrendingUp, label: "Win Rate", value: "34.2%", sub: "+6.1% vs last Q", color: "indigo" },
              ].map((metric) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="glass rounded-2xl p-5 border border-white/5 group hover:border-white/10 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-${metric.color}-500/10 flex items-center justify-center`}>
                      <metric.icon className={`w-5 h-5 text-${metric.color}-400`} />
                    </div>
                    <div>
                      <p className="text-xs text-white/40">{metric.label}</p>
                      <p className="text-xl font-bold text-white mt-0.5">{metric.value}</p>
                      <p className={`text-xs text-${metric.color}-400 mt-0.5`}>{metric.sub}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* AI Insights Stream */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 glass rounded-2xl p-6 border border-white/5"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">AI Insights Engine</h3>
                <p className="text-xs text-white/30">Processing business intelligence...</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400">Live</span>
              </div>
            </div>
            <div className="bg-black/30 rounded-xl p-4 font-mono">
              <div className="flex items-start gap-2">
                <span className="text-indigo-400 text-sm">→</span>
                <div>
                  <span className="text-sm text-white/80">{displayText}</span>
                  {isTyping && (
                    <span className="inline-block w-2 h-4 bg-cyan-400 ml-0.5 animate-pulse" />
                  )}
                </div>
              </div>
            </div>

            {/* Lead scoring preview */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { name: "Acme Corp", score: 94, status: "Hot" },
                { name: "Quantum Labs", score: 92, status: "Hot" },
                { name: "TechVision", score: 87, status: "Warm" },
                { name: "Global Sys", score: 82, status: "Warm" },
              ].map((lead) => (
                <div key={lead.name} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                    lead.score >= 90 ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400"
                  }`}>
                    {lead.score}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-white">{lead.name}</p>
                    <p className={`text-[10px] ${lead.status === "Hot" ? "text-emerald-400" : "text-amber-400"}`}>
                      {lead.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
