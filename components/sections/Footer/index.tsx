"use client";

import { Facebook, Instagram, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import type { FooterData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

function SocialIcon({ name }: { name: string }) {
  if (name === "Facebook") return <Facebook className="h-4 w-4" />;
  if (name === "Instagram") return <Instagram className="h-4 w-4" />;
  return <Linkedin className="h-4 w-4" />;
}

export default function Footer({ data }: { data: FooterData }) {
  return (
    <footer className="bg-[#121418] text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
        <motion.a
          href="#home"
          className="shrink-0"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55, ease }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
        >
          <img src={data.logo} alt={data.logo_text} className="h-20 w-auto object-contain sm:h-24" />
        </motion.a>
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/80">
          {data.links.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="relative hover:text-[#e7c98a]"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.4, delay: 0.06 + index * 0.04, ease }}
              whileHover={{ y: -2 }}
            >
              {link.name}
            </motion.a>
          ))}
        </nav>
        <div className="flex gap-2">
          {data.socials.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.href}
              aria-label={social.name}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:border-[#e7c98a] hover:text-[#e7c98a]"
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.35, delay: 0.12 + index * 0.06, ease }}
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <SocialIcon name={social.name} />
            </motion.a>
          ))}
        </div>
      </div>
      <motion.p
        className="border-t border-white/10 py-3 text-center text-xs text-white/55"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15, ease }}
      >
        {data.copyright}{" "}
        <motion.a
          href={data.powered_by.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-medium text-[#e7c98a] hover:underline"
          whileHover={{ y: -1 }}
        >
          {data.powered_by.name}
        </motion.a>
      </motion.p>
    </footer>
  );
}
