"use client";

import { motion } from "framer-motion";
import {
  Workflow, Plus, MessageCircle, Mail, Clock, Zap, Play,
  Pause, Settings, ChevronRight, Bell,
} from "lucide-react";

const automations = [
  {
    id: 1,
    name: "Welcome Email Sequence",
    description: "Send 3-part welcome email to new leads",
    trigger: "New lead created",
    action: "Send email sequence",
    status: "active",
    runs: 847,
    lastRun: "2 hours ago",
    icon: Mail,
  },
  {
    id: 2,
    name: "WhatsApp Follow-up",
    description: "Auto-send WhatsApp message to warm leads after 48h",
    trigger: "Lead status = Warm + 48h idle",
    action: "Send WhatsApp message",
    status: "active",
    runs: 432,
    lastRun: "5 hours ago",
    icon: MessageCircle,
  },
  {
    id: 3,
    name: "Lead Score Alert",
    description: "Notify sales team when lead score exceeds 85",
    trigger: "Lead score > 85",
    action: "Push notification + Slack",
    status: "active",
    runs: 156,
    lastRun: "1 day ago",
    icon: Bell,
  },
  {
    id: 4,
    name: "Weekly Report",
    description: "Generate and email weekly performance report",
    trigger: "Every Monday 9:00 AM",
    action: "Generate report + Send email",
    status: "active",
    runs: 22,
    lastRun: "3 days ago",
    icon: Clock,
  },
  {
    id: 5,
    name: "Stale Lead Reminder",
    description: "Remind account owners about leads inactive for 7+ days",
    trigger: "Lead inactive > 7 days",
    action: "Send reminder notification",
    status: "paused",
    runs: 89,
    lastRun: "1 week ago",
    icon: Zap,
  },
];

export default function AutomationPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Workflow className="w-6 h-6 text-indigo-400" />
            Automation
          </h1>
          <p className="text-sm text-white/40 mt-1">Smart workflow automation rules</p>
        </div>
        <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-sm font-semibold text-white flex items-center gap-2 hover:from-indigo-500 hover:to-cyan-500 transition-all w-fit">
          <Plus className="w-4 h-4" />
          Create Automation
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Automations", value: "4", desc: "Running" },
          { label: "Total Runs", value: "1,546", desc: "This month" },
          { label: "Time Saved", value: "127h", desc: "This month" },
          { label: "Success Rate", value: "99.2%", desc: "Last 30 days" },
        ].map((stat) => (
          <div key={stat.label} className="p-4 rounded-2xl glass border border-white/5">
            <p className="text-xs text-white/30">{stat.label}</p>
            <p className="text-xl font-bold text-white mt-1">{stat.value}</p>
            <p className="text-[10px] text-white/20 mt-0.5">{stat.desc}</p>
          </div>
        ))}
      </div>

      {/* Automation list */}
      <div className="space-y-3">
        {automations.map((auto, index) => (
          <motion.div
            key={auto.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="p-5 rounded-2xl glass border border-white/5 hover:border-white/10 transition-all group cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                auto.status === "active" ? "bg-indigo-500/10" : "bg-white/5"
              }`}>
                <auto.icon className={`w-5 h-5 ${
                  auto.status === "active" ? "text-indigo-400" : "text-white/30"
                }`} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-semibold text-white">{auto.name}</h3>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                    auto.status === "active"
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-white/5 text-white/30"
                  }`}>
                    {auto.status}
                  </span>
                </div>
                <p className="text-xs text-white/40 mb-3">{auto.description}</p>

                <div className="flex flex-wrap items-center gap-4 text-[10px] text-white/20">
                  <span className="flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    Trigger: {auto.trigger}
                  </span>
                  <span>→</span>
                  <span className="flex items-center gap-1">
                    <ChevronRight className="w-3 h-3" />
                    Action: {auto.action}
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex flex-col items-end gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-white/30">{auto.runs} runs</span>
                  <button className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                    auto.status === "active"
                      ? "bg-white/5 hover:bg-white/10 text-emerald-400"
                      : "bg-white/5 hover:bg-white/10 text-white/30"
                  }`}>
                    {auto.status === "active" ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/20 hover:text-white/50 transition-all">
                    <Settings className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-white/15">Last: {auto.lastRun}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
