"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { EmeraldEyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function DateReveal() {
  const { data } = useInvitation();
  const [flipped, setFlipped] = useState(false);
  const eventDate = new Date(data.eventDateISO);
  const dateLabel = eventDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const dayLabel = eventDate.toLocaleDateString("en-US", { weekday: "long" });
  const timeLabel = eventDate.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  return (
    <section className="bg-ivory px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-5 text-center"
      >
        <EmeraldEyebrow>SAVE THE DATE</EmeraldEyebrow>
        <h2 className="font-cormorant text-3xl italic text-emerald-deep">A Date Worth Keeping</h2>

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="relative mt-2 h-40 w-full max-w-sm touch-manipulation border-0 bg-transparent p-0 [perspective:1200px]"
          aria-label="Tap to reveal the date"
        >
          <motion.div
            className="relative h-full w-full [transform-style:preserve-3d]"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          >
            {/* front */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl border border-emerald/25 bg-gradient-to-br from-white to-ivory-deep shadow-emerald [backface-visibility:hidden]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald/30 font-cormorant text-lg italic text-emerald-deep">
                ?
              </span>
              <span className="font-sans text-[11px] tracking-[0.25em] text-emerald/60">
                TAP TO REVEAL
              </span>
            </div>

            {/* back */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl border border-emerald/25 bg-emerald-deep text-center [backface-visibility:hidden] [transform:rotateY(180deg)]"
            >
              <span className="font-sans text-[10px] tracking-[0.4em] text-ivory/60">THE BIG DAY</span>
              <span className="font-cormorant text-2xl italic text-ivory">{dateLabel}</span>
              <span className="font-sans text-xs tracking-[0.2em] text-ivory/70">
                {dayLabel.toUpperCase()} · {timeLabel}
              </span>
            </div>
          </motion.div>
        </button>

        <span className="font-sans text-[11px] tracking-[0.15em] text-emerald/50">
          {flipped ? "✦ counting every moment until then ✦" : "tap the card to reveal the date"}
        </span>
      </motion.div>
    </section>
  );
}
