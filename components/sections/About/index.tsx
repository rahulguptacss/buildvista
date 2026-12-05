"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkle } from "lucide-react";
import type { AboutSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function About({ data }: { data: AboutSectionData }) {
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id={data.id} className="overflow-x-clip bg-white pt-14 pb-6 sm:pt-16 sm:pb-8 lg:pt-20 lg:pb-8">
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div ref={imageRef} className="relative lg:col-span-5">
          <motion.div
            initial={{ x: -48, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease }}
            className="relative h-[460px] overflow-hidden sm:h-[560px] lg:h-[640px]"
          >
            <motion.div style={{ y: imageY }} className="absolute inset-x-0 -top-10 -bottom-10">
              <Image src={data.image} alt={data.image_alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 42vw" />
            </motion.div>
          </motion.div>
          <motion.a
            href={data.badge_href}
            aria-label={data.badge_text}
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="absolute bottom-4 right-4 z-10 flex h-32 w-32 items-center justify-center rounded-full bg-white/90 sm:bottom-6 sm:right-6"
          >
            <svg viewBox="0 0 120 120" className="h-[118px] w-[118px] animate-[spin_30s_linear_infinite]">
              <defs>
                <path id="about-ring" d="M60,60 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
              </defs>
              <text fill="#1a1a1a" fontSize="8.2" letterSpacing="0.4">
                <textPath href="#about-ring" startOffset="0">
                  {data.badge_text}
                </textPath>
              </text>
            </svg>
            <span className="absolute h-2.5 w-2.5 rounded-full bg-[#1a1a1a]" />
          </motion.a>
        </div>

        <div className="relative lg:col-span-7 lg:pt-4">
          <motion.p
            initial={{ y: 28, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease }}
            className="text-[12px] font-semibold tracking-[0.22em] text-[#c6a15b]"
          >
            {data.eyebrow}
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
            className="mt-3 max-w-md text-4xl font-bold leading-[1.1] text-[#1c2430] sm:text-5xl"
          >
            {data.title.split(" ").map((word) => (
              <motion.span
                key={word}
                variants={{ hidden: { y: 28, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.55, ease } } }}
                className="mr-[0.28em] inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>
          <motion.p
            initial={{ y: 28, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.75, delay: 0.16, ease }}
            className="mt-4 max-w-md text-sm leading-relaxed text-stone-500"
          >
            {data.description}
          </motion.p>

          <motion.div
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.75, delay: 0.22, ease }}
            className="mt-6 border-t border-stone-200 pt-5"
          >
            <ul className="space-y-3">
              {data.points.map((point, index) => (
                <motion.li
                  key={point}
                  initial={{ x: 16, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.28 + index * 0.1, ease }}
                  className="flex items-center gap-2 text-[15px] font-semibold text-[#1c2430]"
                >
                  <Sparkle className="h-3.5 w-3.5 text-[#1c2430]" />
                  {point}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ y: -24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="absolute right-0 top-16 hidden lg:block"
          >
            <ArrowUpRight className="h-14 w-14 text-[#1c2430]" strokeWidth={1.25} />
          </motion.div>

          <motion.div
            initial={{ y: 32, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease }}
            className="relative mt-8 h-[240px] overflow-hidden sm:h-[300px] lg:mt-10 lg:h-[320px]"
          >
            <Image src={data.secondary_image} alt={data.secondary_image_alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
