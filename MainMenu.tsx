import React from "react";
import { motion } from "motion/react";
import { Camera, Mail, Play, CheckCircle2, ChevronRight } from "lucide-react";
// @ts-ignore
import endingPic from "../assets/images/ending.jpg";
// @ts-ignore
import coverMemory from "../assets/images/cover_memory.jpg";
// @ts-ignore
import coverLetters from "../assets/images/cover_letters.jpg";

interface MainMenuProps {
  onSelectMemoryLane: () => void;
  onSelectLetters: () => void;
  onEndScreening: () => void;
  hasVisitedMemoryLane: boolean;
  hasVisitedLetters: boolean;
}

export default function MainMenu({
  onSelectMemoryLane,
  onSelectLetters,
  onEndScreening,
  hasVisitedMemoryLane,
  hasVisitedLetters
}: MainMenuProps) {

  const playClickSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(350, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    } catch (_) {}
  };

  const allExplored = hasVisitedMemoryLane && hasVisitedLetters;

  return (
    <div
      id="main-menu-container"
      className="min-h-screen bg-black text-white flex flex-col justify-between relative overflow-hidden font-sans select-none"
    >
      {/* Subtle Gradient Background to simulate Theatre Lighting */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] via-black to-black opacity-60 pointer-events-none" />

      {/* Background elegant golden lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#D4AF37] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />

      {/* Frame border details */}
      <div className="absolute top-0 left-0 w-full h-px bg-white/5 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-white/5 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-px h-full bg-white/5 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-px h-full bg-white/5 pointer-events-none"></div>

      {/* Top Editorial Nav / Status Bar */}
      <nav className="z-10 flex justify-between items-center px-6 md:px-12 py-8 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="w-2 h-2 rounded-full bg-[#D4AF37] glow-gold-indicator animate-pulse"></div>
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-60 font-medium">Now Screening</span>
        </div>
        <div className="text-center hidden md:block">
          <h2 className="text-[11px] tracking-[0.5em] uppercase font-light text-white/85">The Man • The Myth • Appa</h2>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-40">21.05.2026</span>
          <div className="w-8 h-[1px] bg-white/20 hidden sm:block"></div>
        </div>
      </nav>

      {/* Main Board Options */}
      <main className="z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-12 md:px-16 w-full max-w-5xl mx-auto py-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-10 md:mb-14"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-2 text-zinc-100">
            Hello, <span className="text-[#D4AF37] italic">Mr. Chacko</span>
          </h1>
          <p className="text-xs md:text-sm text-zinc-500 tracking-widest uppercase mt-3">
            Welcome to your private birthday screening
          </p>
        </motion.div>

        {/* Large Cinematic Cards Column/Grid */}
        <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl">
          
          {/* Card 1: Memory Gallery */}
          <motion.div
            id="menu-btn-memory-lane"
            whileHover={{ scale: 1.012 }}
            onClick={() => {
              playClickSound();
              onSelectMemoryLane();
            }}
            className="group relative h-[280px] md:h-[340px] bg-zinc-900/30 border border-white/10 rounded-2xl overflow-hidden cursor-pointer backdrop-blur-md hover:border-[#D4AF37]/50 transition-all duration-500 flex flex-col justify-between p-6 md:p-8"
          >
            {/* Background cover image with Ken burns on hover */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25 group-hover:opacity-35 transition-all duration-700 transform scale-102 group-hover:scale-108 filter saturate-50 brightness-50"
              style={{
                backgroundImage: `url(${coverMemory})`
              }}
            />
            {/* Subtle Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none z-10" />

            <div className="flex justify-between items-start z-20">
              <div className="p-2.5 bg-black/85 border border-white/10 rounded-xl text-[#D4AF37]">
                <Camera className="w-5 h-5" />
              </div>
              {hasVisitedMemoryLane && (
                <span className="flex items-center gap-1 text-[9px] font-mono text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/35 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 size={10} className="fill-[#D4AF37]/20" /> EXPLORED
                </span>
              )}
            </div>

            <div className="z-20 text-left">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-2 font-medium">Chapter One</p>
              <h3 className="text-xl md:text-2xl font-light tracking-wide text-zinc-100 group-hover:text-[#D4AF37] transition-colors duration-200">
                Trip Down Memory Lane
              </h3>
              <p className="text-xs text-zinc-400 mt-2 line-clamp-2 font-light leading-relaxed">
                A walk through childhood, marriage, becoming a father, and the beautiful silent sacrifices that built our family.
              </p>
              <div className="flex items-center gap-1 text-xs text-[#D4AF37] mt-4 font-mono group-hover:translate-x-1.5 transition-transform duration-200">
                Explore Slideshow <ChevronRight size={13} />
              </div>
            </div>
          </motion.div>

          {/* Card 2: Letters */}
          <motion.div
            id="menu-btn-letters"
            whileHover={{ scale: 1.012 }}
            onClick={() => {
              playClickSound();
              onSelectLetters();
            }}
            className="group relative h-[280px] md:h-[340px] bg-zinc-900/30 border border-white/10 rounded-2xl overflow-hidden cursor-pointer backdrop-blur-md hover:border-[#D4AF37]/50 transition-all duration-500 flex flex-col justify-between p-6 md:p-8"
          >
            {/* Background cover image with Ken burns on hover */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25 group-hover:opacity-35 transition-all duration-700 transform scale-102 group-hover:scale-108 filter saturate-50 brightness-50"
              style={{
                backgroundImage: `url(${coverLetters})`
              }}
            />
            {/* Subtle Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none z-10" />

            <div className="flex justify-between items-start z-20">
              <div className="p-2.5 bg-black/85 border border-white/10 rounded-xl text-[#D4AF37]">
                <Mail className="w-5 h-5" />
              </div>
              {hasVisitedLetters && (
                <span className="flex items-center gap-1 text-[9px] font-mono text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/35 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 size={10} className="fill-[#D4AF37]/20" /> EXPLORED
                </span>
              )}
            </div>

            <div className="z-20 text-left">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-2 font-medium">Chapter Two</p>
              <h3 className="text-xl md:text-2xl font-light tracking-wide text-zinc-100 group-hover:text-[#D4AF37] transition-colors duration-200">
                Letters from your loved ones
              </h3>
              <p className="text-xs text-zinc-400 mt-2 line-clamp-2 font-light leading-relaxed">
                Unlock 5 letters from the people that love you the most
              </p>
              <div className="flex items-center gap-1 text-xs text-[#D4AF37] mt-4 font-mono group-hover:translate-x-1.5 transition-transform duration-200">
                Read Envelopes <ChevronRight size={13} />
              </div>
            </div>
          </motion.div>

        </div>

        {/* Dynamic Unlocking End Screening Button */}
        <div className="mt-14 mb-4 flex justify-center items-center flex-col h-16">
          <motion.button
            id="menu-btn-end-screening"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={() => {
              playClickSound();
              onEndScreening();
            }}
            className="relative px-8 py-3.5 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-black text-xs font-mono font-bold uppercase tracking-[0.2em] rounded-full shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:shadow-[0_0_30px_rgba(245,158,11,0.45)] hover:scale-102 transition-all duration-300 cursor-pointer overflow-hidden group"
          >
            {/* Animated gleam effect */}
            <span className="absolute inset-0 w-1/2 h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-[wiggle_1.5s_infinite]" />
            <span className="flex items-center gap-2 justify-center">
              <Play size={13} className="fill-black" /> End Screening & See Credits
            </span>
          </motion.button>
        </div>
      </main>

      {/* Bottom Branding / Ticket Stub Aesthetic Footer */}
      <footer className="z-10 px-6 md:px-12 pb-12 flex flex-col md:flex-row justify-between items-center gap-6 w-full max-w-7xl mx-auto border-t border-white/5 pt-8">
        <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
          <p className="text-[10px] tracking-[0.2em] opacity-30 uppercase font-mono">Production</p>
          <p className="text-sm font-light tracking-wide text-zinc-300">Directed by Your Crazy Family</p>
        </div>
        
        {/* Absolute-styled center element with real ticket stub design from the theme */}
        <div className="relative flex flex-col items-center">
           <p className="text-[9px] tracking-[0.4em] uppercase opacity-40 mb-3.5 font-mono">Scroll to explore chapters</p>
           
           {/* Perforated ticket element */}
           <div className="bg-zinc-100 text-black px-6 py-2.5 rounded-sm flex items-center gap-6 border-l-4 border-l-black relative shadow-lg min-w-[240px]">
             <div className="flex flex-col text-left">
               <span className="text-[8px] font-extrabold uppercase tracking-tighter">Admit One</span>
               <span className="text-md font-extrabold tracking-tighter -mt-1">S. CHACKO</span>
             </div>
             <div className="w-[1px] h-7 bg-black/20"></div>
             <div className="flex flex-col items-end text-right">
               <span className="text-[8px] opacity-60 uppercase">Row</span>
               <span className="text-xs font-bold">A-01</span>
             </div>
             
             {/* Left side circular perforated slot */}
             <div className="absolute -left-[6px] top-1/2 -translate-y-1/2 flex flex-col gap-1 pointer-events-none">
               <div className="w-2.5 h-2.5 bg-black rounded-full"></div>
             </div>
             {/* Right side circular perforated slot */}
             <div className="absolute -right-[6px] top-1/2 -translate-y-1/2 flex flex-col gap-1 pointer-events-none">
               <div className="w-2.5 h-2.5 bg-black rounded-full"></div>
             </div>
           </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-1 text-center md:text-right">
          <p className="text-[10px] tracking-[0.2em] opacity-30 uppercase font-mono">Theme</p>
          <p className="text-sm font-light tracking-wide text-[#D4AF37] italic">Every story has chapters.</p>
        </div>
      </footer>
    </div>
  );
}

