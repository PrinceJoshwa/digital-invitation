"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { Eyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function Venue() {
  const { data } = useInvitation();
  const { venue } = data;
  return (
    <section className="px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-5 text-center"
      >
        <Eyebrow>WHERE TO FIND US</Eyebrow>
        <h2 className="font-serif text-2xl italic text-gold-ivory">The Venue</h2>
        <div>
          <p className="font-serif text-lg italic text-gold-ivory/90">{venue.name}</p>
          <p className="mt-1 font-sans text-xs font-light text-gold-ivory/55">
            {venue.address}
          </p>
        </div>

        <div className="relative mt-2 h-52 w-full overflow-hidden rounded-xl border border-gold/30">
          <div className="absolute inset-0 bg-[#141311]">
            <div className="absolute inset-0 opacity-[0.35] [background:linear-gradient(rgba(212,175,55,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.12)_1px,transparent_1px)] [background-size:22px_22px]" />
            <div className="absolute left-1/3 top-0 h-full w-px bg-gold/15" />
            <div className="absolute left-2/3 top-0 h-full w-px bg-gold/15" />
            <div className="absolute top-1/2 left-0 h-px w-full bg-gold/15" />
          </div>
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
            <MapPin className="h-8 w-8 fill-gold/20 text-gold drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]" strokeWidth={1.4} />
            <span className="mt-1 h-2 w-2 rounded-full bg-gold/40 blur-[2px]" />
          </div>
        </div>

        <a
          href={venue.mapUrl || "https://maps.google.com"}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-gold-shine px-6 py-3 font-sans text-xs font-semibold tracking-[0.15em] text-[#241a05] shadow-gold transition-transform touch-manipulation active:scale-95"
        >
          <Navigation className="h-3.5 w-3.5" strokeWidth={2} />
          VIEW ON GOOGLE MAPS
        </a>
      </motion.div>
    </section>
  );
}
