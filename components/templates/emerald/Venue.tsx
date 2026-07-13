"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { EmeraldEyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function Venue() {
  const { data } = useInvitation();
  const { venue } = data;
  return (
    <section className="bg-ivory px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-5 text-center"
      >
        <EmeraldEyebrow>WHERE TO FIND US</EmeraldEyebrow>
        <h2 className="font-cormorant text-3xl italic text-emerald-deep">The Venue</h2>
        <div>
          <p className="font-cormorant text-lg italic text-emerald-deep/90">{venue.name}</p>
          <p className="mt-1 font-sans text-xs font-light text-emerald-deep/50">{venue.address}</p>
        </div>

        <div className="relative mt-2 h-52 w-full overflow-hidden rounded-lg border border-emerald/20">
          <div className="absolute inset-0 bg-emerald-mist">
            <div className="absolute inset-0 opacity-[0.4] [background:linear-gradient(rgba(47,82,51,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(47,82,51,0.10)_1px,transparent_1px)] [background-size:22px_22px]" />
          </div>
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
            <MapPin
              className="h-8 w-8 fill-emerald/10 text-emerald-deep drop-shadow-[0_0_8px_rgba(47,82,51,0.35)]"
              strokeWidth={1.4}
            />
            <span className="mt-1 h-2 w-2 rounded-full bg-emerald/40 blur-[2px]" />
          </div>
        </div>

        <a
          href={venue.mapUrl || "https://maps.google.com"}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-emerald-shine px-6 py-3 font-sans text-xs font-semibold tracking-[0.15em] text-ivory shadow-emerald transition-transform touch-manipulation active:scale-95"
        >
          <Navigation className="h-3.5 w-3.5" strokeWidth={2} />
          VIEW ON GOOGLE MAPS
        </a>
      </motion.div>
    </section>
  );
}
