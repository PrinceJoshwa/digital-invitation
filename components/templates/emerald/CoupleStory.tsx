"use client";

import { motion } from "framer-motion";
import { EmeraldEyebrow, EmeraldDivider } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function CoupleStory() {
  const { data } = useInvitation();
  return (
    <section className="bg-ivory px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-6 text-center"
      >
        <EmeraldEyebrow>MEET THE COUPLE</EmeraldEyebrow>
        <h2 className="font-cormorant text-3xl italic text-emerald-deep">Two Names, One Vow</h2>

        <div className="grid w-full grid-cols-2 gap-4">
          {data.story.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="relative flex flex-col items-center gap-3 rounded-lg border border-emerald/15 bg-white/70 p-4"
            >
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-emerald/25 bg-emerald/5">
                {p.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photo} alt={p.name} className="h-full w-full object-cover" />
                ) : (
                  <span className="font-cormorant text-2xl italic text-emerald-deep">
                    {p.name ? p.name[0].toUpperCase() : "♥"}
                  </span>
                )}
              </div>
              <div>
                <p className="font-cormorant text-lg italic text-emerald-deep">{p.name || p.role}</p>
                <p className="font-sans text-[10px] tracking-[0.3em] text-emerald/50">
                  {p.role.toUpperCase()}
                </p>
              </div>
              <p className="font-sans text-[11px] font-light leading-relaxed text-emerald-deep/60">
                {p.note}
              </p>
            </motion.div>
          ))}
        </div>

        <EmeraldDivider />
      </motion.div>
    </section>
  );
}
