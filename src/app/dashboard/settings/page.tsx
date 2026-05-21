"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings, User, Bell, Shield, Palette, Globe, Key,
  Save, CreditCard, Building2, Mail,
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "api", label: "API Keys", icon: Key },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-indigo-400" />
          Settings
        </h1>
        <p className="text-sm text-white/40 mt-1">Manage your account and preferences</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl bg-white/5 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-white/10 text-white"
                : "text-white/40 hover:text-white/60"
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profile tab */}
      {activeTab === "profile" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl glass border border-white/5">
            <h3 className="text-sm font-semibold text-white mb-5">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-white/40 mb-1.5">Full Name</label>
                <input
                  type="text"
                  defaultValue="Demo User"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">Email</label>
                <input
                  type="email"
                  defaultValue="demo@neurobiz.ai"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">Company</label>
                <input
                  type="text"
                  defaultValue="NeuroBiz AI"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">Role</label>
                <input
                  type="text"
                  defaultValue="Administrator"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all"
                />
              </div>
            </div>
            <button className="mt-5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-sm font-medium text-white flex items-center gap-2 hover:from-indigo-500 hover:to-cyan-500 transition-all">
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </motion.div>
      )}

      {/* Notifications tab */}
      {activeTab === "notifications" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl glass border border-white/5"
        >
          <h3 className="text-sm font-semibold text-white mb-5">Notification Preferences</h3>
          <div className="space-y-4">
            {[
              { label: "Email notifications", desc: "Receive email for important updates", enabled: true },
              { label: "Push notifications", desc: "Browser push notifications", enabled: true },
              { label: "Lead alerts", desc: "Notify when high-score leads are detected", enabled: true },
              { label: "Weekly digest", desc: "Weekly performance summary email", enabled: false },
              { label: "AI insights", desc: "Real-time AI recommendation alerts", enabled: true },
              { label: "Marketing emails", desc: "Product updates and tips", enabled: false },
            ].map((pref) => (
              <div key={pref.label} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.02] transition-colors">
                <div>
                  <p className="text-sm text-white">{pref.label}</p>
                  <p className="text-xs text-white/30">{pref.desc}</p>
                </div>
                <button
                  className={`w-11 h-6 rounded-full transition-all relative ${
                    pref.enabled ? "bg-indigo-500" : "bg-white/10"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all ${
                    pref.enabled ? "left-[22px]" : "left-0.5"
                  }`} />
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Security tab */}
      {activeTab === "security" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="p-6 rounded-2xl glass border border-white/5">
            <h3 className="text-sm font-semibold text-white mb-5">Change Password</h3>
            <div className="space-y-4 max-w-md">
              <div>
                <label className="block text-xs text-white/40 mb-1.5">Current Password</label>
                <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all" />
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">New Password</label>
                <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all" />
              </div>
              <button className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium text-white border border-white/10 flex items-center gap-2 transition-all">
                <Shield className="w-4 h-4" />
                Update Password
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl glass border border-white/5">
            <h3 className="text-sm font-semibold text-white mb-3">Two-Factor Authentication</h3>
            <p className="text-xs text-white/40 mb-4">Add an extra layer of security to your account</p>
            <button className="px-5 py-2.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/15 text-sm font-medium text-indigo-400 border border-indigo-500/20 transition-all">
              Enable 2FA
            </button>
          </div>
        </motion.div>
      )}

      {/* Billing tab */}
      {activeTab === "billing" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl glass border border-white/5"
        >
          <h3 className="text-sm font-semibold text-white mb-5">Current Plan</h3>
          <div className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/20 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Pro Plan</p>
                <p className="text-xs text-white/40">$79/month (billed annually)</p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-400 font-medium">Active</span>
            </div>
          </div>
          <button className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium text-white border border-white/10 transition-all">
            Manage Subscription
          </button>
        </motion.div>
      )}

      {/* API Keys tab */}
      {activeTab === "api" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl glass border border-white/5"
        >
          <h3 className="text-sm font-semibold text-white mb-5">API Keys</h3>
          <div className="space-y-3 mb-5">
            <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div>
                <p className="text-sm font-mono text-white">nb_live_sk_...7x4f</p>
                <p className="text-[10px] text-white/30">Created May 1, 2026 · Last used 2 hours ago</p>
              </div>
              <button className="text-xs text-rose-400 hover:text-rose-300 transition-colors">Revoke</button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div>
                <p className="text-sm font-mono text-white">nb_test_sk_...9k2m</p>
                <p className="text-[10px] text-white/30">Created Apr 15, 2026 · Last used 5 days ago</p>
              </div>
              <button className="text-xs text-rose-400 hover:text-rose-300 transition-colors">Revoke</button>
            </div>
          </div>
          <button className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium text-white border border-white/10 flex items-center gap-2 transition-all">
            <Key className="w-4 h-4" />
            Generate New Key
          </button>
        </motion.div>
      )}
    </div>
  );
}
