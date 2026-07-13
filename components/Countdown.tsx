"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

function getTimeLeft(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown() {
  const { data } = useInvitation();
  const weddingDate = new Date(data.eventDateISO);
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft> | null>(null);

  useEffect(() => {
    setTime(getTimeLeft(weddingDate));
    const id = setInterval(() => setTime(getTimeLeft(weddingDate)), 1000);
    return () => clearInterval(id);
  }, [data.eventDateISO]);

  const blocks = [
    { label: "DAYS", value: time?.days },
    { label: "HOURS", value: time?.hours },
    { label: "MINS", value: time?.minutes },
    { label: "SECS", value: time?.seconds },
  ];

  return (
    <section className="px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-6 text-center"
      >
        <Eyebrow>THE WAIT IS ALMOST OVER</Eyebrow>
        <h2 className="font-serif text-2xl italic text-gold-ivory">Counting Down to Forever</h2>

        <div className="grid w-full grid-cols-4 gap-2.5">
          {blocks.map((b) => (
            <div
              key={b.label}
              className="relative flex flex-col items-center justify-center gap-1 rounded-lg border border-gold/25 bg-panel/70 py-4"
            >
              <span className="font-serif text-2xl tabular-nums text-white">
                {b.value !== undefined ? String(b.value).padStart(2, "0") : "--"}
              </span>
              <span className="font-sans text-[9px] tracking-[0.25em] text-gold/70">{b.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
