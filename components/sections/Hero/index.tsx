"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { HeroSectionData } from "../../types";

export default function Hero({ data }: { data: HeroSectionData }) {
  const slides = data.slides;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = slides[index];

  useEffect(() => {
    if (paused || slides.length < 2 || data.autoplay_ms <= 0) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % slides.length);
    }, data.autoplay_ms);
    return () => window.clearInterval(timer);
  }, [paused, slides.length, data.autoplay_ms]);

  const go = (href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 84, behavior: "smooth" });
  };

  if (!current) return null;

  return (
    <section
      id={data.id}
      className="bg-white py-6 sm:py-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative h-[420px] overflow-hidden rounded-[28px] bg-[#111] sm:h-[480px] lg:h-[540px]">
          <motion.div
            className="flex h-full"
            animate={{ x: `-${index * 100}%` }}
            transition={{ duration: 0.95, ease: [0.45, 0.05, 0.2, 1] }}
          >
            {slides.map((slide) => (
              <div key={slide.image} className="relative h-full w-full shrink-0">
                <Image src={slide.image} alt={slide.image_alt} fill priority className="object-cover" sizes="100vw" />
              </div>
            ))}
          </motion.div>

          <div className="absolute left-4 top-1/2 z-10 w-[min(340px,78%)] -translate-y-1/2 overflow-hidden bg-black px-6 py-7 text-white sm:left-8 sm:px-8 sm:py-8">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />
            <p className="relative text-[11px] font-semibold tracking-[0.22em] text-white/80">{current.eyebrow}</p>
            <h1 className="relative mt-3 text-[26px] font-bold leading-[1.15] sm:text-[32px]">{current.title}</h1>
            <a
              href={current.button_href}
              onClick={(e) => {
                e.preventDefault();
                go(current.button_href);
              }}
              className="relative mt-6 inline-flex bg-[#c6a15b] px-5 py-2.5 text-[12px] font-bold tracking-[0.14em] text-[#1a1203]"
            >
              {current.button_text}
            </a>
          </div>

          <div className="absolute bottom-5 left-8 z-10 hidden items-center gap-2 sm:flex">
            {slides.map((slide, dot) => (
              <button
                key={slide.title}
                type="button"
                aria-label={slide.title}
                onClick={() => setIndex(dot)}
                className={`h-2.5 w-2.5 rounded-full border border-white ${dot === index ? "bg-white" : "bg-transparent"}`}
              />
            ))}
          </div>
        </div>

        <div className="absolute bottom-10 right-6 z-20 flex overflow-hidden rounded-md bg-white shadow-sm sm:right-10">
          <button type="button" aria-label={data.prev_aria} onClick={() => setIndex((value) => (value - 1 + slides.length) % slides.length)} className="flex h-12 w-12 items-center justify-center text-[#222] hover:bg-stone-100">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="my-3 w-px bg-stone-200" />
          <button type="button" aria-label={data.next_aria} onClick={() => setIndex((value) => (value + 1) % slides.length)} className="flex h-12 w-12 items-center justify-center text-[#222] hover:bg-stone-100">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
