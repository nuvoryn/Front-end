import { motion } from "framer-motion";
import { Sparkles, Shield, Cpu, Zap, ArrowRight, Activity, TrendingUp, Bot, Workflow } from "lucide-react";

const badges = [
  { icon: Shield, label: "Enterprise Ready" },
  { icon: Sparkles, label: "AI Powered" },
  { icon: Shield, label: "Secure Platform" },
  { icon: Cpu, label: "Powered by NVIDIA SDK" },
];

export function Hero() {
  return (
    <section id="home" className="relative pt-32 md:pt-40 pb-24 md:pb-32 overflow-hidden" style={{ background: "#051F20", scrollMarginTop: '88px' }}>
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full opacity-40 pointer-events-none"
        style={{ background: "radial-gradient(closest-side, rgba(142,182,155,0.35), transparent)" }} />
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: "linear-gradient(rgba(218,241,222,1) 1px, transparent 1px), linear-gradient(90deg, rgba(218,241,222,1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium font-sub"
            style={{ background: "rgba(142,182,155,0.1)", border: "1px solid rgba(142,182,155,0.3)", color: "#DAF1DE" }}>
            <Sparkles size={14} className="text-[#8EB69B]" />
            Enterprise Generative AI Platform
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
            The Enterprise <span className="text-gradient">Generative AI</span> Platform for Scalable Intelligence Creation
          </h1>

          <p className="mt-6 text-base md:text-lg text-[#D9E5DD]/80 max-w-xl leading-relaxed font-sub">
            Nuvoryn unifies content generation, workflow automation, and autonomous AI agents into one enterprise-grade operating system — engineered to transform how modern businesses create, decide, and scale.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn-primary rounded-full px-6 py-3 font-semibold inline-flex items-center gap-2">
              Get Started <ArrowRight size={18} />
            </button>
            <button className="btn-ghost rounded-full px-6 py-3 font-semibold">Request Demo</button>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {badges.map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-xs text-[#D9E5DD]/70 font-sub">
                <b.icon size={14} className="text-[#8EB69B]" />
                {b.label}
              </div>
            ))}
          </div>
        </motion.div>

        <HeroDashboard />
      </div>
    </section>
  );
}

function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative"
    >
      <div className="relative rounded-3xl p-6 glass-card glow-primary">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-xs text-[#D9E5DD]/60 font-sub">AI Operations</div>
            <div className="text-white font-semibold">Nuvoryn Console</div>
          </div>
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#8EB69B]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#DAF1DE]/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <StatCard icon={Activity} label="Active Agents" value="248" trend="+12%" />
          <StatCard icon={TrendingUp} label="Generations" value="8.4M" trend="+34%" />
        </div>

        <div className="mt-4 rounded-xl p-4" style={{ background: "rgba(5,31,32,0.6)", border: "1px solid rgba(218,241,222,0.06)" }}>
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-white font-medium">Workflow Throughput</div>
            <div className="text-xs text-[#8EB69B]">Last 7 days</div>
          </div>
          <div className="flex items-end gap-1.5 h-24">
            {[38, 55, 42, 68, 58, 82, 74].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.08 }}
                className="flex-1 rounded-t-md"
                style={{ background: "linear-gradient(to top, #8EB69B, #DAF1DE)" }}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-xl p-3" style={{ background: "rgba(5,31,32,0.6)", border: "1px solid rgba(218,241,222,0.06)" }}>
          <div className="h-9 w-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(142,182,155,0.15)" }}>
            <Bot size={18} className="text-[#8EB69B]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm text-white truncate">Sales Copilot deployed to production</div>
            <div className="text-xs text-[#D9E5DD]/60 font-sub">2 minutes ago</div>
          </div>
          <span className="text-xs px-2 py-1 rounded-md text-[#8EB69B] bg-[#8EB69B]/10">Live</span>
        </div>
      </div>

      {/* Floating cards */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 -left-6 rounded-2xl p-4 glass-card hidden sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(142,182,155,0.2)" }}>
            <Workflow size={18} className="text-[#8EB69B]" />
          </div>
          <div>
            <div className="text-xs text-[#D9E5DD]/60 font-sub">Workflows</div>
            <div className="text-sm text-white font-semibold">1,284 active</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute -bottom-6 -right-4 rounded-2xl p-4 glass-card hidden sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(218,241,222,0.15)" }}>
            <Zap size={18} className="text-[#DAF1DE]" />
          </div>
          <div>
            <div className="text-xs text-[#D9E5DD]/60 font-sub">Latency</div>
            <div className="text-sm text-white font-semibold">142ms</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function StatCard({ icon: Icon, label, value, trend }: { icon: typeof Activity; label: string; value: string; trend: string }) {
  return (
    <div className="rounded-xl p-4" style={{ background: "rgba(5,31,32,0.6)", border: "1px solid rgba(218,241,222,0.06)" }}>
      <div className="flex items-center justify-between">
        <Icon size={16} className="text-[#8EB69B]" />
        <span className="text-xs text-[#8EB69B]">{trend}</span>
      </div>
      <div className="mt-3 text-2xl font-bold text-white font-display">{value}</div>
      <div className="text-xs text-[#D9E5DD]/60 font-sub">{label}</div>
    </div>
  );
}
