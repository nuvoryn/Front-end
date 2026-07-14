import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users } from "lucide-react";
import TeamShowcase, { type TeamMember } from "@/components/ui/team-showcase";

export function Testimonials() {
  const [hoveredMember, setHoveredMember] = useState<TeamMember | null>(null);

  return (
    <section className="relative w-full overflow-hidden py-12 md:py-20" style={{ background: "#163832" }}>

      {/* Decorative SVG */}
      <div aria-hidden>
        <svg
          className="absolute right-0 bottom-0 opacity-20"
          fill="none"
          height="154"
          viewBox="0 0 460 154"
          width="460"
          xmlns="http://www.w3.org/2000/svg"
          style={{ color: '#8EB69B' }}
        >
          <g clipPath="url(#clip0_494_team)">
            <path
              d="M-87.463 458.432C-102.118 348.092 -77.3418 238.841 -15.0744 188.274C57.4129 129.408 180.708 150.071 351.748 341.128C278.246 -374.233 633.954 380.602 548.123 42.7707"
              stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="40"
            />
          </g>
          <defs>
            <clipPath id="clip0_494_team">
              <rect fill="white" height="154" width="460" />
            </clipPath>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* ── Section Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 flex max-w-5xl flex-col items-center px-6 text-center lg:px-0"
        >
          <div
            className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ background: 'rgba(163,230,53,0.15)', border: '1px solid rgba(163,230,53,0.3)' }}
          >
            <Users size={22} className="text-[#A3E635]" />
          </div>

          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8EB69B] font-sub mb-3">
            Our Team
          </div>

          <h2 className="relative mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Meet the people{" "}
            <span className="text-gradient">behind Nuvoryn</span>.
            <svg
              className="absolute -top-2 -right-8 -z-10 w-16 opacity-30"
              fill="currentColor" height="86" viewBox="0 0 108 86" width="108"
              xmlns="http://www.w3.org/2000/svg" style={{ color: '#A3E635' }}
            >
              <path
                d="M38.8484 16.236L15 43.5793L78.2688 15L18.1218 71L93 34.1172L70.2047 65.2739"
                stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="28"
              />
            </svg>
          </h2>

          <p className="max-w-2xl text-[#D9E5DD]/70 font-sub text-lg">
            A world-class team obsessed with making smart systems feel boringly reliable, in the best way.
          </p>
        </motion.div>

        {/* ── Marquee Team Showcase ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <TeamShowcase onHoverChange={setHoveredMember} />
        </motion.div>

        {/* ── Dynamic Testimonial Quote — hidden until a member is hovered ── */}
        <div className="mx-auto mt-2 max-w-3xl px-6 text-center lg:px-0">
          <AnimatePresence mode="wait">
            {hoveredMember ? (
              <motion.div
                key={hoveredMember.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                {/* Quote icon */}
                <svg className="mx-auto mb-6 opacity-40" width="40" height="32" viewBox="0 0 40 32" fill="none">
                  <path d="M0 32V19.2C0 8.533 6.4 2.133 19.2 0L20.8 2.4C14.4 3.733 11.2 6.933 11.2 12H18.4V32H0ZM21.6 32V19.2C21.6 8.533 28 2.133 40.8 0L42.4 2.4C36 3.733 32.8 6.933 32.8 12H40V32H21.6Z" fill="#A3E635"/>
                </svg>

                {/* Quote text */}
                <div className="mb-8">
                  <p className="font-bold text-lg text-white leading-relaxed md:text-xl mb-3">
                    {hoveredMember.quote.split('?')[0]}?
                  </p>
                  <p className="font-medium text-lg text-[#D9E5DD]/80 leading-relaxed md:text-xl">
                    {hoveredMember.quote.split('? ')[1]}
                  </p>
                </div>

                {/* Avatar + name */}
                <div className="flex flex-col items-center gap-3">
                  <div
                    className="relative h-14 w-14 overflow-hidden rounded-full flex-shrink-0"
                    style={{ border: '2px solid rgba(163,230,53,0.5)', boxShadow: '0 0 20px rgba(163,230,53,0.25)' }}
                  >
                    <img
                      src={hoveredMember.image}
                      alt={hoveredMember.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-[#A3E635]">{hoveredMember.name}</p>
                    <p className="text-[#8EB69B] text-sm font-sub">{hoveredMember.role}</p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="pt-2"
              >
                {/* Subtle hint when nothing is hovered */}
                <div className="flex justify-center items-center gap-2 text-[#8EB69B]/50">
                  <div className="w-8 h-px bg-[#8EB69B]/30" />
                  <p className="text-sm font-sub tracking-widest uppercase text-xs">Hover a member to see their story</p>
                  <div className="w-8 h-px bg-[#8EB69B]/30" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
