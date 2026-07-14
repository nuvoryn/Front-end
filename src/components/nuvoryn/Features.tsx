import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface Feature {
  icon: string;
  title: string;
  description: string;
  span?: "default" | "wide" | "tall";
}

const spanClasses = {
  default: "col-span-1 row-span-1",
  wide: "col-span-1 md:col-span-2 row-span-1",
  tall: "col-span-1 row-span-1 md:row-span-2",
};

const features: Feature[] = [
  {
    icon: "/icon-lightning-fast.svg",
    title: "Lightning Fast",
    description: "Built on edge infrastructure for sub-50ms response times globally. No cold starts, no loading spinners.",
    span: "wide",
  },
  {
    icon: "/icon-secure-default.svg",
    title: "Secure by Default",
    description: "End-to-end encryption, SOC 2 certified, and automatic vulnerability scanning on every deploy.",
  },
  {
    icon: "/icon-composable-architecture.svg",
    title: "Composable Architecture",
    description: "Mix and match modules to build exactly what you need. Every piece works independently or together.",
  },
  {
    icon: "/icon-seamless-integrations.svg",
    title: "Seamless Integrations",
    description: "Connect with your favorite tools via our extensive API and pre-built webhook connectors.",
  },
  {
    icon: "/icon-realtime-analytics.svg",
    title: "Real-time Analytics",
    description: "Track performance, user behavior, and business metrics in a single unified dashboard.",
  },
  {
    icon: "/icon-global-cdn.svg",
    title: "Global CDN",
    description: "Automatically deployed to 200+ edge locations. Your users get fast experiences everywhere.",
  },
  {
    icon: "/icon-ai-workflows.svg",
    title: "AI-Powered Workflows",
    description: "Built in OS that learns your patterns and automates repetitive tasks so your team can focus on building.",
    span: "wide",
  },
];

export function Features() {
  return (
    <section id="features" className="pt-8 pb-24 md:pt-12 md:pb-32 w-full" style={{ background: "#051F20", scrollMarginTop: '88px' }}>
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8EB69B] font-sub mb-3">
            Features
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Everything you need <br className="hidden sm:block" />
            <span className="text-gradient">in one platform.</span>
          </h2>
          <p className="text-[#D9E5DD]/70 font-sub text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Powerful features to help you build, ship, and scale enterprise orchestration, without the complexity.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            const span = feature.span || "default";

            return (
              <motion.div
                key={feature.title}
                className={cn(
                  "group relative flex flex-col justify-between rounded-3xl p-8 transition-all duration-500 overflow-hidden cursor-default",
                  spanClasses[span],
                  span === "tall" && "min-h-[320px]"
                )}
                style={{
                  background: "rgba(22, 56, 50, 0.4)",
                  border: "1px solid rgba(142,182,155,0.15)",
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.32, 0.72, 0, 1],
                }}
                whileHover={{
                  y: -6,
                  background: "rgba(35, 83, 71, 0.6)",
                  borderColor: "rgba(163,230,53,0.3)",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3), 0 0 30px rgba(163,230,53,0.05)"
                }}
              >
                {/* Subtle Hover Gradient Inside */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
                  style={{ background: "radial-gradient(circle at top right, rgba(163,230,53,0.08), transparent 60%)" }}
                />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div 
                      className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-xl transition-all duration-300 group-hover:scale-110"
                      style={{ 
                        background: "rgba(142,182,155,0.15)",
                        border: "1px solid rgba(163,230,53,0.1)"
                      }}
                    >
                      <img src={feature.icon} alt={feature.title} className="w-10 h-10 object-contain" />
                    </div>

                    <h3 className="text-2xl font-semibold text-white mb-3 tracking-tight group-hover:text-[#A3E635] transition-colors duration-300">
                      {feature.title}
                    </h3>

                    <p className="text-base sm:text-[17px] text-[#D9E5DD]/75 font-sub leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                  
                  {/* Decorative Bottom Line that expands on hover */}
                  <div className="mt-8">
                    <div className="h-[2px] w-0 group-hover:w-full transition-all duration-500 rounded-full" style={{ background: "linear-gradient(90deg, #A3E635, transparent)" }} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
