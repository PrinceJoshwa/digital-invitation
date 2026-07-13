"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { EmeraldEyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function MediaShowcase() {
  const { data } = useInvitation();
  const { media } = data;
  const content = (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-emerald-deep">
      {media.posterImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={media.posterImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(123,168,138,0.25),transparent_60%)]" />
      )}
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-ivory/40 bg-emerald-deep/60 backdrop-blur-sm">
          <Play className="ml-0.5 h-5 w-5 fill-ivory text-ivory" strokeWidth={1} />
        </div>
      </div>
      <div className="absolute bottom-3 left-3 font-sans text-[10px] tracking-[0.25em] text-ivory/70">
        {media.label}
      </div>
    </div>
  );
  return (
    <section className="bg-ivory px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-5 text-center"
      >
        <EmeraldEyebrow>OUR STORY, IN MOTION</EmeraldEyebrow>
        <h2 className="font-cormorant text-3xl italic text-emerald-deep">A Glimpse Before the Vows</h2>

        <div className="relative mt-2 w-full overflow-hidden rounded-lg border border-emerald/25 p-1.5">
          {media.videoUrl ? (
            <a href={media.videoUrl} target="_blank" rel="noreferrer" className="block">
              {content}
            </a>
          ) : (
            content
          )}
        </div>

        <p className="mt-1 max-w-xs font-sans text-xs font-light leading-relaxed text-emerald-deep/50">
          Tap to watch how it all began.
        </p>
      </motion.div>
    </section>
  );
}
