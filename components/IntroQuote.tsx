"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useInvitation } from "@/context/InvitationContext";

export default function IntroQuote() {
  const { data } = useInvitation();
  return (
    <section className="px-10 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-6"
      >
        <Sparkles className="h-5 w-5 text-gold/70" strokeWidth={1.25} />
        <p className="font-serif text-xl italic leading-relaxed text-gold-ivory/90">
          &ldquo;{data.quote}&rdquo;
        </p>
        <Sparkles className="h-5 w-5 text-gold/70" strokeWidth={1.25} />
      </motion.div>
    </section>
  );
}
