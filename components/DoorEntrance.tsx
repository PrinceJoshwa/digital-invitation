// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useInvitation } from "@/context/InvitationContext";
// import { getCoupleInitials } from "@/lib/invitation-data";

// export default function DoorEntrance({
//   children,
//   autoOpen = false,
// }: {
//   children: React.ReactNode;
//   autoOpen?: boolean;
// }) {
//   const { data } = useInvitation();
//   const [stage, setStage] = useState<"closed" | "untying" | "open">(autoOpen ? "open" : "closed");
//   const initials = getCoupleInitials(data);
//   const dateLabel = new Date(data.eventDateISO).toLocaleDateString("en-US", {
//     month: "short",
//     year: "numeric",
//   });

//   const handleUntie = () => {
//     if (stage !== "closed") return;
//     setStage("untying");
//     window.setTimeout(() => setStage("open"), 900);
//   };

//   return (
//     <div className={`relative w-full overflow-hidden bg-ink ${autoOpen ? "" : "min-h-app"}`}>
//       {/* Site content sits underneath, gently revealed as doors part */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0.98 }}
//         animate={stage === "open" ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
//         transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
//       >
//         {children}
//       </motion.div>

//       <AnimatePresence>
//         {stage !== "open" && (
//           <div className="fixed inset-0 z-50 [perspective:1600px]">
//             {/* ambient dust of gold light */}
//             <div className="pointer-events-none absolute inset-0 overflow-hidden">
//               {Array.from({ length: 14 }).map((_, i) => (
//                 <span
//                   key={i}
//                   className="absolute h-[3px] w-[3px] rounded-full bg-gold-light animate-twinkle"
//                   style={{
//                     left: `${(i * 37) % 100}%`,
//                     top: `${(i * 53) % 100}%`,
//                     animationDelay: `${(i % 7) * 0.4}s`,
//                   }}
//                 />
//               ))}
//             </div>

//             {/* Left door */}
//             <motion.div
//               className="absolute inset-y-0 left-0 w-1/2 origin-left"
//               style={{ transformStyle: "preserve-3d" }}
//               animate={
//                 stage === "untying"
//                   ? { rotateY: -78, boxShadow: "0 0 80px rgba(0,0,0,0.6)" }
//                   : { rotateY: 0 }
//               }
//               transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1], delay: stage === "untying" ? 0.55 : 0 }}
//             >
//               <div className="relative h-full w-full bg-gradient-to-br from-[#141311] via-[#0d0c0b] to-[#0a0a0a] border-r border-gold/25">
//                 <div className="absolute inset-3 border border-gold/20" />
//                 <div className="absolute inset-6 border border-gold/10" />
//                 <div className="absolute right-6 top-1/2 h-16 w-[2px] -translate-y-1/2 bg-gold-shine" />
//               </div>
//             </motion.div>

//             {/* Right door */}
//             <motion.div
//               className="absolute inset-y-0 right-0 w-1/2 origin-right"
//               style={{ transformStyle: "preserve-3d" }}
//               animate={
//                 stage === "untying"
//                   ? { rotateY: 78, boxShadow: "0 0 80px rgba(0,0,0,0.6)" }
//                   : { rotateY: 0 }
//               }
//               transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1], delay: stage === "untying" ? 0.55 : 0 }}
//             >
//               <div className="relative h-full w-full bg-gradient-to-bl from-[#141311] via-[#0d0c0b] to-[#0a0a0a] border-l border-gold/25">
//                 <div className="absolute inset-3 border border-gold/20" />
//                 <div className="absolute inset-6 border border-gold/10" />
//                 <div className="absolute left-6 top-1/2 h-16 w-[2px] -translate-y-1/2 bg-gold-shine" />
//               </div>
//             </motion.div>

//             {/* Monogram + names, centered on the seam */}
//             <motion.div
//               className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center"
//               animate={stage === "untying" ? { opacity: 0 } : { opacity: 1 }}
//               transition={{ duration: 0.4 }}
//             >
//               <span className="font-sans text-[10px] tracking-[0.5em] text-gold/70">
//                 THE WEDDING OF
//               </span>
//               <div className="flex items-center gap-3">
//                 <span className="h-px w-8 bg-gold/40" />
//                 <span className="font-serif text-2xl italic text-gold-gradient-static">{initials}</span>
//                 <span className="h-px w-8 bg-gold/40" />
//               </div>
//               <span className="mt-2 font-sans text-[10px] tracking-[0.35em] text-gold/50">
//                 {dateLabel.toUpperCase()}
//               </span>
//             </motion.div>

