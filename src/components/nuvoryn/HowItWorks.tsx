import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  {
    icon: "/icon-connect-goals.svg",
    title: "Connect & Set Your Goals",
    desc: "Tell Nuvoryn your tasks, files, or projects and set your goals in seconds.",
    image: "/connect-and-set-your-goals.svg",
    imageAlt: "Connect systems",
  },
  {
    icon: "/icon-data-indexing.svg",
    title: "Data Indexing & Mapping",
    desc: "Securely sync your systems. Nuvoryn builds an intelligent context map.",
    image: "/data-indexing-and-mapping.svg",
    imageAlt: "Data indexing",
  },
  {
    icon: "/icon-smart-intelligence.svg",
    title: "Smart intelligence Assists & Automates",
    desc: "Nuvoryn analyzes your workflow, automates tasks, and delivers smart results.",
    image: "/smart-intelligence-assists.svg",
    imageAlt: "AI automation",
  },
  {
    icon: "/icon-deploy-agents.svg",
    title: "Deploy Autonomous Agents",
    desc: "Assign complex operations to dedicated smart agents that work silently in the background.",
    image: "/deploy-autonomous-agents.svg",
    imageAlt: "Autonomous agents",
  },
  {
    icon: "/icon-review-control.svg",
    title: "Review, Control & Improve",
    desc: "Stay in control. Customize OS, review results, and fine tune performance.",
    image: "/review-control-improve.svg",
    imageAlt: "Review and control dashboard",
  },
];

// Calculate a curve offset for the 5 items (bulging to the right, deeper curve)
// Item 0: 0px, Item 1: 30px, Item 2: 40px, Item 3: 30px, Item 4: 0px
const getCurveOffset = (index: number) => {
  const offsets = [0, 30, 45, 30, 0];
  return offsets[index];
};

export function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="how" className="py-16 md:py-20 overflow-hidden" style={{ background: "#163832" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        
        {/* ── Top: Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8EB69B] font-sub mb-3">How it works</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Get Started In <span className="text-gradient">Minutes.</span>
          </h2>
        </motion.div>

        {/* ── Bottom Row: Image + Steps ── */}
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-12">
          
          {/* ── Left: Dynamic Image ── */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 flex flex-col lg:sticky lg:top-32"
          >
            <div className="relative max-w-md mx-auto lg:mx-0 w-full mt-8">
              {/* Decorative background glow behind image */}
              <div className="absolute inset-0 bg-[#A3E635]/10 blur-3xl rounded-full translate-y-10 scale-90 pointer-events-none" />
              
              <div className="relative z-10 w-full rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.3)]" style={{ border: '1px solid rgba(163,230,53,0.2)' }}>
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={activeIndex}
                    src={steps[activeIndex].image}
                    alt={steps[activeIndex].imageAlt}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-auto block"
                  />
                </AnimatePresence>
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-[#0B2B26]/20 mix-blend-multiply pointer-events-none" />
                <div className="absolute inset-0 bg-[#A3E635]/5 mix-blend-overlay pointer-events-none" />
              </div>
            </div>
          </motion.div>

          {/* ── Right Side: Curved Timeline Steps ── */}
          <div className="w-full lg:w-1/2 relative py-2 pl-4 sm:pl-6">
            
            {/* Background SVG Curve - Bulging to the right ')' */}
            <svg 
              className="absolute left-[38px] sm:left-[44px] top-8 bottom-8 w-16 sm:w-24 h-[calc(100%-64px)] pointer-events-none z-0" 
              preserveAspectRatio="none" 
              viewBox="0 0 100 100"
            >
              <path 
                d="M 0 0 Q 100 50 0 100" 
                fill="none" 
                stroke="rgba(142,182,155,0.25)" 
                strokeWidth="2" 
                strokeDasharray="6 6" 
                vectorEffect="non-scaling-stroke" 
              />
            </svg>

            <div className="space-y-4 sm:space-y-6 relative z-10">
              {steps.map((step, i) => {
                const isActive = activeIndex === i;
                const offset = getCurveOffset(i);
                
                return (
                  <motion.button 
                    key={step.title}
                    onClick={() => setActiveIndex(i)}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="w-full flex items-center text-left group cursor-pointer"
                  >
                    {/* Icon Circle (positioned to follow the curve rightward) */}
                    <div className="relative w-24 flex-shrink-0 flex justify-start">
                      <div 
                        className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-400 z-10 relative"
                        style={{ 
                          background: isActive ? '#A3E635' : '#1e5246', 
                          border: isActive ? '2px solid #A3E635' : '2px solid rgba(142,182,155,0.4)',
                          color: isActive ? '#051F20' : '#8EB69B',
                          boxShadow: isActive ? '0 0 20px rgba(163,230,53,0.3)' : 'none',
                          transform: `translateX(${offset}px) scale(${isActive ? 1.1 : 1})`,
                          zIndex: 20
                        }}
                      >
                        <img src={step.icon} alt={step.title} className="w-9 h-9 sm:w-10 sm:h-10 object-contain" />
                      </div>
                    </div>

                    {/* Text Content */}
                    <div 
                      className="flex-1 transition-all duration-300 rounded-2xl p-3 sm:p-5"
                      style={{ 
                        background: isActive ? 'rgba(163,230,53,0.05)' : 'transparent',
                        border: isActive ? '1px solid rgba(163,230,53,0.1)' : '1px solid transparent',
                        transform: `translateX(${offset * 0.4}px)`
                      }}
                    >
                      <h3 
                        className="text-[17px] sm:text-[20px] font-semibold mb-1 transition-colors duration-300"
                        style={{ color: isActive ? '#A3E635' : '#ffffff' }}
                      >
                        {step.title}
                      </h3>
                      <p 
                        className="font-sub text-sm sm:text-sm leading-relaxed max-w-sm transition-colors duration-300"
                        style={{ color: isActive ? 'rgba(217,229,221,0.85)' : 'rgba(217,229,221,0.6)' }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
            
          </div>
          
        </div>
      </div>
    </section>
  );
}
