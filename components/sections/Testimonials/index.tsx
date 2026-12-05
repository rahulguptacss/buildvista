"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { TestimonialsSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Testimonials({ data }: { data: TestimonialsSectionData }) {
  const items = data.items;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const current = items[index];

  const go = (next: number) => {
    setDir(next > index || (index === items.length - 1 && next === 0) ? 1 : -1);
    setIndex((next + items.length) % items.length);
  };

  useEffect(() => {
    if (items.length < 2 || data.autoplay_ms <= 0) return;
    const timer = window.setInterval(() => {
      setDir(1);
      setIndex((value) => (value + 1) % items.length);
    }, data.autoplay_ms);
    return () => window.clearInterval(timer);
  }, [items.length, data.autoplay_ms, index]);

  if (!current) return null;

  return (
    <section id={data.id} className="overflow-x-clip bg-white">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease }}
        className="grid lg:grid-cols-2"
      >
        <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[440px]">
          <Image src={data.image} alt={data.image_alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>

        <div
          className="relative flex items-center overflow-hidden bg-[#f4f5f7] px-6 py-10 sm:px-12 lg:px-16 lg:py-12"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, transparent, transparent 18px, rgba(255,255,255,0.7) 18px, rgba(255,255,255,0.7) 19px)",
          }}
        >
          <span aria-hidden className="pointer-events-none absolute top-6 right-6 select-none font-serif text-[96px] leading-none text-[#e3e6ea] sm:text-[150px] lg:right-8 lg:text-[190px]">
            ”
          </span>

          <div className="relative z-10 w-full max-w-[520px]">
            <p className="text-[12px] font-semibold tracking-[0.18em] text-[#c4a35a]">{data.eyebrow}</p>
            <h2 className="mt-2 text-[34px] font-extrabold leading-none text-[#1b2430] sm:text-[40px]">{data.title}</h2>

            <div className="relative mt-5 min-h-[150px]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={current.name}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -28 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <p className="max-w-[460px] text-[15px] leading-[1.75] text-[#66707a]">{current.quote}</p>
                  <div className="mt-8 pr-20">
                    <p className="text-[15px] font-bold text-[#1b2430]">{current.name}</p>
                    <p className="mt-0.5 text-[13px] text-[#9aa3ab]">{current.role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="absolute right-0 bottom-1 flex items-center gap-5 text-[#1b2430]">
                <button type="button" aria-label={data.prev_aria} onClick={() => go(index - 1)} className="cursor-pointer">
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button type="button" aria-label={data.next_aria} onClick={() => go(index + 1)} className="cursor-pointer">
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
