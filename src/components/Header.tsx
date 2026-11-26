import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineBolt, HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const links = [
    { href: "/", label: "Home" },
    { href: "/#about", label: "About" },
    { href: "/#services", label: "Services" },
    { href: "/#initiatives", label: "Initiatives" },
    { href: "/#movement", label: "Join Us" },
    { href: "/#contact", label: "Contact" },
  ];
  const isActiveLink = (href: string) =>
    href === "/"
      ? pathname === "/" && !hash
      : pathname === "/" && hash === href.slice(1);

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-4">
        <Link to="/">
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-3 group"
          >
            <span className="relative font-brand text-[32px] md:text-[36px] font-bold tracking-[0.04em] uppercase leading-none ">
              <span className="text-brand-mid">XY</span>
              <span className="text-brand-green">BUZ</span>
              <span className="absolute left-0 -bottom-1 h-[3px] w-0 rounded-full bg-brand-yellow transition-all duration-300 group-hover:w-full" />
            </span>
          </motion.div>
        </Link>
        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-3 xl:px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isActiveLink(link.href)
                  ? "bg-brand-light text-brand-green"
                  : "text-slate-600 hover:text-brand-green hover:bg-slate-50"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="https://www.nexusventuresllc.in/login"
          className="flex items-center gap-2 whitespace-nowrap text-xs font-semibold text-white bg-brand-green px-3 py-2 md:px-4 rounded-full border border-brand-green shadow-sm hover:bg-brand-dark hover:border-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 transition-colors"
        >
          <HiOutlineBolt className="text-brand-yellow" />
          <span>Login</span>
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 rounded-full hover:bg-slate-100 transition"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? (
            <HiOutlineXMark className="text-2xl text-brand-mid" />
          ) : (
            <HiOutlineBars3 className="text-2xl text-brand-mid" />
          )}
        </button>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-slate-100 bg-white"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActiveLink(link.href)
                      ? "bg-brand-light text-brand-green"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