//             {/* The ribbon + bow, tap target */}
//             <motion.button
//               type="button"
//               aria-label="Untie the ribbon to open your invitation"
//               onClick={handleUntie}
//               className="group absolute inset-x-0 top-[62%] z-10 flex -translate-y-1/2 flex-col items-center touch-manipulation focus:outline-none"
//               animate={stage === "untying" ? { opacity: 0, scale: 0.85 } : { opacity: 1, scale: 1 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="relative flex w-full items-center justify-center">
//                 <span className="h-[3px] w-full bg-gold-shine shadow-gold" />
//                 <span className="absolute h-14 w-14 rounded-full border border-gold/40 bg-ink/60 backdrop-blur-sm transition-transform duration-300 group-touch-manipulation active:scale-90" />
//                 <RibbonBow />
//               </div>
//               <span className="mt-5 font-sans text-[10px] tracking-[0.4em] text-gold-light/80 animate-pulse">
//                 TOUCH THE RIBBON
//               </span>
//             </motion.button>
//           </div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// function RibbonBow() {
//   return (
//     <svg
//       width="56"
//       height="40"
//       viewBox="0 0 56 40"
//       fill="none"
//       className="relative drop-shadow-[0_0_12px_rgba(212,175,55,0.45)]"
//     >
//       <defs>
//         <linearGradient id="bowGold" x1="0" y1="0" x2="56" y2="40" gradientUnits="userSpaceOnUse">
//           <stop stopColor="#FCF6BA" />
//           <stop offset="0.5" stopColor="#D4AF37" />
//           <stop offset="1" stopColor="#8a6a20" />
//         </linearGradient>
//       </defs>
//       <path
//         d="M28 20 C18 4, 2 6, 4 18 C5 26, 18 24, 28 20 Z"
//         fill="url(#bowGold)"
//         stroke="#8a6a20"
//         strokeWidth="0.5"
//       />
//       <path
//         d="M28 20 C38 4, 54 6, 52 18 C51 26, 38 24, 28 20 Z"
//         fill="url(#bowGold)"
//         stroke="#8a6a20"
//         strokeWidth="0.5"
//       />
//       <circle cx="28" cy="20" r="4.5" fill="url(#bowGold)" stroke="#8a6a20" strokeWidth="0.5" />
//       <path d="M25 23 L20 36 L25 34 L28 39 L31 34 L36 36 L31 23 Z" fill="url(#bowGold)" opacity="0.9" />
//     </svg>
//   );
// }

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInvitation } from "@/context/InvitationContext";
import { getCoupleInitials } from "@/lib/invitation-data";

