"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Building2 } from "lucide-react";
import type { ProjectsSectionData } from "../../types";

export default function Projects({ data }: { data: ProjectsSectionData }) {
  const items = data.items;
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const update = () => setMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const prev = () => setActive((value) => (value - 1 + items.length) % items.length);
  const next = () => setActive((value) => (value + 1) % items.length);

  return (
    <section id={data.id} className="overflow-x-clip bg-white pt-6 pb-10 sm:pt-8 sm:pb-12">
      <motion.div
        className="mb-5 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Building2 className="mx-auto mb-2 h-5 w-5 text-[#1c2430]" />
        <h2 className="text-3xl font-bold tracking-tight text-[#1c2430] sm:text-4xl">{data.title}</h2>
      </motion.div>

      <div className="relative">
        <div className="absolute top-4 left-4 z-20 flex gap-2 md:hidden">
          <button type="button" aria-label={data.prev_aria} onClick={prev} className="flex h-9 w-9 items-center justify-center rounded-md bg-white text-[#1c2430] shadow-sm">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" aria-label={data.next_aria} onClick={next} className="flex h-9 w-9 items-center justify-center rounded-md bg-white text-[#1c2430] shadow-sm">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div
          className="h-[420px] w-full overflow-hidden sm:h-[480px] lg:h-[540px]"
          onTouchStart={(event) => {
            touchX.current = event.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchX.current == null) return;
            const delta = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
            if (delta > 40) prev();
            if (delta < -40) next();
            touchX.current = null;
          }}
        >
          <div
            className="flex h-full w-full"
            style={{
              transform: mobile ? `translateX(-${active * 100}%)` : undefined,
              transition: "transform 700ms cubic-bezier(0.45, 0.05, 0.2, 1)",
            }}
          >
          {items.map((item, index) => {
            const open = index === active;
            return (
              <article
                key={item.title}
                onMouseEnter={() => {
                  if (!mobile) setActive(index);
                }}
                className="relative h-full min-w-0 overflow-hidden"
                style={{
                  flex: mobile ? "0 0 100%" : open ? "2.8 1 0%" : "1 1 0%",
                  transition: "flex 700ms cubic-bezier(0.45, 0.05, 0.2, 1)",
                }}
              >
                <Image
                  src={item.image}
                  alt={item.image_alt}
                  fill
                  sizes={open ? "70vw" : "25vw"}
                  className="object-cover"
                  style={{
                    transform: open ? "scale(1.08)" : "scale(1)",
                    transition: "transform 900ms cubic-bezier(0.45, 0.05, 0.2, 1)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-4 text-white">
                  <p className="text-[11px] text-white/75">{item.category}</p>
                  <h3 className="mt-0.5 text-lg font-semibold sm:text-xl">{item.title}</h3>
                </div>
              </article>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
