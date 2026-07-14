import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

type NavActionButton = {
  label: string;
  href: string;
};

type NavProps = {
  actionButton?: NavActionButton;
  compact?: boolean;
};

const links = [
  { label: "Home", href: "/#home" },
  { label: "Product", href: "/product" },
  { label: "About", href: "/#about" },
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Contact", href: "/#contact" },
];

export function Nav({ actionButton, compact = false }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      const sectionId = href.replace("/#", "");
      if (sectionId === "home" || sectionId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setOpen(false);
    }
  };

  const isExternalHref = (href: string) => /^https?:\/\//.test(href);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5"
      style={{
        background: "rgba(5, 31, 32, 0.95)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[90rem] px-6 py-5 lg:px-12 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/nuvoryn_logo.svg" alt="Nuvoryn" className="h-20 w-auto -my-4 scale-110 origin-left" />
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          <div className="flex gap-x-10 items-center">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleNavClick(e, l.href)}
                className={`${compact ? 'text-base' : 'text-2xl'} font-medium text-white hover:text-[#8EB69B] transition-colors`}
              >
                {l.label}
              </a>
            ))}
          </div>

          {actionButton ? (
            <div className="flex items-center border-l border-white/10 pl-10">
              <Link
                to={actionButton.href}
                target={isExternalHref(actionButton.href) ? "_blank" : undefined}
                rel={isExternalHref(actionButton.href) ? "noreferrer" : undefined}
                className="text-base font-medium text-white border border-white/80 rounded hover:bg-white/5 transition-colors px-6 py-2"
              >
                {actionButton.label}
              </Link>
            </div>
          ) : null}
        </div>

        <button
          className="lg:hidden text-white p-3"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mx-4 mb-4 rounded-2xl p-6 glass-card"
          >
            <div className="flex flex-col gap-4">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={(e) => handleNavClick(e, l.href)} className="text-[#D9E5DD] hover:text-[#8EB69B] text-base font-sub">
                  {l.label}
                </a>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-[rgba(218,241,222,0.08)]">
                <Link to="/product" className="btn-ghost rounded-full px-5 py-2.5 text-sm font-medium w-full text-center">Learn more</Link>
                <Link to="/product" className="btn-primary rounded-full px-5 py-2.5 text-sm font-semibold w-full text-center">Launch product</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
