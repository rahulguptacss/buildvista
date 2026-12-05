"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { ServicesSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services({ data }: { data: ServicesSectionData }) {
  const goContact = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const el = document.getElementById(data.card_href.replace("#", ""));
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  return (
    <section id={data.id} className="bg-white pt-6 pb-8 sm:pt-8 sm:pb-10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <motion.div
          className="mb-12 grid items-end gap-6 border-b border-[#ece7df] pb-8 lg:grid-cols-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease }}
        >
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold tracking-[0.22em] text-[#c6a15b] uppercase">{data.eyebrow}</p>
            <h2 className="mt-3 max-w-md text-4xl font-medium leading-[1.05] text-[#1c2430] sm:text-5xl">{data.title}</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-stone-500 lg:col-span-5 lg:justify-self-end">{data.subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, index) => (
            <motion.a
              key={item.title}
              href={data.card_href}
              onClick={goContact}
              className="group block cursor-pointer"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease }}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#f3f1ee]">
                <Image
                  src={item.image}
                  alt={item.image_alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-700 ease-in-out group-hover:bg-black/20" />
              </div>
              <h3 className="mt-4 text-[18px] font-medium tracking-tight text-[#2b2b2b] transition-transform duration-700 ease-in-out group-hover:-translate-y-1">
                {item.title}
              </h3>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
