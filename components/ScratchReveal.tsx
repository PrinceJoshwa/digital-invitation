// "use client";

// import { useCallback, useEffect, useRef, useState } from "react";
// import { motion } from "framer-motion";
// import { Eyebrow } from "./Ornament";
// import { useInvitation } from "@/context/InvitationContext";

// const REVEAL_THRESHOLD = 0.55;

// export default function ScratchReveal() {
//   const { data } = useInvitation();
//   const eventDate = new Date(data.eventDateISO);
//   const dateLabel = eventDate.toLocaleDateString("en-US", {
//     month: "long",
//     day: "numeric",
//     year: "numeric",
//   });
//   const dayLabel = eventDate.toLocaleDateString("en-US", { weekday: "long" });
//   const timeLabel = eventDate.toLocaleTimeString("en-US", {
//     hour: "numeric",
//     minute: "2-digit",
//   });
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const isScratching = useRef(false);
//   const [revealed, setRevealed] = useState(false);
//   const [started, setStarted] = useState(false);

//   const drawOverlay = useCallback((canvas: HTMLCanvasElement) => {
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;
//     const { width, height } = canvas;

//     const gradient = ctx.createLinearGradient(0, 0, width, height);
//     gradient.addColorStop(0, "#8a6a20");
//     gradient.addColorStop(0.25, "#D4AF37");
//     gradient.addColorStop(0.5, "#FCF6BA");
//     gradient.addColorStop(0.75, "#BF953F");
//     gradient.addColorStop(1, "#8a6a20");
//     ctx.fillStyle = gradient;
//     ctx.fillRect(0, 0, width, height);

//     // fine noise texture so the foil doesn't look flat
//     ctx.globalAlpha = 0.06;
//     for (let i = 0; i < 900; i++) {
//       ctx.fillStyle = i % 2 === 0 ? "#000000" : "#ffffff";
//       ctx.fillRect(Math.random() * width, Math.random() * height, 1.4, 1.4);
//     }
//     ctx.globalAlpha = 1;

//     ctx.fillStyle = "rgba(10,10,10,0.75)";
//     ctx.font = "600 15px Inter, sans-serif";
//     ctx.textAlign = "center";
//     ctx.textBaseline = "middle";
//     ctx.letterSpacing = "3px";
//     ctx.fillText("SCRATCH TO REVEAL", width / 2, height / 2 - 10);
//     ctx.font = "400 22px Inter, sans-serif";
//     ctx.letterSpacing = "0px";
//     ctx.fillText("✦", width / 2, height / 2 + 20);
//   }, []);

//   const setupCanvas = useCallback(() => {
//     const canvas = canvasRef.current;
//     const container = containerRef.current;
//     if (!canvas || !container) return;
//     const dpr = window.devicePixelRatio || 1;
//     const rect = container.getBoundingClientRect();
//     canvas.width = rect.width * dpr;
//     canvas.height = rect.height * dpr;
//     canvas.style.width = `${rect.width}px`;
//     canvas.style.height = `${rect.height}px`;
//     const ctx = canvas.getContext("2d");
//     if (ctx) ctx.scale(dpr, dpr);
//     drawOverlay(canvas);
//   }, [drawOverlay]);

//   useEffect(() => {
//     setupCanvas();
//     window.addEventListener("resize", setupCanvas);
//     return () => window.removeEventListener("resize", setupCanvas);
//   }, [setupCanvas]);

//   const getPos = (canvas: HTMLCanvasElement, clientX: number, clientY: number) => {
//     const rect = canvas.getBoundingClientRect();
//     return { x: clientX - rect.left, y: clientY - rect.top };
//   };

//   const scratchAt = (x: number, y: number) => {
//     const canvas = canvasRef.current;
//     if (!canvas || revealed) return;
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;
//     ctx.globalCompositeOperation = "destination-out";
//     ctx.beginPath();
//     ctx.arc(x, y, 26, 0, Math.PI * 2);
//     ctx.fill();
//     ctx.globalCompositeOperation = "source-over";
//   };

//   const checkCleared = () => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;
//     const { width, height } = canvas;
//     const sampleStep = 8;
//     let transparent = 0;
//     let total = 0;
//     const data = ctx.getImageData(0, 0, width, height).data;
//     for (let i = 0; i < data.length; i += 4 * sampleStep) {
//       total++;
//       if (data[i + 3] < 40) transparent++;
//     }
//     if (total > 0 && transparent / total > REVEAL_THRESHOLD) {
//       setRevealed(true);
//     }
//   };

//   const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
//     isScratching.current = true;
//     setStarted(true);
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const { x, y } = getPos(canvas, e.clientX, e.clientY);
//     scratchAt(x, y);
//   };

//   const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
//     if (!isScratching.current) return;
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const { x, y } = getPos(canvas, e.clientX, e.clientY);
//     scratchAt(x, y);
//   };

//   const handlePointerUp = () => {
//     if (isScratching.current) checkCleared();
//     isScratching.current = false;
//   };

//   return (
//     <section className="px-6 py-16">
//       <motion.div
//         initial={{ opacity: 0, y: 24 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.4 }}
//         transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
//         className="flex flex-col items-center gap-5 text-center"
//       >
//         <Eyebrow>SAVE THE DATE</Eyebrow>
//         <h2 className="font-serif text-2xl italic text-gold-ivory">A Moment Worth Uncovering</h2>

