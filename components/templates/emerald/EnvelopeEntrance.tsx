// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useInvitation } from "@/context/InvitationContext";
// import { getCoupleInitials } from "@/lib/invitation-data";

// export default function EnvelopeEntrance({
//   children,
//   autoOpen = false,
// }: {
//   children: React.ReactNode;
//   autoOpen?: boolean;
// }) {
//   const { data } = useInvitation();
//   const [stage, setStage] = useState<"closed" | "opening" | "open">(autoOpen ? "open" : "closed");
//   const initials = getCoupleInitials(data);

//   const handleOpen = () => {
//     if (stage !== "closed") return;
//     setStage("opening");
//     window.setTimeout(() => setStage("open"), 1100);
//   };

//   return (
//     <div className={`relative w-full overflow-hidden bg-ivory ${autoOpen ? "" : "min-h-app"}`}>
//       <motion.div
//         initial={{ opacity: 0, scale: 0.98 }}
//         animate={stage === "open" ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
//         transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
//       >
//         {children}
//       </motion.div>

//       <AnimatePresence>
//         {stage !== "open" && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center bg-ivory px-8 [perspective:1400px]">
//             <motion.div
//               animate={stage === "opening" ? { opacity: 0 } : { opacity: 1 }}
//               transition={{ duration: 0.5, delay: 0.7 }}
//               className="relative w-full max-w-[280px]"
//             >
//               {/* envelope body */}
//               <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md border border-emerald/25 bg-gradient-to-b from-white to-ivory-deep shadow-[0_20px_60px_-20px_rgba(31,61,38,0.35)]">
//                 <div className="absolute inset-3 border border-emerald/15" />
//                 <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 pt-6 text-center">
//                   <span className="font-sans text-[9px] tracking-[0.4em] text-emerald/60">
//                     AN INVITATION FOR
//                   </span>
//                   <span className="font-cormorant text-2xl italic text-emerald-gradient-static">
//                     You &amp; Yours
//                   </span>
//                 </div>
//                 {/* bottom triangle fold lines */}
//                 <svg
//                   className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 w-full"
//                   viewBox="0 0 300 100"
//                   preserveAspectRatio="none"
//                 >
//                   <path d="M0,0 L150,90 L300,0" fill="none" stroke="#2F5233" strokeOpacity="0.15" />
//                 </svg>
//               </div>

//               {/* flap */}
//               <motion.div
//                 className="absolute inset-x-0 top-0 origin-top"
//                 style={{ transformStyle: "preserve-3d" }}
//                 animate={stage === "opening" ? { rotateX: -170 } : { rotateX: 0 }}
//                 transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
//               >
//                 <svg viewBox="0 0 300 110" className="w-full drop-shadow-[0_6px_10px_rgba(31,61,38,0.15)]">
//                   <path
//                     d="M0,0 L300,0 L150,100 Z"
//                     fill="#F3EEE2"
//                     stroke="#2F5233"
//                     strokeOpacity="0.2"
//                   />
//                 </svg>
//               </motion.div>

//               {/* wax seal, tap target */}
//               <motion.button
//                 type="button"
//                 aria-label="Break the seal to open your invitation"
//                 onClick={handleOpen}
//                 className="group absolute left-1/2 top-[34%] z-10 -translate-x-1/2 -translate-y-1/2 touch-manipulation focus:outline-none"
//                 animate={stage === "opening" ? { scale: 0.6, opacity: 0, rotate: 25 } : { scale: 1, opacity: 1 }}
//                 transition={{ duration: 0.45 }}
//               >
//                 <WaxSeal initials={initials} />
//               </motion.button>
//             </motion.div>

//             <motion.p
//               animate={stage === "opening" ? { opacity: 0 } : { opacity: 1 }}
//               transition={{ duration: 0.4 }}
//               className="absolute bottom-14 font-sans text-[10px] tracking-[0.4em] text-emerald/60"
//             >
//               TAP THE SEAL TO OPEN
//             </motion.p>
//           </div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// function WaxSeal({ initials }: { initials: string }) {
//   return (
//     <svg width="64" height="64" viewBox="0 0 64 64" className="drop-shadow-[0_4px_10px_rgba(31,61,38,0.4)]">
//       <defs>
//         <radialGradient id="waxGradient" cx="35%" cy="30%" r="70%">
//           <stop offset="0%" stopColor="#4a7d54" />
//           <stop offset="60%" stopColor="#2F5233" />
//           <stop offset="100%" stopColor="#1F3D26" />
//         </radialGradient>
//       </defs>
//       <circle cx="32" cy="32" r="30" fill="url(#waxGradient)" />
//       <circle cx="32" cy="32" r="30" fill="none" stroke="#1F3D26" strokeWidth="0.5" opacity="0.6" />
//       <circle cx="32" cy="32" r="24" fill="none" stroke="#F3EEE2" strokeWidth="0.6" opacity="0.5" />
//       <text
//         x="32"
//         y="38"
//         textAnchor="middle"
//         fontFamily="var(--font-cormorant), serif"
//         fontStyle="italic"
//         fontSize="20"
//         fill="#F3EEE2"
//       >
//         {initials}
//       </text>
//     </svg>
//   );
// }
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInvitation } from "@/context/InvitationContext";
import { getCoupleInitials } from "@/lib/invitation-data";