export default function DoorEntrance({
  children,
  autoOpen = false,
}: {
  children: React.ReactNode;
  autoOpen?: boolean;
}) {
  const { data } = useInvitation();
  const [stage, setStage] = useState<"closed" | "untying" | "open">(autoOpen ? "open" : "closed");
  const initials = getCoupleInitials(data);
  const dateLabel = new Date(data.eventDateISO).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  const handleUntie = () => {
    if (stage !== "closed") return;
    setStage("untying");
    
    // MATCHED TIMING: Ribbon takes 0.5s + Doors take 1.15s = 1.65s total.
    // Unmount at 1800ms to let the animation finish gracefully.
    window.setTimeout(() => setStage("open"), 1800);
  };

  return (
    <div className={`relative w-full overflow-hidden bg-ink ${autoOpen ? "" : "min-h-app"}`}>
      {/* Site content sits underneath, gently revealed as doors part */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={stage === "open" ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        {children}
      </motion.div>

      <AnimatePresence>
        {stage !== "open" && (
          <div className="fixed inset-0 z-50 [perspective:1600px]">
            {/* ambient dust of gold light */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {Array.from({ length: 14 }).map((_, i) => (
                <span
                  key={i}
                  className="absolute h-[3px] w-[3px] rounded-full bg-gold-light animate-twinkle"
                  style={{
                    left: `${(i * 37) % 100}%`,
                    top: `${(i * 53) % 100}%`,
                    animationDelay: `${(i % 7) * 0.4}s`,
                  }}
                />
              ))}
            </div>

            {/* Left door */}
            <motion.div
              className="absolute inset-y-0 left-0 w-1/2 origin-left"
              style={{ transformStyle: "preserve-3d" }}
              animate={
                stage === "untying"
                  // Swings deeply inward to completely clear the screen
                  ? { rotateY: 105, boxShadow: "0 0 80px rgba(0,0,0,0.6)" }
                  : { rotateY: 0 }
              }
              transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1], delay: stage === "untying" ? 0.55 : 0 }}
            >
              <div className="relative h-full w-full bg-gradient-to-br from-[#141311] via-[#0d0c0b] to-[#0a0a0a] border-r border-gold/25">
                <div className="absolute inset-3 border border-gold/20" />
                <div className="absolute inset-6 border border-gold/10" />
                <div className="absolute right-6 top-1/2 h-16 w-[2px] -translate-y-1/2 bg-gold-shine" />
              </div>
            </motion.div>

            {/* Right door */}
            <motion.div
              className="absolute inset-y-0 right-0 w-1/2 origin-right"
              style={{ transformStyle: "preserve-3d" }}
              animate={
                stage === "untying"
                  // Swings deeply inward to completely clear the screen
                  ? { rotateY: -105, boxShadow: "0 0 80px rgba(0,0,0,0.6)" }
                  : { rotateY: 0 }
              }
              transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1], delay: stage === "untying" ? 0.55 : 0 }}
            >
              <div className="relative h-full w-full bg-gradient-to-bl from-[#141311] via-[#0d0c0b] to-[#0a0a0a] border-l border-gold/25">
                <div className="absolute inset-3 border border-gold/20" />
                <div className="absolute inset-6 border border-gold/10" />
                <div className="absolute left-6 top-1/2 h-16 w-[2px] -translate-y-1/2 bg-gold-shine" />
              </div>
            </motion.div>

            {/* Monogram + names, centered on the seam */}
            <motion.div
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center"
              animate={stage === "untying" ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <span className="font-sans text-[10px] tracking-[0.5em] text-gold/70">
                THE WEDDING OF
              </span>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold/40" />
                <span className="font-serif text-2xl italic text-gold-gradient-static">{initials}</span>
                <span className="h-px w-8 bg-gold/40" />
              </div>
              <span className="mt-2 font-sans text-[10px] tracking-[0.35em] text-gold/50">
                {dateLabel.toUpperCase()}
              </span>
            </motion.div>

            {/* The ribbon + bow, tap target */}
            <motion.button
              type="button"
              aria-label="Untie the ribbon to open your invitation"
              onClick={handleUntie}
              className="group absolute inset-x-0 top-[62%] z-10 flex -translate-y-1/2 flex-col items-center touch-manipulation focus:outline-none"
              animate={stage === "untying" ? { opacity: 0, scale: 0.85 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative flex w-full items-center justify-center">
                <span className="h-[3px] w-full bg-gold-shine shadow-gold" />
                <span className="absolute h-14 w-14 rounded-full border border-gold/40 bg-ink/60 backdrop-blur-sm transition-transform duration-300 group-touch-manipulation active:scale-90" />
                <RibbonBow />
              </div>
              <span className="mt-5 font-sans text-[10px] tracking-[0.4em] text-gold-light/80 animate-pulse">
                TOUCH THE RIBBON
              </span>
            </motion.button>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RibbonBow() {
  return (
    <svg
      width="56"
      height="40"
      viewBox="0 0 56 40"
      fill="none"
      className="relative drop-shadow-[0_0_12px_rgba(212,175,55,0.45)]"
    >
      <defs>
        <linearGradient id="bowGold" x1="0" y1="0" x2="56" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FCF6BA" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#8a6a20" />
        </linearGradient>
      </defs>
      <path
        d="M28 20 C18 4, 2 6, 4 18 C5 26, 18 24, 28 20 Z"
        fill="url(#bowGold)"
        stroke="#8a6a20"
        strokeWidth="0.5"
      />
      <path
        d="M28 20 C38 4, 54 6, 52 18 C51 26, 38 24, 28 20 Z"
        fill="url(#bowGold)"
        stroke="#8a6a20"
        strokeWidth="0.5"
      />
      <circle cx="28" cy="20" r="4.5" fill="url(#bowGold)" stroke="#8a6a20" strokeWidth="0.5" />
      <path d="M25 23 L20 36 L25 34 L28 39 L31 34 L36 36 L31 23 Z" fill="url(#bowGold)" opacity="0.9" />
    </svg>
  );
}