import { motion } from "framer-motion";
import { ArrowRight, Bot, BrainCircuit, Cpu, Database, ShieldCheck, Sparkles, Workflow, Zap } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Footer } from "@/components/nuvoryn/Footer";
import { Nav } from "@/components/nuvoryn/Nav";

const pillars = [
  {
    title: "Orchestrate work across teams",
    description:
      "Turn scattered requests into guided AI workflows that are easy to launch and simple to govern.",
    icon: Workflow,
  },
  {
    title: "Give every operator a copilot",
    description:
      "Support sales, support, and product teams with AI assistants that understand context, history, and intent.",
    icon: Bot,
  },
  {
    title: "Operate with confidence",
    description:
      "Keep every decision inside approved boundaries with resilient guardrails and transparent oversight.",
    icon: ShieldCheck,
  },
];

const workflowSteps = [
  {
    title: "Capture the signal",
    description: "Bring in customer conversations, product updates, and internal knowledge without slowing teams down.",
  },
  {
    title: "Route the work",
    description: "Delegate tasks to specialist agents that can reason, summarize, and follow through on the next step.",
  },
  {
    title: "Act with context",
    description: "Use live data and shared memory so each action is informed by what matters right now.",
  },
  {
    title: "Scale safely",
    description: "Monitor outcomes, enforce boundaries, and keep every deployment aligned to your operating playbook.",
  },
];

const foundationPills = [
  "Autonomous agent orchestration",
  "Secure-by-default governance",
  "High-speed inference",
  "GPU-accelerated data ingestion",
];

