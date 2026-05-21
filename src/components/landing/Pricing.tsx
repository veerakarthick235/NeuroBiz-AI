"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles, Zap, Building2 } from "lucide-react";
import { PRICING_PLANS } from "@/lib/data";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] rounded-full bg-indigo-600/5 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-xs font-medium text-indigo-300">Simple Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-white">Start free, </span>
            <span className="gradient-text">scale without limits</span>
          </h2>
          <p className="mt-5 text-lg text-white/40">
            14-day free trial on all plans. No credit card required.
          </p>

          {/* Annual / Monthly toggle */}
          <div className="mt-8 inline-flex items-center gap-3 p-1 rounded-full glass">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all ${
                !isAnnual ? "bg-white/10 text-white" : "text-white/40 hover:text-white/60"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-1.5 ${
                isAnnual ? "bg-white/10 text-white" : "text-white/40 hover:text-white/60"
              }`}
            >
              Annual
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400">
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl p-6 lg:p-8 ${
                plan.popular
                  ? "glass border-indigo-500/30 glow-sm"
                  : "card-elevated"
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="px-4 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-600 text-xs font-semibold text-white flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan info */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  {plan.id === "starter" && <Zap className="w-5 h-5 text-cyan-400" />}
                  {plan.id === "pro" && <Sparkles className="w-5 h-5 text-indigo-400" />}
                  {plan.id === "enterprise" && <Building2 className="w-5 h-5 text-purple-400" />}
                  <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                </div>
                <p className="text-sm text-white/40 leading-relaxed">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                {plan.price ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">
                      ${isAnnual ? plan.annualPrice : plan.price}
                    </span>
                    <span className="text-sm text-white/40">/month</span>
                  </div>
                ) : (
                  <div className="text-4xl font-bold text-white">Custom</div>
                )}
                {plan.price && isAnnual && (
                  <p className="text-xs text-white/30 mt-1">
                    Billed annually (${(isAnnual ? plan.annualPrice! : plan.price) * 12}/year)
                  </p>
                )}
              </div>

              {/* CTA */}
              <Link
                href={plan.id === "enterprise" ? "#" : "/register"}
                className={`block w-full py-3 text-sm font-semibold text-center rounded-xl transition-all ${
                  plan.popular
                    ? "bg-gradient-to-r from-indigo-600 to-cyan-600 text-white hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-500/20"
                    : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                {plan.cta}
              </Link>

              {/* Features */}
              <div className="mt-6 pt-6 border-t border-white/5">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                      <span className="text-sm text-white/50">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
