"use client";

import { motion } from "framer-motion";
import { Divider } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";
import { getCoupleNames } from "@/lib/invitation-data";

export default function Hero({ embedded = false }: { embedded?: boolean }) {
  const { data } = useInvitation();
  const { groom, bride, hasBoth, hasAny } = getCoupleNames(data);
  return (
    <section
      className={`relative flex flex-col items-center justify-center overflow-hidden px-8 py-24 text-center ${
        embedded ? "min-h-[560px]" : "min-h-hero"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-vignette" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background:repeating-linear-gradient(0deg,#D4AF37_0px,#D4AF37_1px,transparent_1px,transparent_3px)]" />

      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="font-sans text-[10px] tracking-[0.5em] text-gold/80"
      >
        {data.hero.eyebrow}
      </motion.span>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8"
      >
        <h1 className="font-serif text-[3.4rem] italic leading-[0.95] text-gold-gradient-static sm:text-6xl">
          {hasBoth ? groom : !hasAny ? "Wedding" : groom || bride}
        </h1>
        {hasBoth && (
          <>
            <div className="my-3 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-gold/40" />
              <span className="font-serif text-lg italic text-gold/70">and</span>
              <span className="h-px w-10 bg-gold/40" />
            </div>
            <h1 className="font-serif text-[3.4rem] italic leading-[0.95] text-gold-gradient-static sm:text-6xl">
              {bride}
            </h1>
          </>
        )}
        {!hasAny && (
          <h1 className="font-serif text-[3.4rem] italic leading-[0.95] text-gold-gradient-static sm:text-6xl">
            Invitation
          </h1>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.9 }}
        className="mt-10"
      >
        <Divider />
        <p className="mt-4 max-w-[260px] font-sans text-sm font-light leading-relaxed text-gold-ivory/80">
          {data.hero.blessing}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
      >
        <span className="font-sans text-[9px] tracking-[0.4em] text-gold/50">SCROLL</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-gradient-to-b from-gold/70 to-transparent"
        />
      </motion.div>
    </section>
  );
}