export function ProductPage() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#051F20" }}>
      <Nav
        compact
        actionButton={{ label: "Launch app", href: "https://app.nuvoryn.one" }}
      />

      <main className="pt-28 md:pt-32">
        <section className="relative overflow-hidden px-6 pb-24 pt-16 md:pt-24 lg:px-10">
          <div
            className="absolute inset-x-0 top-0 h-[460px] opacity-40"
            style={{
              background: "radial-gradient(circle at top center, rgba(142,182,155,0.28), transparent 70%)",
            }}
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#8EB69B]/30 bg-[#8EB69B]/10 px-4 py-2 text-sm font-medium text-[#DAF1DE]">
                <Sparkles size={16} className="text-[#8EB69B]" />
                Nuvoryn OS · the operating layer for AI-native teams
              </div>

              <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Turn complex work into a <span className="text-gradient">living AI workflow</span>.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#D9E5DD]/80">
                Nuvoryn OS helps ambitious companies move from isolated prompts to coordinated operations. It combines copilots, intelligence agents, secure governance, and connected data so teams can act faster without sacrificing control.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://app.nuvoryn.one"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold"
                >
                  Launch the live product <ArrowRight size={18} />
                </a>
                <Link to="/" className="btn-ghost rounded-full px-6 py-3 font-semibold">
                  Explore the homepage
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#D9E5DD]/70">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#8EB69B]" />
                  Secure-by-default operations
                </div>
                <div className="flex items-center gap-2">
                  <BrainCircuit size={16} className="text-[#8EB69B]" />
                  Agent-first execution
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={16} className="text-[#8EB69B]" />
                  Built for speed
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="glass-card glow-primary rounded-[2rem] p-6 sm:p-8"
            >
              <div className="rounded-[1.5rem] border border-white/10 bg-[#041615]/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-[#8EB69B]">Operations view</p>
                    <h2 className="mt-1 text-2xl font-semibold text-white">AI that keeps momentum</h2>
                  </div>
                  <div className="rounded-full bg-[#8EB69B]/15 px-3 py-1 text-xs font-semibold text-[#DAF1DE]">
                    Live
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  <div className="rounded-2xl border border-white/10 bg-[#0B2B26]/80 p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-[#8EB69B]/15 p-2">
                        <Workflow size={18} className="text-[#8EB69B]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Workflow orchestration</p>
                        <p className="text-sm text-[#D9E5DD]/70">Coordinate multi-step tasks across your tools and teams.</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0B2B26]/80 p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-[#8EB69B]/15 p-2">
                        <Database size={18} className="text-[#8EB69B]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Connected context</p>
                        <p className="text-sm text-[#D9E5DD]/70">Turn fragmented knowledge into a usable operational layer.</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0B2B26]/80 p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-[#8EB69B]/15 p-2">
                        <Cpu size={18} className="text-[#8EB69B]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Engineered for scale</p>
                        <p className="text-sm text-[#D9E5DD]/70">Respond quickly while keeping every experience reliable.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#8EB69B]">Why teams choose it</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Built to feel like a force multiplier for every team that works in motion.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="glass-card rounded-[1.75rem] p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8EB69B]/15">
                    <Icon size={20} className="text-[#8EB69B]" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#D9E5DD]/75">{pillar.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
          <div className="grid gap-8 rounded-[2rem] border border-[#8EB69B]/15 bg-[#0B2B26]/70 p-8 lg:grid-cols-[0.95fr_1.05fr] lg:p-10">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#8EB69B]">From idea to execution</p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                A calmer operating model for teams that need speed without chaos.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#D9E5DD]/75">
                Nuvoryn OS turns everyday work into a reliable AI loop: capture the request, route it through expert agents, act with context, and scale the process with confidence.
              </p>
            </div>

            <div className="space-y-4">
              {workflowSteps.map((step, index) => (
                <div key={step.title} className="rounded-2xl border border-white/10 bg-[#051F20]/70 p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8EB69B]/15 text-sm font-semibold text-[#8EB69B]">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#D9E5DD]/75">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
          <div className="glass-card rounded-[2rem] p-8 lg:p-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.3em] text-[#8EB69B]">Platform foundations</p>
                <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                  Engineered for enterprise-grade performance without making the experience feel technical.
                </h2>
              </div>
              <a
                href="https://app.nuvoryn.one"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#8EB69B]/25 bg-[#8EB69B]/10 px-5 py-3 text-sm font-semibold text-[#DAF1DE]"
              >
                Open the product <ArrowRight size={16} />
              </a>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-[#051F20]/70 p-6">
                <h3 className="text-xl font-semibold text-white">Secure by design</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D9E5DD]/75">
                  Get the benefits of autonomous AI without losing control. Nuvoryn OS keeps every workflow aligned to clear boundaries, review points, and policy-driven behavior.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-[#051F20]/70 p-6">
                <h3 className="text-xl font-semibold text-white">Fast enough for live operations</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D9E5DD]/75">
                  From rapid inference to high-throughput data handling, the platform is set up to support teams that need fast, trustworthy responses in real time.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {foundationPills.map((pill) => (
                <span key={pill} className="rounded-full border border-[#8EB69B]/20 bg-[#8EB69B]/10 px-4 py-2 text-sm text-[#DAF1DE]">
                  {pill}
                </span>
              ))}
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-[#8EB69B]/20 bg-[#051F20]/70 p-6 text-sm leading-relaxed text-[#D9E5DD]/75">
              The platform is built around modern AI infrastructure choices such as NVIDIA NeMo Agent Toolkit for coordinated agents, NVIDIA NeMo Guardrails for policy enforcement, NVIDIA NIM for fast deployment, and NVIDIA RAPIDS with cuDF for accelerated data processing.
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-10">
          <div className="rounded-[2rem] border border-[#8EB69B]/15 bg-[#0B2B26]/80 p-8 text-center lg:p-12">
            <p className="text-sm uppercase tracking-[0.3em] text-[#8EB69B]">Ready to see it in action?</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Bring your next workflow into a product experience built for real teams.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#D9E5DD]/75">
              Open the live workspace, explore the product experience, or connect with the Nuvoryn team to shape a rollout that fits your organization.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="https://app.nuvoryn.one"
                target="_blank"
                rel="noreferrer"
                className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold"
              >
                Open Nuvoryn OS <ArrowRight size={18} />
              </a>
              <Link to="/" className="btn-ghost rounded-full px-6 py-3 font-semibold">
                Back to home
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
