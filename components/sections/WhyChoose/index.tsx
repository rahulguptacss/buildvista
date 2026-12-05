"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { WhySectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function WhyChoose({ data }: { data: WhySectionData }) {
  return (
    <section id={data.id} className="overflow-hidden bg-[#121418] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease }}
          className="lg:col-span-5"
        >
          <p className="text-[12px] font-medium tracking-[0.28em] text-[#c6a15b] uppercase">{data.eyebrow}</p>
          <h2 className="mt-3 max-w-sm text-3xl font-medium leading-tight sm:text-5xl">{data.title}</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">{data.subtitle}</p>
          <div className="relative mt-8 h-[240px] overflow-hidden sm:h-[300px]">
            <Image src={data.image} alt={data.image_alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
          </div>
        </motion.div>

        <div className="lg:col-span-7">
          {data.items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease }}
              className="group grid grid-cols-[auto_1fr] items-start gap-4 border-t border-white/10 py-6 sm:gap-8 sm:py-7"
            >
              <span className="text-2xl font-medium text-[#c6a15b] transition-transform duration-500 ease-out group-hover:translate-x-1 sm:text-3xl">
                {item.number}
              </span>
              <div>
                <h3 className="text-xl font-medium transition-transform duration-500 ease-out group-hover:-translate-y-0.5 sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/60">{item.text}</p>
                <span className="mt-4 block h-px w-0 bg-[#c6a15b] transition-all duration-700 ease-out group-hover:w-24" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
