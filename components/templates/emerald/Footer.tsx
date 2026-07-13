"use client";

import { motion } from "framer-motion";
import { EmeraldDivider } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";
import { getCoupleInitials } from "@/lib/invitation-data";

export default function Footer() {
  const { data } = useInvitation();
  const initials = getCoupleInitials(data);
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1 }}
      className="flex flex-col items-center gap-4 bg-ivory px-6 pb-16 pt-4 text-center"
    >
      <EmeraldDivider />
      <span className="font-cormorant text-3xl italic text-emerald-gradient-static">{initials}</span>
      <p className="font-sans text-[10px] tracking-[0.3em] text-emerald/50">
        {data.footer.hashtag || "#OURWEDDINGDAY"}
      </p>
      <p className="mt-2 font-sans text-[10px] font-light text-emerald-deep/40">{data.footer.note}</p>
    </motion.footer>
  );
}
