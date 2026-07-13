"use client";

import { motion } from "framer-motion";
import { EmeraldEyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function Timeline() {
  const { data } = useInvitation();
  return (
    <section className="bg-ivory px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-6 text-center"
      >
        <EmeraldEyebrow>HOW THE EVENING UNFOLDS</EmeraldEyebrow>
        <h2 className="font-cormorant text-3xl italic text-emerald-deep">The Program</h2>
      </motion.div>

      <div className="relative mt-10 pl-11">
        <span className="absolute left-[15px] top-1 bottom-1 w-px bg-gradient-to-b from-emerald/5 via-emerald/30 to-emerald/5" />
        <div className="flex flex-col gap-9">
          {data.timeline.map((ev, i) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-left"
            >
              <span className="absolute -left-11 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-emerald/30 bg-white font-cormorant text-sm italic text-emerald-deep">
                {i + 1}
              </span>
              <p className="font-sans text-[10px] tracking-[0.3em] text-emerald/60">{ev.time}</p>
              <p className="mt-1 font-cormorant text-xl italic text-emerald-deep">{ev.title}</p>
              <p className="mt-1 font-sans text-xs font-light text-emerald-deep/50">{ev.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
