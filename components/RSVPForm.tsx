"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { Eyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

export default function RSVPForm() {
  const { data } = useInvitation();
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [attending, setAttending] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("submitting");
    window.setTimeout(() => setStatus("done"), 1200);
  };

  return (
    <section className="px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-5 text-center"
      >
        <Eyebrow>{data.rsvp.subtext.toUpperCase()}</Eyebrow>
        <h2 className="font-serif text-2xl italic text-gold-ivory">{data.rsvp.heading}</h2>

        <div className="relative mt-2 w-full rounded-xl border border-gold/25 bg-panel/60 p-5 corner-flourish">
          <AnimatePresence mode="wait">
            {status === "done" ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 py-10 text-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50">
                  <Check className="h-5 w-5 text-gold" strokeWidth={2} />
                </span>
                <p className="font-serif text-lg italic text-gold-ivory">
                  Thank you for your reply
                </p>
                <p className="max-w-[220px] font-sans text-xs font-light text-gold-ivory/55">
                  We've received your response and look forward to celebrating with you.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 text-left"
              >
                <Field label="Full Name">
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-transparent font-sans text-sm text-gold-ivory placeholder:text-gold-ivory/25 focus:outline-none"
                  />
                </Field>

                <Field label="Email">
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-transparent font-sans text-sm text-gold-ivory placeholder:text-gold-ivory/25 focus:outline-none"
                  />
                </Field>

                <Field label="Will you be attending?">
                  <select
                    value={attending}
                    onChange={(e) => setAttending(e.target.value)}
                    className="w-full appearance-none bg-transparent font-sans text-sm text-gold-ivory focus:outline-none [&>option]:bg-panel"
                  >
                    <option value="" disabled className="text-gold-ivory/30">
                      Select an option
                    </option>
                    <option value="yes">Joyfully accepts</option>
                    <option value="no">Regretfully declines</option>
                    <option value="maybe">Not sure yet</option>
                  </select>
                </Field>

                <Field label="Your Wishes">
                  <textarea
                    rows={3}
                    placeholder="Leave the couple a note..."
                    className="w-full resize-none bg-transparent font-sans text-sm text-gold-ivory placeholder:text-gold-ivory/25 focus:outline-none"
                  />
                </Field>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gold-shine py-3.5 font-sans text-xs font-semibold tracking-[0.2em] text-[#241a05] shadow-gold transition-transform touch-manipulation active:scale-95 disabled:opacity-70"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> SENDING
                    </>
                  ) : (
                    "SEND RSVP"
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block border-b border-gold/20 pb-2.5 focus-within:border-gold/60">
      <span className="mb-1.5 block font-sans text-[9px] tracking-[0.25em] text-gold/60">
        {label.toUpperCase()}
      </span>
      {children}
    </label>
  );
}
