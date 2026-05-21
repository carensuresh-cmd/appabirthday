import React, { useState } from "react";
import { motion } from "motion/react";
import { Ticket, Star, Film, Sparkles } from "lucide-react";

interface MovieTicketProps {
  onTicketClick: () => void;
}

export default function MovieTicket({ onTicketClick }: MovieTicketProps) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Normalize tilt: max 12 degrees
    setRotateX(-y / (box.height / 2) * 12);
    setRotateY(x / (box.width / 2) * 12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  // Play a soft paper ticket tearing or click feedback audio
  const playTicketSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const now = ctx.currentTime;
      // Synthesize paper tear / sweep sound using highpass white noise or fast sine sweep
      const bufferSize = ctx.sampleRate * 0.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1000, now);
      filter.frequency.exponentialRampToValueAtTime(300, now + 0.3);
      filter.Q.setValueAtTime(3, now);
      
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      
      noise.start();
      noise.stop(now + 0.4);
    } catch (_) {}
  };

  const handleClick = () => {
    playTicketSound();
    onTicketClick();
  };

  return (
    <div
      id="movie-ticket-container"
      className="min-h-screen bg-black flex flex-col items-center justify-center text-white px-6 py-12 relative overflow-hidden select-none font-sans"
    >
      {/* Background stardust glow effects */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-amber-500/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-zinc-700/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Narrative Intro */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-center mb-8 flex flex-col items-center"
      >
        <h2 className="text-xl md:text-2xl font-light tracking-wide text-zinc-300 mt-2">
          Your Seat is Reserved
        </h2>
        <p className="text-xs text-zinc-500 mt-2 tracking-wide max-w-sm">
          Please interact with the ticket below to enter your screening.
        </p>
      </motion.div>

      {/* Floating 3D Movie Ticket with Mouse Interaction */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.4 }}
        style={{
          perspective: 1000,
        }}
        className="w-full max-w-[420px] cursor-pointer"
      >
        <motion.div
          id="interactive-movie-ticket"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
          animate={{
            rotateX: rotateX,
            rotateY: rotateY,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="relative bg-zinc-950 border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden glow-editorial-card transition-shadow duration-300 hover:shadow-[#D4AF37]/[0.08]"
        >
          {/* Subtle Golden Overlay Grid Texture */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(45deg,#D4AF37_1px,transparent_1px),linear-gradient(-45deg,#D4AF37_1px,transparent_1px)] bg-[size:24px_24px]" />

          {/* Scalloped ticket perforated circular notches - Left side */}
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-black border border-r-white/5 z-10" />
          {/* Scalloped ticket perforated circular notches - Right side */}
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-black border border-l-white/5 z-10" />

          {/* Ticket Header (Stub area) */}
          <div className="flex justify-between items-start mb-6 border-b border-dashed border-zinc-800 pb-5 relative">
            <div>
              <span className="text-[9px] font-mono tracking-widest text-[#D4AF37] uppercase font-bold">OFFICIAL SCREENING</span>
              <h3 className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-[#D4AF37] to-zinc-200 mt-1">
                Happy Birthday Appa
              </h3>
            </div>
            <Ticket className="w-6 h-6 text-[#D4AF37]/85 rotate-12 flex-shrink-0" />
          </div>

          {/* Ticket Main Details Body */}
          <div className="space-y-4 text-left relative">
            {/* Starring */}
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">STARRING</span>
              <p className="text-md font-semibold text-zinc-100 tracking-wide">Mr. Suresh Chacko</p>
            </div>

            {/* Grid of details */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-2 pt-1">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">DATE</span>
                <p className="text-xs font-medium text-zinc-200 tracking-wider">21-05-2026</p>
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">RUNTIME</span>
                <p className="text-xs font-medium text-zinc-200 tracking-wider">A Lifetime of Memories</p>
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">GENRE</span>
                <p className="text-xs font-medium text-zinc-200 tracking-wider">Comedy / Drama / Family</p>
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">DIRECTOR</span>
                <p className="text-xs font-medium text-zinc-200 tracking-wider">His Crazy Family</p>
              </div>
            </div>

            {/* Side Characters block */}
            <div className="pt-2">
              <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">CO-STARRING</span>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {["Amma", "Naithu", "Kuttu", "Aunty", "Rio"].map((char) => (
                  <span
                    key={`ticket-char-${char}`}
                    className="text-[10px] tracking-wide bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-zinc-300 font-mono"
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div className="flex justify-between items-center pt-2 border-t border-white/5 mt-3">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 block">AUDIENCE SCORE</span>
                <div className="flex gap-0.5 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={`ticket-star-${i}`} size={11} className="text-[#D4AF37] fill-[#D4AF37]" />
                  ))}
                </div>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 block">ADMISSION</span>
                <span className="text-[11px] font-mono font-bold text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/35 px-1.5 py-0.5 rounded uppercase tracking-wider">
                  ACCEPTED
                </span>
              </div>
            </div>
          </div>

          {/* Ticket Barcode Footer Section (Seits separator) */}
          <div className="mt-6 pt-5 border-t border-dashed border-zinc-800 flex justify-between items-end relative">
            <div className="flex flex-col">
              <p className="text-[10px] italic font-serif text-zinc-400 tracking-wide mb-1 glow-subtle">
                "The man. The myth. Appa."
              </p>
              <span className="text-[8px] font-mono tracking-wider text-zinc-600 uppercase">COMPLEMENTARY COPY FOR USER</span>
            </div>
            
            {/* Aesthetic representation of barcode */}
            <div className="flex gap-[1.5px] items-end h-8 opacity-60">
              {[2, 4, 1, 3, 2, 4, 1, 2, 3, 4, 1, 2, 4, 1, 3, 1, 2, 4, 3, 1, 3, 2, 4].map((ht, idx) => (
                <div
                  key={`ticket-barcode-line-${idx}`}
                  className="bg-zinc-200"
                  style={{
                    width: idx % 4 === 0 ? '1.5px' : '0.8px',
                    height: idx % 3 === 0 ? '22px' : idx % 5 === 0 ? '29px' : '26px'
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Pulsing "Tap to Enter" prompt */}
      <motion.p
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="mt-8 text-xs font-mono tracking-[0.25em] text-[#D4AF37] uppercase cursor-pointer font-bold"
        onClick={handleClick}
      >
        Click ticket to tear & enter
      </motion.p>
    </div>
  );
}
