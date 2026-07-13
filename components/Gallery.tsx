"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Eyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function Gallery() {
  const { data } = useInvitation();
  const tiles = data.gallery.length > 0 ? data.gallery : Array.from({ length: 6 }).map(() => "");
  return (
    <section className="px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-6 text-center"
      >
        <Eyebrow>MOMENTS WE TREASURE</Eyebrow>
        <h2 className="font-serif text-2xl italic text-gold-ivory">The Gallery</h2>

        <div className="grid w-full grid-cols-3 gap-2">
          {tiles.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className={`relative flex items-center justify-center overflow-hidden rounded-md border border-gold/20 bg-panel ${
                i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
              }`}
            >
              {src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.12),transparent_70%)]" />
                  <Heart className="h-4 w-4 text-gold/30" strokeWidth={1} />
                </>
              )}
            </motion.div>
          ))}
        </div>
        {data.gallery.length === 0 && (
          <p className="font-sans text-[11px] text-gold-ivory/45">more photos to be added soon</p>
        )}
      </motion.div>
    </section>
  );
}
