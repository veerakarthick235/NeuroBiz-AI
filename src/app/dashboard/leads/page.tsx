"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Target, Search, Filter, ArrowUpDown, MoreHorizontal,
  Mail, Phone, Globe, Plus,
} from "lucide-react";
import { LEADS_DATA } from "@/lib/data";

export default function LeadsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"score" | "name" | "value">("score");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const filteredLeads = LEADS_DATA
    .filter((lead) => {
      const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.contact.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let cmp = 0;
      if (sortBy === "score") cmp = a.score - b.score;
      else if (sortBy === "name") cmp = a.name.localeCompare(b.name);
      else cmp = parseInt(a.value.replace(/[\$,]/g, "")) - parseInt(b.value.replace(/[\$,]/g, ""));
      return sortDir === "desc" ? -cmp : cmp;
    });

  const toggleSort = (field: "score" | "name" | "value") => {
    if (sortBy === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortBy(field); setSortDir("desc"); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Target className="w-6 h-6 text-indigo-400" />
            Lead Management
          </h1>
          <p className="text-sm text-white/40 mt-1">{LEADS_DATA.length} total leads in pipeline</p>
        </div>
        <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-sm font-semibold text-white flex items-center gap-2 hover:from-indigo-500 hover:to-cyan-500 transition-all w-fit">
          <Plus className="w-4 h-4" />
          Add Lead
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search leads..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all"
          />
        </div>
        <div className="flex gap-2">
          {["all", "Hot", "Warm", "Cold"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                statusFilter === status
                  ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20"
                  : "bg-white/5 text-white/40 hover:text-white/60 border border-white/5"
              }`}
            >
              {status === "all" ? "All" : status}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl glass border border-white/5 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider">
                  <button onClick={() => toggleSort("score")} className="flex items-center gap-1 hover:text-white/60 transition-colors">
                    Score <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider">
                  <button onClick={() => toggleSort("name")} className="flex items-center gap-1 hover:text-white/60 transition-colors">
                    Company <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider hidden md:table-cell">Contact</th>
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider hidden lg:table-cell">Source</th>
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider">Status</th>
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider">
                  <button onClick={() => toggleSort("value")} className="flex items-center gap-1 hover:text-white/60 transition-colors">
                    Value <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="text-left p-4 text-xs font-medium text-white/30 uppercase tracking-wider hidden lg:table-cell">Last Activity</th>
                <th className="p-4 w-10" />
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead, index) => (
                <motion.tr
                  key={lead.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors cursor-pointer"
                >
                  <td className="p-4">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold ${
                      lead.score >= 90 ? "bg-emerald-500/15 text-emerald-400" :
                      lead.score >= 75 ? "bg-amber-500/15 text-amber-400" :
                      "bg-white/5 text-white/40"
                    }`}>
                      {lead.score}
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-sm font-medium text-white">{lead.name}</p>
                    <p className="text-xs text-white/30 md:hidden">{lead.contact}</p>
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    <p className="text-sm text-white/60">{lead.contact}</p>
                    <p className="text-xs text-white/30">{lead.email}</p>
                  </td>
                  <td className="p-4 hidden lg:table-cell">
                    <span className="text-xs px-2 py-1 rounded-lg bg-white/5 text-white/40">{lead.source}</span>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      lead.status === "Hot" ? "bg-emerald-500/15 text-emerald-400" :
                      lead.status === "Warm" ? "bg-amber-500/15 text-amber-400" :
                      "bg-white/5 text-white/40"
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-semibold text-white">{lead.value}</span>
                  </td>
                  <td className="p-4 hidden lg:table-cell">
                    <span className="text-xs text-white/30">{lead.lastActivity}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-1">
                      <button className="w-7 h-7 rounded-lg hover:bg-white/5 flex items-center justify-center text-white/20 hover:text-white/50 transition-all">
                        <Mail className="w-3.5 h-3.5" />
                      </button>
                      <button className="w-7 h-7 rounded-lg hover:bg-white/5 flex items-center justify-center text-white/20 hover:text-white/50 transition-all">
                        <Phone className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredLeads.length === 0 && (
          <div className="p-12 text-center">
            <Target className="w-10 h-10 text-white/10 mx-auto mb-3" />
            <p className="text-sm text-white/30">No leads match your filters</p>
            <p className="text-xs text-white/20 mt-1">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
