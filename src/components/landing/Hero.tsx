"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Play, Zap } from "lucide-react";
import { TRUST_BADGES } from "@/lib/data";

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: Array<{
      x: number; y: number; vx: number; vy: number; size: number; opacity: number; hue: number;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        hue: Math.random() > 0.5 ? 240 : 180, // indigo or cyan
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 65%, ${p.opacity})`;
        ctx.fill();
      });

      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `hsla(240, 60%, 60%, ${0.08 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#050510]" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[128px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-cyan-600/10 blur-[128px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-purple-600/8 blur-[100px] animate-pulse-glow" style={{ animationDelay: "3s" }} />

      {/* Grid */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Particles */}
      <ParticleField />

      {/* Radial fade */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050510_75%)]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-indigo-500/20 mb-8"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-xs font-medium text-indigo-300 tracking-wide">
              Powered by GPT-4 & Advanced ML
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] max-w-5xl mx-auto"
          >
            <span className="text-white">The AI-Powered</span>
            <br />
            <span className="gradient-text-hero">Business Operating</span>
            <br />
            <span className="text-white">System</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed"
          >
            CRM, analytics, WhatsApp automation, AI chatbot, website builder, and
            smart dashboards — unified into one futuristic platform that thinks for your business.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/register"
              className="group relative w-full sm:w-auto px-8 py-4 text-sm font-semibold text-white rounded-2xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-cyan-600 to-purple-600 animate-gradient" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-500 blur-xl scale-110" />
              <span className="relative flex items-center justify-center gap-2">
                <Zap className="w-4 h-4" />
                Start Free Trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <button className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium text-white/70 hover:text-white rounded-2xl glass hover:border-white/20 transition-all">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/15 transition-colors">
                <Play className="w-3.5 h-3.5 text-white ml-0.5" />
              </div>
              Watch Demo
            </button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-16 pt-8 border-t border-white/5"
          >
            <p className="text-xs text-white/30 uppercase tracking-widest mb-6">
              Trusted by innovative companies
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {TRUST_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="text-sm font-semibold text-white/20 hover:text-white/40 transition-colors tracking-wide"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Dashboard preview */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20 relative mx-auto max-w-5xl"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 via-cyan-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
            <div className="relative glass rounded-2xl overflow-hidden border border-white/10 shadow-premium-lg">
              {/* Mock browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-black/20">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/60" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                </div>
                <div className="flex-1 mx-2 px-3 py-1 rounded-lg bg-white/5 text-xs text-white/30 text-center">
                  app.neurobiz.ai/dashboard
                </div>
              </div>
              {/* Dashboard mockup content */}
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: "Revenue", value: "$284.5K", change: "+12.5%", color: "emerald" },
                    { label: "Customers", value: "2,847", change: "+8.3%", color: "cyan" },
                    { label: "Conversion", value: "24.8%", change: "+3.2%", color: "indigo" },
                    { label: "Growth", value: "18.6%", change: "+5.1%", color: "purple" },
                  ].map((metric) => (
                    <div key={metric.label} className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[10px] text-white/40 uppercase tracking-wider">{metric.label}</p>
                      <p className="mt-1 text-lg font-bold text-white">{metric.value}</p>
                      <p className={`text-xs text-${metric.color}-400`}>{metric.change}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2 h-40 rounded-xl bg-white/[0.03] border border-white/5 p-4">
                    <p className="text-xs text-white/40 mb-2">Revenue Trend</p>
                    <div className="flex items-end gap-1 h-24">
                      {[40, 55, 45, 60, 75, 65, 80, 85, 70, 90, 95, 100].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-indigo-500/40 to-cyan-500/40" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                  <div className="h-40 rounded-xl bg-white/[0.03] border border-white/5 p-4">
                    <p className="text-xs text-white/40 mb-2">AI Insights</p>
                    <div className="space-y-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                          <div className="flex-1 h-2 rounded bg-white/5" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050510] to-transparent" />
    </section>
  );
}
