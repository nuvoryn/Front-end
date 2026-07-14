import React, { useEffect, useState } from 'react';
import { cn } from "@/lib/utils";
import { motion } from 'framer-motion';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

// Icon component for contact details
const InfoIcon = ({ type }: { type: 'website' | 'phone' | 'address' }) => {
    const icons = {
        website: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-[#A3E635]">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" x2="22" y1="12" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
        ),
        phone: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-[#A3E635]">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
        ),
        address: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-[#A3E635]">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
        ),
    };
    return <div className="mr-2 flex-shrink-0">{icons[type]}</div>;
};


export function HeroSection() {
    // Animation variants for the container to orchestrate children animations
    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.15,
          delayChildren: 0.2,
        },
      },
    };

    // Animation variants for individual text/UI elements
    const itemVariants = {
      hidden: { y: 20, opacity: 0 },
      visible: {
        y: 0,
        opacity: 1,
        transition: {
          duration: 0.5,
          ease: "easeOut",
        },
      },
    };
    
    // If the page was reloaded, ensure we open the hero (home) section
    useEffect(() => {
      try {
        const navEntries: any = (performance.getEntriesByType && performance.getEntriesByType('navigation')) || [];
        const nav = navEntries && navEntries.length ? navEntries[0].type : (performance as any).navigation?.type;
        const isReload = nav === 'reload' || nav === 1;
        if (isReload) {
          const targetHash = '#home';
          const homeEl = document.getElementById('home');
          history.replaceState(null, '', location.pathname + targetHash);
          if (homeEl) {
            setTimeout(() => homeEl.scrollIntoView({ behavior: 'auto' }), 0);
          } else {
            window.scrollTo(0, 0);
          }
        }
      } catch (e) {}
    }, []);
    
    return (
      <div className="relative w-full">

        <motion.section
          id="home"
          className={cn(
            "relative flex w-full min-h-screen flex-col overflow-hidden text-white md:flex-row"
          )}
          style={{ background: "#051F20", scrollMarginTop: '88px' }}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Left Side: Content */}
          <div className="flex w-full flex-col justify-center p-8 pt-32 md:w-1/2 md:p-12 lg:w-3/5 lg:px-16 lg:py-24 z-10">
              
              <div className="flex-1 flex flex-col justify-center max-w-2xl mt-4 lg:mt-6">
                  <motion.header className="mb-6" variants={itemVariants}>
                      <div className="flex items-center">
                          <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8EB69B] font-sub">ELEVATE YOUR WORKFLOW</p>
                          </div>
                      </div>
                  </motion.header>

                  <motion.main variants={containerVariants}>
                      <motion.h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] text-white mb-6" variants={itemVariants}>
                          Create Without <br />
                          <span className="text-[#A3E635]">Enterprise Limits</span>
                      </motion.h1>
                      <motion.div className="my-8 h-1 w-20 bg-[#A3E635]" variants={itemVariants}></motion.div>
                      <motion.p className="mb-10 max-w-lg text-lg lg:text-xl text-[#D9E5DD]/80 font-sub leading-relaxed" variants={itemVariants}>
                          Everything you need to build, deploy, and govern smart systems inside your organization, from prompt to production.
                      </motion.p>
                      <motion.a 
                          href="#explore" 
                          className="inline-flex items-center gap-2 text-lg font-bold tracking-widest text-[#A3E635] transition-colors hover:text-[#b6f040] group" 
                          variants={itemVariants}
                      >
                          JOIN US TO EXPLORE
                          <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
                      </motion.a>
                  </motion.main>
              </div>

              {/* Bottom Section: Footer Info */}
              <motion.footer className="mt-16 lg:mt-auto w-full pt-8 border-t border-[#8EB69B]/20" variants={itemVariants}>
                  <div className="grid grid-cols-1 gap-6 text-[13px] font-sub text-[#D9E5DD]/70 sm:grid-cols-3">
                      <div className="flex items-center">
                          <InfoIcon type="website" />
                          <span>nuvoryn</span>
                      </div>
                      <div className="flex items-center">
                          <InfoIcon type="phone" />
                          <span>+1 (213) 555-2114</span>
                      </div>
                      <div className="flex items-center">
                          <InfoIcon type="address" />
                          <span>San Francisco, CA</span>
                      </div>
                  </div>
              </motion.footer>
          </div>

          {/* Right Side: Image with Clip Path Animation */}
          <motion.div 
            className="w-full min-h-[300px] bg-cover bg-[center_top] md:w-1/2 lg:w-2/5 absolute md:top-[40px] md:bottom-0 bottom-0 right-0 z-0 opacity-40 md:opacity-100"
            style={{ 
              backgroundImage: `url(/hero-section-image.svg)`,
            }}
            initial={{ clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
            animate={{ clipPath: 'polygon(25% 0, 100% 0, 100% 100%, 0% 100%)' }}
            transition={{ duration: 1.2, ease: "circOut" }}
          >
              <div className="absolute inset-0 bg-[#051F20]/40 mix-blend-multiply" />
          </motion.div>
        </motion.section>
      </div>
    );
}

HeroSection.displayName = "HeroSection";
