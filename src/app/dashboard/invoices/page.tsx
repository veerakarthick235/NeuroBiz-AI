"use client";

import { motion } from "framer-motion";
import {
  FileText, Plus, Download, Send, CheckCircle, Clock,
  AlertCircle, Search, MoreHorizontal, DollarSign,
} from "lucide-react";

const invoices = [
  { id: "INV-2026-001", client: "Acme Corporation", amount: "$12,500", status: "paid", date: "2026-05-15", due: "2026-06-15" },
  { id: "INV-2026-002", client: "TechVision Inc", amount: "$8,400", status: "paid", date: "2026-05-12", due: "2026-06-12" },
  { id: "INV-2026-003", client: "Global Systems", amount: "$24,000", status: "pending", date: "2026-05-10", due: "2026-06-10" },
  { id: "INV-2026-004", client: "NextGen Solutions", amount: "$6,200", status: "sent", date: "2026-05-08", due: "2026-06-08" },
  { id: "INV-2026-005", client: "DataStream AI", amount: "$15,800", status: "overdue", date: "2026-04-20", due: "2026-05-20" },
  { id: "INV-2026-006", client: "Quantum Labs", amount: "$32,000", status: "draft", date: "2026-05-18", due: "2026-06-18" },
  { id: "INV-2026-007", client: "CloudPeak", amount: "$4,800", status: "paid", date: "2026-05-05", due: "2026-06-05" },
];

const statusConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  paid: { icon: CheckCircle, color: "text-emerald-400", bg: "bg-emerald-500/15" },
  pending: { icon: Clock, color: "text-amber-400", bg: "bg-amber-500/15" },
  sent: { icon: Send, color: "text-cyan-400", bg: "bg-cyan-500/15" },
  overdue: { icon: AlertCircle, color: "text-rose-400", bg: "bg-rose-500/15" },
  draft: { icon: FileText, color: "text-white/30", bg: "bg-white/5" },
};

export default function InvoicesPage() {
  const totalPaid = invoices.filter((i) => i.status === "paid").reduce((sum, i) => sum + parseInt(i.amount.replace(/[\$,]/g, "")), 0);
  const totalPending = invoices.filter((i) => i.status === "pending" || i.status === "sent").reduce((sum, i) => sum + parseInt(i.amount.replace(/[\$,]/g, "")), 0);
  const totalOverdue = invoices.filter((i) => i.status === "overdue").reduce((sum, i) => sum + parseInt(i.amount.replace(/[\$,]/g, "")), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-indigo-400" />
            Invoices
          </h1>
          <p className="text-sm text-white/40 mt-1">Manage billing and invoices</p>
        </div>
        <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-sm font-semibold text-white flex items-center gap-2 hover:from-indigo-500 hover:to-cyan-500 transition-all w-fit">
          <Plus className="w-4 h-4" />
          New Invoice
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl glass border border-emerald-500/10">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-white/40">Paid</span>
          </div>
          <p className="text-2xl font-bold text-white">${totalPaid.toLocaleString()}</p>
        </div>
        <div className="p-5 rounded-2xl glass border border-amber-500/10">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="text-xs text-white/40">Pending</span>
          </div>
          <p className="text-2xl font-bold text-white">${totalPending.toLocaleString()}</p>
        </div>
        <div className="p-5 rounded-2xl glass border border-rose-500/10">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-rose-400" />
            <span className="text-xs text-white/40">Overdue</span>
          </div>
          <p className="text-2xl font-bold text-white">${totalOverdue.toLocaleString()}</p>
        </div>
      </div>

      {/* Invoice table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl glass border border-white/5 overflow-hidden"
      >
        <div className="p-4 border-b border-white/5">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
            <input
              type="text"
              placeholder="Search invoices..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider">Invoice</th>
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider">Client</th>
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider">Amount</th>
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider">Status</th>
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider hidden md:table-cell">Date</th>
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider hidden lg:table-cell">Due</th>
                <th className="p-4 w-10" />
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice, index) => {
                const status = statusConfig[invoice.status];
                const StatusIcon = status.icon;
                return (
                  <motion.tr
                    key={invoice.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.03 }}
                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors cursor-pointer"
                  >
                    <td className="p-4">
                      <span className="text-sm font-mono text-indigo-400">{invoice.id}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-white">{invoice.client}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm font-semibold text-white">{invoice.amount}</span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${status.bg} ${status.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {invoice.status}
                      </span>
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <span className="text-xs text-white/30">{invoice.date}</span>
                    </td>
                    <td className="p-4 hidden lg:table-cell">
                      <span className="text-xs text-white/30">{invoice.due}</span>
                    </td>
                    <td className="p-4">
                      <button className="w-7 h-7 rounded-lg hover:bg-white/5 flex items-center justify-center text-white/20 hover:text-white/50 transition-all">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
