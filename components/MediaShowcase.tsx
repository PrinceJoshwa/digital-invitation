"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Eyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function MediaShowcase() {
  const { data } = useInvitation();
  const { media } = data;
  const content = (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[9px] bg-panel">
      {media.posterImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={media.posterImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(212,175,55,0.18),transparent_60%)]" />
      )}
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-ink/60 backdrop-blur-sm">
          <Play className="ml-0.5 h-5 w-5 fill-gold text-gold" strokeWidth={1} />
        </div>
      </div>
      <div className="absolute bottom-3 left-3 font-sans text-[10px] tracking-[0.25em] text-gold-ivory/70">
        {media.label}
      </div>
    </div>
  );
  return (
    <section className="px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-5 text-center"
      >
        <Eyebrow>OUR STORY, IN MOTION</Eyebrow>
        <h2 className="font-serif text-2xl italic text-gold-ivory">A Glimpse Before the Vows</h2>

        <div className="relative mt-2 w-full overflow-hidden rounded-xl border border-gold/40 p-[1.5px]">
          <div className="rounded-[10px] bg-gold-shine p-[1px]">
            {media.videoUrl ? (
              <a href={media.videoUrl} target="_blank" rel="noreferrer" className="block">
                {content}
              </a>
            ) : (
              content
            )}
          </div>
        </div>

        <p className="mt-1 max-w-xs font-sans text-xs font-light leading-relaxed text-gold-ivory/60">
          Tap to watch how a chance meeting became a lifetime of choosing each other.
        </p>
      </motion.div>
    </section>
  );
}