//         <div
//           ref={containerRef}
//           className="relative mt-2 h-40 w-full max-w-sm select-none overflow-hidden rounded-xl border border-gold/30 shadow-gold corner-flourish"
//         >
//           {/* revealed content underneath */}
//           <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-panel px-6 text-center">
//             <span className="font-sans text-[10px] tracking-[0.4em] text-gold/60">THE BIG DAY</span>
//             <span className="font-serif text-2xl italic text-gold-gradient-static">
//               {dateLabel}
//             </span>
//             <span className="font-sans text-xs tracking-[0.2em] text-gold-ivory/70">
//               {dayLabel.toUpperCase()} · {timeLabel}
//             </span>
//           </div>

//           <motion.canvas
//             ref={canvasRef}
//             onPointerDown={handlePointerDown}
//             onPointerMove={handlePointerMove}
//             onPointerUp={handlePointerUp}
//             onPointerLeave={handlePointerUp}
//             animate={revealed ? { opacity: 0 } : { opacity: 1 }}
//             transition={{ duration: 0.6 }}
//             className="absolute inset-0 h-full w-full touch-none"
//             style={{ pointerEvents: revealed ? "none" : "auto" }}
//           />
//         </div>

//         <span className="font-sans text-[11px] tracking-[0.15em] text-gold/50">
//           {revealed ? "✦ every second brings them closer ✦" : started ? "keep going…" : "swipe your finger across the gold"}
//         </span>
//       </motion.div>
//     </section>
//   );
// }

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Eyebrow } from "./Ornament";
import { useInvitation } from "@/context/InvitationContext";

const REVEAL_THRESHOLD = 0.55;

export default function ScratchReveal() {
  const { data } = useInvitation();
  const eventDate = new Date(data.eventDateISO);
  const dateLabel = eventDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const dayLabel = eventDate.toLocaleDateString("en-US", { weekday: "long" });
  const timeLabel = eventDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isScratching = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [started, setStarted] = useState(false);

  // Added logicalWidth & logicalHeight back to fix mobile text disappearing
  const drawOverlay = useCallback((canvas: HTMLCanvasElement, logicalWidth: number, logicalHeight: number) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, 0, logicalWidth, logicalHeight);
    gradient.addColorStop(0, "#8a6a20");
    gradient.addColorStop(0.25, "#D4AF37");
    gradient.addColorStop(0.5, "#FCF6BA");
    gradient.addColorStop(0.75, "#BF953F");
    gradient.addColorStop(1, "#8a6a20");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, logicalWidth, logicalHeight);

    // fine noise texture so the foil doesn't look flat
    ctx.globalAlpha = 0.06;
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#000000" : "#ffffff";
      ctx.fillRect(Math.random() * logicalWidth, Math.random() * logicalHeight, 1.4, 1.4);
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = "rgba(10,10,10,0.75)";
    ctx.font = "600 15px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.letterSpacing = "3px";
    ctx.fillText("SCRATCH TO REVEAL", logicalWidth / 2, logicalHeight / 2 - 10);
    ctx.font = "400 22px Inter, sans-serif";
    ctx.letterSpacing = "0px";
    ctx.fillText("✦", logicalWidth / 2, logicalHeight / 2 + 20);
  }, []);

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    
    // Set internal resolution for crispness
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    // Removed canvas.style.width/height so CSS w-full h-full handles responsive stretching flawlessly
    
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.scale(dpr, dpr);
    
    // Draw using the unscaled logical boundaries
    drawOverlay(canvas, rect.width, rect.height);
  }, [drawOverlay]);

  useEffect(() => {
    setupCanvas();
    window.addEventListener("resize", setupCanvas);
    return () => window.removeEventListener("resize", setupCanvas);
  }, [setupCanvas]);

  const getPos = (canvas: HTMLCanvasElement, clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const scratchAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  };

  const checkCleared = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    const sampleStep = 8;
    let transparent = 0;
    let total = 0;
    const data = ctx.getImageData(0, 0, width, height).data;
    for (let i = 0; i < data.length; i += 4 * sampleStep) {
      total++;
      if (data[i + 3] < 40) transparent++;
    }
    if (total > 0 && transparent / total > REVEAL_THRESHOLD) {
      setRevealed(true);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isScratching.current = true;
    setStarted(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { x, y } = getPos(canvas, e.clientX, e.clientY);
    scratchAt(x, y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isScratching.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { x, y } = getPos(canvas, e.clientX, e.clientY);
    scratchAt(x, y);
  };

  const handlePointerUp = () => {
    if (isScratching.current) checkCleared();
    isScratching.current = false;
  };

  return (
    <section className="px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-5 text-center"
      >
        <Eyebrow>SAVE THE DATE</Eyebrow>
        <h2 className="font-serif text-2xl italic text-gold-ivory">A Moment Worth Uncovering</h2>

        <div
          ref={containerRef}
          className="relative mt-2 h-40 w-full max-w-sm select-none overflow-hidden rounded-xl border border-gold/30 shadow-gold corner-flourish"
        >
          {/* revealed content underneath */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-panel px-6 text-center">
            <span className="font-sans text-[10px] tracking-[0.4em] text-gold/60">THE BIG DAY</span>
            <span className="font-serif text-2xl italic text-gold-gradient-static">
              {dateLabel}
            </span>
            <span className="font-sans text-xs tracking-[0.2em] text-gold-ivory/70">
              {dayLabel.toUpperCase()} · {timeLabel}
            </span>
          </div>

          <motion.canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            animate={revealed ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 h-full w-full touch-none"
            style={{ pointerEvents: revealed ? "none" : "auto" }}
          />
        </div>

        <span className="font-sans text-[11px] tracking-[0.15em] text-gold/50">
          {revealed ? "✦ every second brings them closer ✦" : started ? "keep going…" : "swipe your finger across the gold"}
        </span>
      </motion.div>
    </section>
  );
}