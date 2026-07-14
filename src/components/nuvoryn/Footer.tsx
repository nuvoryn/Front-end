import { Link } from "@tanstack/react-router";
import { Linkedin, Github, Twitter } from "lucide-react";

const columns = [
  {
    title: "COMPANY",
    links: [
      { label: "Home", href: "/#home", sectionId: "top" },
      { label: "About", href: "/#about", sectionId: "about" },
      { label: "Features", href: "/#features", sectionId: "features" },
      { label: "Pricing", href: "/#pricing", sectionId: "pricing" },
      { label: "Contact", href: "/#contact", sectionId: "contact" },
    ],
  },
];

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) {
  if (window.location.pathname === "/") {
    e.preventDefault();
    if (sectionId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

export function Footer() {
  return (
    <footer className="w-full px-4 pb-4 sm:px-6 sm:pb-6" style={{ background: "#051F20" }}>
      <div 
        className="w-full max-w-[90rem] mx-auto rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden flex flex-col justify-between"
        style={{ background: "#163832", minHeight: "600px" }}
      >
        {/* Top Section: Say Hello on Left + Links Grid on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
          
          {/* Say Hello Column - Left Side */}
          <div className="lg:col-span-1 pr-2 lg:pr-4">
            <div className="-mt-6 mb-2 sm:mb-2">
              <img src="/nuvoryn_logo.svg" alt="Nuvoryn" className="h-20 w-auto" />
            </div>

            <p className="mt-2 text-[#D9E5DD]/70 text-sm leading-relaxed max-w-xs">
              agent driven execution & system integration into a single, secure platform. Built for teams who want to move faster, work smarter & scale without the complexity.
            </p>

            <div className="mt-6 flex gap-4">
              <a href="#" className="text-[#8EB69B] hover:text-[#A3E635] transition-colors" aria-label="Twitter">
                <Twitter size={18} fill="currentColor" />
              </a>
              <a href="#" className="text-[#8EB69B] hover:text-[#A3E635] transition-colors" aria-label="LinkedIn">
                <Linkedin size={18} fill="currentColor" />
              </a>
              <a href="#" className="text-[#8EB69B] hover:text-[#A3E635] transition-colors" aria-label="Github">
                <Github size={18} fill="currentColor" />
              </a>
            </div>
          </div>

          {/* Links Grid - Right Side */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-[16px] font-semibold text-white mb-6 sm:mb-8">
                  {col.title}
                </h4>
                <ul className="space-y-3 sm:space-y-4">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a 
                        href={link.href}
                        onClick={(e) => scrollToSection(e, link.sectionId)}
                        className="text-[14px] text-[#D9E5DD]/80 hover:text-[#A3E635] transition-colors cursor-pointer"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter Section */}
            <div>
              <h4 className="text-[16px] font-semibold text-white mb-6 sm:mb-8">
                NEWSLETTER
              </h4>
              <p className="text-[14px] text-[#D9E5DD]/80 mb-4">
                Stay updated with the latest news and updates from Nuvoryn.
              </p>
              <form className="flex flex-col gap-3">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full rounded-lg px-4 py-3 text-sm text-white placeholder:text-[#D9E5DD]/40 focus:outline-none focus:border-[#A3E635] transition-colors"
                  style={{ background: "rgba(5,31,32,0.6)", border: "1px solid rgba(218,241,222,0.08)" }}
                />
                <button
                  type="submit"
                  className="px-6 py-3 font-semibold text-sm rounded-lg transition-all hover:scale-[1.02]"
                  style={{ background: "#A3E635", color: "#051F20" }}
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Contact Us Section */}
            <div>
              <h4 className="text-[16px] font-semibold text-white mb-6 sm:mb-8">
                CONTACT US
              </h4>
              <ul className="space-y-4">
                <li>
                  <p className="text-[12px] font-semibold text-[#8EB69B] uppercase mb-1">Address</p>
                  <a href="https://maps.google.com/?q=255+S+Hill+Street,+Los+Angeles,+CA+90012,+USA" target="_blank" rel="noopener noreferrer" className="text-[14px] text-[#D9E5DD]/80 hover:text-[#A3E635] transition-colors">
                    255 S Hill Street, Los Angeles, CA 90012, USA
                  </a>
                </li>
                <li>
                  <p className="text-[12px] font-semibold text-[#8EB69B] uppercase mb-1">Phone</p>
                  <a href="tel:+12135552114" className="text-[14px] text-[#D9E5DD]/80 hover:text-[#A3E635] transition-colors">
                    +1 (213) 555-2114
                  </a>
                </li>
                <li>
                  <p className="text-[12px] font-semibold text-[#8EB69B] uppercase mb-1">Email</p>
                  <a href="mailto:help@nuvoryn.one" className="text-[14px] text-[#D9E5DD]/80 hover:text-[#A3E635] transition-colors">
                    help@nuvoryn.one
                  </a>
                </li>
              </ul>
            </div>

            {/* Google Map Section */}
            <div>
              <h4 className="text-[16px] font-semibold text-white mb-6 sm:mb-8">
                LOCATION
              </h4>
              <div className="relative w-full rounded-lg overflow-hidden" style={{ height: "220px", border: "1px solid rgba(218,241,222,0.08)" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3315.0801647380526!2d-118.25034!3d34.049194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75a8b5e5e5f%3A0x5e5f5e5f5e5f5e5f!2s255%20S%20Hill%20St%2C%20Los%20Angeles%2C%20CA%2090012!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
          
        </div>

        {/* Bottom Section: Massive Logo */}
        <div className="mt-24 sm:mt-auto flex flex-col relative z-10 w-full overflow-hidden">
          <div className="flex items-end justify-between w-full">
            <h1 
              className="text-[15vw] sm:text-[14vw] md:text-[180px] lg:text-[220px] leading-[0.75] font-serif font-bold tracking-tighter"
              style={{ color: "#0B2B26" }}
            >
              NUVORYN
            </h1>
            
            {/* Decorative graphic removed per request */}
          </div>

          {/* Small screens: Legal heading + horizontal links */}
          <div className="mt-6 md:hidden text-center">
            <h5 className="text-[13px] font-bold tracking-widest text-[#8EB69B] mb-2">Legal Pages</h5>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-[9px] font-bold tracking-widest text-[#8EB69B] uppercase justify-center">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
              <Link to="/cookies" className="hover:text-white transition-colors">Cookies Policy</Link>
            </div>
          </div>

          {/* Desktop: vertical legal block positioned above the removed decorative gap */}
          <div className="hidden md:flex flex-col gap-3 text-[9px] font-bold tracking-widest text-[#8EB69B] items-end absolute right-8 bottom-8 z-10">
            <h5 className="text-[14px] font-bold text-[#8EB69B] mb-1">Legal Pages</h5>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link to="/cookies" className="hover:text-white transition-colors">Cookies Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