export default function EnvelopeEntrance({
  children,
  autoOpen = false,
}: {
  children: React.ReactNode;
  autoOpen?: boolean;
}) {
  const { data } = useInvitation();
  const [stage, setStage] = useState<"closed" | "opening" | "open">(autoOpen ? "open" : "closed");
  const initials = getCoupleInitials(data);

  const handleOpen = () => {
    if (stage !== "closed") return;
    setStage("opening");
    window.setTimeout(() => setStage("open"), 1100);
  };

  return (
    <div className={`relative w-full overflow-hidden bg-ivory ${autoOpen ? "" : "min-h-app"}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={stage === "open" ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
      >
        {children}
      </motion.div>

      <AnimatePresence>
        {stage !== "open" && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-ivory px-8 [perspective:1400px]">
            <motion.div
              animate={stage === "opening" ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="relative w-full max-w-[280px]"
            >
              {/* envelope body */}
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md border border-emerald/25 bg-gradient-to-b from-white to-ivory-deep shadow-[0_20px_60px_-20px_rgba(31,61,38,0.35)]">
                <div className="absolute inset-3 border border-emerald/15" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 pt-6 text-center">
                  <span className="font-sans text-[9px] tracking-[0.4em] text-emerald/60">
                    AN INVITATION FOR
                  </span>
                  <span className="font-cormorant text-2xl italic text-emerald-gradient-static">
                    You &amp; Yours
                  </span>
                </div>
                {/* bottom triangle fold lines */}
                <svg
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 w-full"
                  viewBox="0 0 300 100"
                  preserveAspectRatio="none"
                >
                  <path d="M0,0 L150,90 L300,0" fill="none" stroke="#2F5233" strokeOpacity="0.15" />
                </svg>
              </div>

              {/* flap */}
              <motion.div
                className="absolute inset-x-0 top-0 origin-top"
                style={{ transformStyle: "preserve-3d" }}
                animate={stage === "opening" ? { rotateX: -170 } : { rotateX: 0 }}
                transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
              >
                <svg viewBox="0 0 300 110" className="w-full drop-shadow-[0_6px_10px_rgba(31,61,38,0.15)]">
                  <path
                    d="M0,0 L300,0 L150,100 Z"
                    fill="#F3EEE2"
                    stroke="#2F5233"
                    strokeOpacity="0.2"
                  />
                </svg>
              </motion.div>

              {/* wax seal, tap target */}
              {/* Added a wrapper div to protect Tailwind's transform centering from Framer Motion's overrides */}
              <div className="absolute left-1/2 top-[34%] z-10 -translate-x-1/2 -translate-y-1/2">
                <motion.button
                  type="button"
                  aria-label="Break the seal to open your invitation"
                  onClick={handleOpen}
                  className="group touch-manipulation focus:outline-none"
                  animate={stage === "opening" ? { scale: 0.6, opacity: 0, rotate: 25 } : { scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <WaxSeal initials={initials} />
                </motion.button>
              </div>
            </motion.div>

            <motion.p
              animate={stage === "opening" ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="absolute bottom-14 font-sans text-[10px] tracking-[0.4em] text-emerald/60"
            >
              TAP THE SEAL TO OPEN
            </motion.p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function WaxSeal({ initials }: { initials: string }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" className="drop-shadow-[0_4px_10px_rgba(31,61,38,0.4)]">
      <defs>
        <radialGradient id="waxGradient" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#4a7d54" />
          <stop offset="60%" stopColor="#2F5233" />
          <stop offset="100%" stopColor="#1F3D26" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#waxGradient)" />
      <circle cx="32" cy="32" r="30" fill="none" stroke="#1F3D26" strokeWidth="0.5" opacity="0.6" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="#F3EEE2" strokeWidth="0.6" opacity="0.5" />
      <text
        x="32"
        y="38"
        textAnchor="middle"
        fontFamily="var(--font-cormorant), serif"
        fontStyle="italic"
        fontSize="20"
        fill="#F3EEE2"
      >
        {initials}
      </text>
    </svg>
  );
}