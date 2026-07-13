"use client";

import { motion } from "framer-motion";
import { Eyebrow, Divider } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function CoupleStory() {
  const { data } = useInvitation();
  return (
    <section className="px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-6 text-center"
      >
        <Eyebrow>MEET THE COUPLE</Eyebrow>
        <h2 className="font-serif text-2xl italic text-gold-ivory">Two Names, One Vow</h2>

        <div className="grid w-full grid-cols-2 gap-4">
          {data.story.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="relative flex flex-col items-center gap-3 rounded-xl border border-gold/20 bg-panel/60 p-4"
            >
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-gold/40 bg-gradient-to-br from-gold/10 to-transparent">
                {p.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photo} alt={p.name} className="h-full w-full object-cover" />
                ) : (
                  <span className="font-serif text-2xl italic text-gold-gradient-static">
                    {p.name ? p.name[0].toUpperCase() : "♥"}
                  </span>
                )}
              </div>
              <div>
                <p className="font-serif text-lg italic text-gold-ivory">{p.name || p.role}</p>
                <p className="font-sans text-[10px] tracking-[0.3em] text-gold/60">{p.role.toUpperCase()}</p>
              </div>
              <p className="font-sans text-[11px] font-light leading-relaxed text-gold-ivory/60">
                {p.note}
              </p>
            </motion.div>
          ))}
        </div>

        <Divider />
        <p className="max-w-xs font-sans text-xs font-light leading-relaxed text-gold-ivory/60">
          What began as a simple hello slowly became two people choosing to build one home.
          Join us as we make it official.
        </p>
      </motion.div>
    </section>
  );
}
