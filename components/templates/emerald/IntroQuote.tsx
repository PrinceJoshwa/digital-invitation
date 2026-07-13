"use client";

import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import { useInvitation } from "@/context/InvitationContext";

export default function IntroQuote() {
  const { data } = useInvitation();
  return (
    <section className="bg-ivory px-10 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-6"
      >
        <Leaf className="h-5 w-5 text-emerald/60" strokeWidth={1.25} />
        <p className="font-cormorant text-2xl italic leading-relaxed text-emerald-deep/90">
          &ldquo;{data.quote}&rdquo;
        </p>
        <Leaf className="h-5 w-5 rotate-180 text-emerald/60" strokeWidth={1.25} />
      </motion.div>
    </section>
  );
}
