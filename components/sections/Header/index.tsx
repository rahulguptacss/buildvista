"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import type { HeaderData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(data.links[0]?.href ?? "#home");
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const marker = window.scrollY + 110;
      let current = data.links[0]?.href ?? "#home";
      data.links.forEach((link) => {
        const el = document.getElementById(link.href.replace("#", ""));
        if (el && el.offsetTop <= marker) current = link.href;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [data.links]);

  const go = (href: string) => {
    setOpen(false);
    setActive(href);
    const id = href.replace("#", "");
    if (href.startsWith("#")) {
      const next = `${window.location.pathname}${href}`;
      if (`${window.location.pathname}${window.location.hash}` !== next) {
        window.history.pushState(null, "", next);
      }
    }
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }, 60);
  };

  useEffect(() => {
    const onPop = () => {
      const hash = window.location.hash;
      if (!hash) return;
      const match = data.links.find((link) => link.href === hash) ?? (data.button_href === hash ? { href: hash } : null);
      if (match) go(hash);
    };
    onPop();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [data.links, data.button_href]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease }}
      className={`sticky top-0 z-50 border-b text-white transition-shadow duration-500 ${scrolled ? "border-white/15 bg-[#121418]/95 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md" : "border-white/10 bg-[#121418]"}`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:h-[86px] sm:px-6 lg:px-8">
        <motion.a
          href="#home"
          onClick={(e) => { e.preventDefault(); go("#home"); }}
          className="shrink-0"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
        >
          <img src={data.logo} alt={data.logo_text} className="h-11 w-auto object-contain sm:h-14" />
        </motion.a>

        <motion.span
          className="hidden h-10 w-px origin-center bg-[#c4a574] lg:block"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.2, ease }}
        />

        <nav className="hidden flex-1 items-center justify-center gap-8 lg:flex">
          {data.links.map((link, index) => {
            const on = active === link.href;
            return (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => { e.preventDefault(); go(link.href); }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.12 + index * 0.05, ease }}
                whileHover={{ y: -2 }}
                className={`relative py-2 text-[15px] font-medium ${on ? "text-white" : "text-white/80 hover:text-white"}`}
              >
                {link.name}
                {on && (
                  <motion.span
                    layoutId="header-underline"
                    className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-[#e7c98a]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </motion.a>
            );
          })}
        </nav>

        <motion.a
          href={data.button_href}
          onClick={(e) => { e.preventDefault(); go(data.button_href); }}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.28, ease }}
          whileHover={{ y: -2, backgroundColor: "#a07b3c" }}
          whileTap={{ scale: 0.98 }}
          className="group hidden items-center gap-2 rounded-md bg-[#8d6a32] px-5 py-2.5 text-[14px] font-semibold text-white lg:inline-flex"
        >
          {data.button_text}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </motion.a>

        <motion.button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c4a574]/50 text-white lg:hidden"
          aria-label={open ? data.menu_close : data.menu_open}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          whileHover={{ scale: 1.06, borderColor: "#e7c98a" }}
          whileTap={{ scale: 0.94 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
              className="flex"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-3">
              {data.links.map((link, index) => {
                const on = active === link.href;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: 0.05 + index * 0.04 }}
                    onClick={(e) => { e.preventDefault(); go(link.href); }}
                    className={`rounded-lg px-3 py-3 text-[15px] font-medium ${on ? "bg-white/10 text-[#e7c98a]" : "text-white"}`}
                  >
                    {link.name}
                  </motion.a>
                );
              })}
              <motion.a
                href={data.button_href}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.28 }}
                onClick={(e) => { e.preventDefault(); go(data.button_href); }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#8d6a32] px-4 py-3 text-sm font-semibold text-white"
              >
                {data.button_text}
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
