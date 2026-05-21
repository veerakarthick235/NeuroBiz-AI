"use client";

import { motion } from "framer-motion";
import {
  Users, Mail, Phone, Calendar, MessageCircle, MoreHorizontal,
  Plus, Search, ArrowUpRight,
} from "lucide-react";

const customers = [
  { id: 1, name: "Acme Corporation", contact: "John Smith", email: "john@acme.com", phone: "+1 (555) 012-3456", status: "Active", revenue: "$145,000", lastContact: "2 hours ago", deals: 3 },
  { id: 2, name: "TechVision Inc", contact: "Lisa Wang", email: "lisa@techvision.io", phone: "+1 (555) 234-5678", status: "Active", revenue: "$98,000", lastContact: "5 hours ago", deals: 2 },
  { id: 3, name: "Global Systems", contact: "Robert Chen", email: "r.chen@globalsys.com", phone: "+1 (555) 345-6789", status: "Active", revenue: "$234,000", lastContact: "1 day ago", deals: 5 },
  { id: 4, name: "NextGen Solutions", contact: "Maria Garcia", email: "maria@nextgen.co", phone: "+1 (555) 456-7890", status: "Inactive", revenue: "$67,000", lastContact: "5 days ago", deals: 1 },
  { id: 5, name: "DataStream AI", contact: "Alex Johnson", email: "alex@datastream.ai", phone: "+1 (555) 567-8901", status: "Active", revenue: "$178,000", lastContact: "3 days ago", deals: 4 },
  { id: 6, name: "Quantum Labs", contact: "David Kim", email: "david@quantumlabs.tech", phone: "+1 (555) 678-9012", status: "Active", revenue: "$312,000", lastContact: "1 hour ago", deals: 6 },
];

export default function CRMPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-400" />
            CRM
          </h1>
          <p className="text-sm text-white/40 mt-1">Manage your customers and relationships</p>
        </div>
        <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-sm font-semibold text-white flex items-center gap-2 hover:from-indigo-500 hover:to-cyan-500 transition-all w-fit">
          <Plus className="w-4 h-4" />
          Add Customer
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Customers", value: "2,847", change: "+124 this month" },
          { label: "Active", value: "2,645", change: "93% of total" },
          { label: "At Risk", value: "142", change: "Needs attention" },
          { label: "Lifetime Value", value: "$1.2M", change: "+18% YoY" },
        ].map((stat) => (
          <div key={stat.label} className="p-4 rounded-2xl glass border border-white/5">
            <p className="text-xs text-white/30">{stat.label}</p>
            <p className="text-xl font-bold text-white mt-1">{stat.value}</p>
            <p className="text-[10px] text-white/20 mt-0.5">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Customer list */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl glass border border-white/5 overflow-hidden"
      >
        <div className="p-4 border-b border-white/5 flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
            <input
              type="text"
              placeholder="Search customers..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition-all"
            />
          </div>
        </div>

        <div className="divide-y divide-white/[0.03]">
          {customers.map((customer, index) => (
            <motion.div
              key={customer.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center text-sm font-bold text-indigo-400 shrink-0">
                  {customer.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-white">{customer.name}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                      customer.status === "Active" ? "bg-emerald-500/15 text-emerald-400" : "bg-white/5 text-white/30"
                    }`}>
                      {customer.status}
                    </span>
                  </div>
                  <p className="text-xs text-white/30 mt-0.5">{customer.contact} · {customer.email}</p>
                </div>
                <div className="hidden md:block text-right">
                  <p className="text-sm font-semibold text-white">{customer.revenue}</p>
                  <p className="text-[10px] text-white/30">{customer.deals} deals</p>
                </div>
                <div className="hidden lg:block text-right">
                  <p className="text-xs text-white/30">{customer.lastContact}</p>
                </div>
                <div className="flex gap-1">
                  <button className="w-7 h-7 rounded-lg hover:bg-white/5 flex items-center justify-center text-white/20 hover:text-white/50 transition-all">
                    <Mail className="w-3.5 h-3.5" />
                  </button>
                  <button className="w-7 h-7 rounded-lg hover:bg-white/5 flex items-center justify-center text-white/20 hover:text-white/50 transition-all">
                    <Phone className="w-3.5 h-3.5" />
                  </button>
                  <button className="w-7 h-7 rounded-lg hover:bg-white/5 flex items-center justify-center text-white/20 hover:text-white/50 transition-all">
                    <MessageCircle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
