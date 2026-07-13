"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function Timeline() {
  const { data } = useInvitation();
  return (
    <section className="px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-6 text-center"
      >
        <Eyebrow>HOW THE EVENING UNFOLDS</Eyebrow>
        <h2 className="font-serif text-2xl italic text-gold-ivory">The Program</h2>
      </motion.div>

      <div className="relative mt-10 pl-8">
        <span className="absolute left-[7px] top-1 bottom-1 w-px bg-gradient-to-b from-gold/10 via-gold/50 to-gold/10" />
        <div className="flex flex-col gap-10">
          {data.timeline.map((ev, i) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-left"
            >
              <span className="absolute -left-8 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-gold bg-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-shine" />
              </span>
              <p className="font-sans text-[10px] tracking-[0.3em] text-gold/70">{ev.time}</p>
              <p className="mt-1 font-serif text-xl italic text-gold-ivory">{ev.title}</p>
              <p className="mt-1 font-sans text-xs font-light text-gold-ivory/55">{ev.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
