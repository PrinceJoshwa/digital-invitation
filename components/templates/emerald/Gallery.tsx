"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { EmeraldEyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function Gallery() {
  const { data } = useInvitation();
  const tiles = data.gallery.length > 0 ? data.gallery : Array.from({ length: 5 }).map(() => "");
  return (
    <section className="bg-ivory py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-6 px-6 text-center"
      >
        <EmeraldEyebrow>MOMENTS WE TREASURE</EmeraldEyebrow>
        <h2 className="font-cormorant text-3xl italic text-emerald-deep">The Gallery</h2>
      </motion.div>

      <div className="mt-6 flex gap-3 overflow-x-auto px-6 pb-2 no-scrollbar">
        {tiles.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
            className="relative flex h-40 w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-emerald/15 bg-white"
          >
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <Heart className="h-4 w-4 text-emerald/25" strokeWidth={1} />
            )}
          </motion.div>
        ))}
      </div>
      {data.gallery.length === 0 && (
        <p className="mt-3 text-center font-sans text-[11px] text-emerald-deep/35">
          more photos to be added soon
        </p>
      )}
    </section>
  );
}
