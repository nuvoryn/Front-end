import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BuiltToScaleIcon, WorkflowAutomationIcon, AutonomousAgentsIcon, BusinessProductivityIcon, SystemIntegrationIcon } from "./AboutIcons";

const highlights = [
  {
    icon: BuiltToScaleIcon,
    title: "Built to Scale",
    desc: "Foundation models tuned to your business context.",
    image: "/built-to-scale.svg",
    imageAlt: "Enterprise AI neural network",
  },
  {
    icon: WorkflowAutomationIcon,
    title: "Workflow Automation",
    desc: "Design, deploy, and monitor cross-system automations.",
    image: "/workflow-automation.svg",
    imageAlt: "Workflow automation circuits",
  },
  {
    icon: AutonomousAgentsIcon,
    title: "Autonomous Agents",
    desc: "Execute tasks, decisions, and integrations at scale.",
    image: "/autonomous-agents.svg",
    imageAlt: "Autonomous AI robot agent",
  },
  {
    icon: BusinessProductivityIcon,
    title: "Business Productivity",
    desc: "Compound intelligence across all your teams.",
    image: "/business-productivity.svg",
    imageAlt: "Business productivity analytics dashboard",
  },
  {
    icon: SystemIntegrationIcon,
    title: "System Integration",
    desc: "Connect your CRM, ERP, and cloud infrastructure.",
    image: "/system-integration.svg",
    imageAlt: "System network integration",
  },
];

const stats = [
  { value: "500+", label: "Enterprises Served" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "3x", label: "Faster Deployments" },
];

export function About() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = highlights[activeIndex];

  return (
    <section id="about" className="pt-8 pb-24 md:pt-12 md:pb-32 overflow-hidden" style={{ background: "#0B2B26", scrollMarginTop: '88px' }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* ── Left: Text Content ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 flex-shrink-0"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8EB69B] font-sub">About Nuvoryn</div>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              One System That <span className="text-gradient">Builds for You</span>
            </h2>
            <p className="mt-5 text-[#D9E5DD]/75 text-base md:text-lg font-sub leading-relaxed">
              Nuvoryn brings together generative models, workflow orchestration, and autonomous agents into a single, secure platform — so your teams stop stitching tools together and start building compounding intelligence.
            </p>

            {/* Clickable Feature List */}
            <ul className="mt-10 space-y-2">
              {highlights.map((item, i) => {
                const isActive = activeIndex === i;
                return (
                  <li key={item.title}>
                    <button
                      onClick={() => setActiveIndex(i)}
                      className="w-full text-left flex items-start gap-5 rounded-2xl px-5 py-4 transition-all duration-300 cursor-pointer group"
                      style={{
                        background: isActive ? 'rgba(163,230,53,0.1)' : 'transparent',
                        border: isActive ? '1px solid rgba(163,230,53,0.25)' : '1px solid transparent',
                      }}
                    >
                      {/* Icon */}
                      <div
                        className="flex-shrink-0 mt-0.5 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300"
                        style={{
                          background: isActive ? 'rgba(163,230,53,0.2)' : 'rgba(142,182,155,0.12)',
                        }}
                      >
                        <item.icon
                          size={28}
                          className="transition-transform duration-300 group-hover:scale-110"
                          style={{ color: isActive ? '#A3E635' : '#8EB69B' }}
                        />
                      </div>

                      {/* Text */}
                      <div className="flex-1">
                        <p
                          className="font-bold text-lg transition-colors duration-300"
                          style={{ color: isActive ? '#A3E635' : '#ffffff' }}
                        >
                          {item.title}
                        </p>
                        <p
                          className="mt-1 text-base font-sub transition-colors duration-300"
                          style={{ color: isActive ? 'rgba(217,229,221,0.85)' : 'rgba(217,229,221,0.55)' }}
                        >
                          {item.desc}
                        </p>
                      </div>

                      {/* Active indicator bar */}
                      <div
                        className="flex-shrink-0 self-center w-1 rounded-full transition-all duration-300"
                        style={{
                          height: isActive ? '48px' : '0px',
                          background: '#A3E635',
                          opacity: isActive ? 1 : 0,
                        }}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* ── Right: Swappable Image + Floating Stats ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="w-full lg:w-1/2 relative flex-shrink-0"
          >
            {/* Image wrapper — fixed size, images swap inside */}
            <div className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)] aspect-[4/5]">

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeIndex}
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Active feature label overlay — bottom left */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`label-${activeIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, delay: 0.15 }}
                  className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(5,31,32,0.85)', backdropFilter: 'blur(10px)', border: '1px solid rgba(163,230,53,0.3)' }}
                >
                  <activeItem.icon size={13} style={{ color: '#A3E635' }} />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A3E635]">
                    {activeItem.title}
                  </span>
                </motion.div>
              </AnimatePresence>

              {/* Theme overlays */}
              <div className="absolute inset-0 bg-[#0B2B26]/30 mix-blend-multiply pointer-events-none" />
              <div className="absolute inset-0 bg-[#A3E635]/10 mix-blend-overlay pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2B26]/80 via-transparent to-transparent pointer-events-none" />

              {/* Dot indicators */}
              <div className="absolute bottom-5 right-5 flex items-center gap-1.5">
                {highlights.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: activeIndex === i ? '20px' : '6px',
                      height: '6px',
                      background: activeIndex === i ? '#A3E635' : 'rgba(163,230,53,0.35)',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-8 -left-8 bg-[#051F20]/95 backdrop-blur-xl border border-[#A3E635]/25 rounded-2xl px-6 py-5 shadow-2xl"
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#8EB69B] font-semibold mb-4 font-sub">By the numbers</p>
              <div className="flex items-center gap-6">
                {stats.map((s, i) => (
                  <div key={i} className="text-center">
                    <p className="text-2xl font-bold text-white leading-none">{s.value}</p>
                    <p className="mt-1 text-[10px] text-[#8EB69B] font-sub whitespace-nowrap">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Decorative accent circle */}
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#A3E635]/10 blur-2xl pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
