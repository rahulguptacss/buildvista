"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import type { ContactSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;
const field =
  "h-14 w-full border-0 bg-[#f4f6f8] px-4 text-sm text-[#1b2430] outline-none placeholder:text-[#9aa3ab] focus:bg-[#eef1f4]";

export default function Contact({ data }: { data: ContactSectionData }) {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  const info = [
    { icon: Phone, label: data.phone_label, value: data.phone, href: data.phone_href },
    { icon: Mail, label: data.email_label, value: data.email, href: data.email_href },
    { icon: MapPin, label: data.address_label, value: data.address, href: "" },
  ];

  return (
    <section id={data.id} className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease }}
        >
          <p className="text-sm text-[#8b939c]">{data.form_eyebrow}</p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#1b2430] sm:text-4xl">{data.form_title}</h2>
          <AnimatePresence mode="wait">
          {sent ? (
            <motion.p
              key="thanks"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease }}
              className="mt-8 text-lg font-semibold text-[#1b2430]"
            >
              {data.success_message}
            </motion.p>
          ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            className="mt-6"
            initial="hidden"
            whileInView="show"
            exit={{ opacity: 0, y: -8 }}
            viewport={{ once: true, amount: 0.3 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { name: "name", type: "text", placeholder: data.name_placeholder },
                { name: "email", type: "email", placeholder: data.email_placeholder },
                { name: "subject", type: "text", placeholder: data.subject_placeholder },
                { name: "phone", type: "text", placeholder: data.phone_placeholder },
              ].map((item) => (
                <motion.input
                  key={item.name}
                  required
                  name={item.name}
                  type={item.type}
                  placeholder={item.placeholder}
                  aria-label={item.placeholder}
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } } }}
                  whileFocus={{ y: -2, backgroundColor: "#eef1f4" }}
                  className={field}
                />
              ))}
            </div>
            <motion.textarea
              required
              name="message"
              rows={6}
              placeholder={data.message_placeholder}
              aria-label={data.message_placeholder}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } } }}
              whileFocus={{ y: -2 }}
              className={`${field} mt-4 h-40 py-4`}
            />
            <motion.button
              type="submit"
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } } }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-4 cursor-pointer bg-[#111] px-5 py-3 text-xs font-bold tracking-[0.12em] text-white"
            >
              {data.submit_text}
            </motion.button>
          </motion.form>
          )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.12, ease }}
        >
          <p className="text-sm text-[#8b939c]">{data.info_eyebrow}</p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#1b2430] sm:text-4xl">{data.info_title}</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#8b939c]">{data.info_text}</p>
          <ul className="mt-8 space-y-6">
            {info.map((item, index) => {
              const Icon = item.icon;
              const body = (
                <>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#c4a35a] text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-[#1b2430]">{item.label}</span>
                    <span className="mt-0.5 block text-sm text-[#8b939c]">{item.value}</span>
                  </span>
                </>
              );
              return (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.08, ease }}
                >
                  {item.href ? (
                    <a href={item.href} className="flex items-center gap-4">{body}</a>
                  ) : (
                    <div className="flex items-center gap-4">{body}</div>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
