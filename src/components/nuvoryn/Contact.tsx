import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const projectTypeOptions = [
  'Enterprise AI', 'Workflow Automation', 'Autonomous Agents', 
  'Data Integration', 'Custom LLMs', 'AI Strategy Consulting'
];

const socialLinks = [
  { id: '1', name: 'X', iconSrc: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/icons/x.svg', href: '#' },
  { id: '2', name: 'LinkedIn', iconSrc: 'https://cdn.jsdelivr.net/npm/simple-icons@v5/icons/linkedin.svg', href: '#' },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    projectType: [] as string[],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (type: string) => {
    setFormData((prev) => {
      const currentTypes = prev.projectType;
      if (currentTypes.includes(type)) {
        return { ...prev, projectType: currentTypes.filter((t) => t !== type) };
      } else {
        return { ...prev, projectType: [...currentTypes, type] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contact" className="relative min-h-screen w-full overflow-hidden" style={{ background: "#051F20", scrollMarginTop: '88px' }}>
      
      {/* Background Image and Animated Bubbles */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-500 ease-in-out opacity-20"
        style={{ backgroundImage: `url(https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#051F20] via-[#051F20]/80 to-[#051F20]" />
        
        {/* Animated Bubbles */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => {
            const size = Math.random() * 20 + 10;
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 10;
            
            return (
              <motion.div
                key={i}
                className="absolute rounded-full opacity-0 pointer-events-none"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  left: `${left}%`,
                  top: `${top}%`,
                  background: "rgba(163,230,53,0.15)",
                  boxShadow: "0 0 20px rgba(163,230,53,0.1)"
                }}
                animate={{
                  y: [0, -1000],
                  x: [0, (Math.random() > 0.5 ? 1 : -1) * 100],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: duration,
                  repeat: Infinity,
                  delay: delay,
                  ease: "linear"
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Main Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full min-h-screen p-6 lg:p-12">
        
        {/* Main Section - Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full max-w-7xl">
          
          {/* Left Side: Title */}
          <div className="flex flex-col justify-start pt-8 lg:pt-12 pb-12 lg:pb-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8EB69B] font-sub mb-4">
                Partner with us
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] drop-shadow-lg max-w-lg">
                We can turn your <br />
                <span className="text-[#A3E635]">tech vision</span> into reality.
              </h1>
              <p className="mt-6 text-[#D9E5DD]/80 text-lg font-sub max-w-md leading-relaxed">
                From custom LLM integrations to full-scale autonomous agent deployments. Let's build the future together.
              </p>

              {/* Contact Details */}
              <div className="mt-12 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ background: 'rgba(163,230,53,0.15)', border: '1px solid rgba(163,230,53,0.3)' }}>
                      <svg className="h-5 w-5 text-[#A3E635]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#8EB69B] font-sub font-medium">Address</p>
                    <a href="https://maps.google.com/?q=255+S+Hill+Street,+Los+Angeles,+CA+90012,+USA" target="_blank" rel="noopener noreferrer" className="mt-1 text-[#D9E5DD]/80 text-sm font-sub hover:text-[#A3E635] transition-colors cursor-pointer">
                      255 S Hill Street, Los Angeles, CA 90012, USA
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ background: 'rgba(163,230,53,0.15)', border: '1px solid rgba(163,230,53,0.3)' }}>
                      <svg className="h-5 w-5 text-[#A3E635]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 00.948.684l1.498 7.492a1 1 0 00.502.984l2.114 1.057a11.042 11.042 0 005.516 5.516l1.057 2.114a1 1 0 00.984.502l7.492 1.498a1 1 0 00.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#8EB69B] font-sub font-medium">Phone</p>
                    <p className="mt-1 text-[#D9E5DD]/80 text-sm font-sub">+1 (213) 555-2114</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ background: 'rgba(163,230,53,0.15)', border: '1px solid rgba(163,230,53,0.3)' }}>
                      <svg className="h-5 w-5 text-[#A3E635]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#8EB69B] font-sub font-medium">Email</p>
                    <p className="mt-1 text-[#D9E5DD]/80 text-sm font-sub">help@nuvoryn.one</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 sm:p-10 rounded-[2rem] shadow-2xl backdrop-blur-xl"
            style={{ 
              background: "rgba(22, 56, 50, 0.4)", 
              border: "1px solid rgba(142,182,155,0.15)" 
            }}
          >
            <h2 className="text-2xl font-bold text-white mb-8">Let's talk!</h2>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <p className="text-[#D9E5DD]/70 font-sub text-sm uppercase tracking-wider font-medium">Leave us a brief message</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-medium text-[#D9E5DD]/80 font-sub">Your name</label>
                  <input 
                    id="name" name="name" placeholder="Your name here..." 
                    value={formData.name} onChange={handleChange} required 
                    className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#D9E5DD]/30 focus:outline-none focus:border-[#A3E635] transition-colors"
                    style={{ background: "rgba(5,31,32,0.6)", border: "1px solid rgba(218,241,222,0.08)" }}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-medium text-[#D9E5DD]/80 font-sub">Email</label>
                  <input 
                    id="email" name="email" type="email" placeholder="Your email here..." 
                    value={formData.email} onChange={handleChange} required 
                    className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#D9E5DD]/30 focus:outline-none focus:border-[#A3E635] transition-colors"
                    style={{ background: "rgba(5,31,32,0.6)", border: "1px solid rgba(218,241,222,0.08)" }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-medium text-[#D9E5DD]/80 font-sub">Briefly describe your project idea...</label>
                <textarea
                  id="message" name="message" placeholder="We are looking to automate..."
                  rows={3}
                  value={formData.message} onChange={handleChange} required
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#D9E5DD]/30 focus:outline-none focus:border-[#A3E635] transition-colors"
                  style={{ background: "rgba(5,31,32,0.6)", border: "1px solid rgba(218,241,222,0.08)" }}
                />
              </div>

              <div className="space-y-4 pt-2">
                <p className="text-[#D9E5DD]/70 font-sub text-sm uppercase tracking-wider font-medium">I'm looking for...</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {projectTypeOptions.map((option) => {
                    const isChecked = formData.projectType.includes(option);
                    return (
                      <button
                        type="button"
                        key={option} 
                        onClick={() => handleCheckboxChange(option)}
                        className="flex items-center space-x-3 text-left group"
                      >
                        <div 
                          className="w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors"
                          style={{ 
                            background: isChecked ? '#A3E635' : 'rgba(5,31,32,0.6)',
                            border: isChecked ? '1px solid #A3E635' : '1px solid rgba(218,241,222,0.2)'
                          }}
                        >
                          {isChecked && <Check size={14} className="text-[#051F20]" strokeWidth={3} />}
                        </div>
                        <span className={cn(
                          "text-sm font-sub transition-colors",
                          isChecked ? "text-white" : "text-[#D9E5DD]/70 group-hover:text-white"
                        )}>
                          {option}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full mt-8 rounded-xl px-6 py-4 font-semibold text-[#051F20] inline-flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                style={{ background: "#A3E635" }}
              >
                {sent ? "Message sent ✓" : <>Send Message <Send size={18} /></>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
