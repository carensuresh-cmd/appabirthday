import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Film, RefreshCw, Heart, Award, Star } from "lucide-react";
// @ts-ignore
import endingPic from "../assets/images/ending.jpg";

interface EndingCreditsProps {
  onRestart: () => void;
}

export default function EndingCredits({ onRestart }: EndingCreditsProps) {
  const [phase, setPhase] = useState<number>(0);
  const [subPhase, setSubPhase] = useState<number>(0);
  
  const creditsScrollRef = useRef<HTMLDivElement | null>(null);

  // Play custom synthesiser sound rewards
  const playSound = (freq = 400, type: OscillatorType = "sine", d = 0.2, vol = 0.04) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + d + 0.02);
    } catch (_) {}
  };

  useEffect(() => {
    // Phase 0: Slow sequence of emotional title screen statements
    if (phase === 0) {
      const timers = [
        setTimeout(() => setSubPhase(1), 2200), // "Thank you for being the best."
        setTimeout(() => setSubPhase(2), 4800), // "We love you so much."
        setTimeout(() => setSubPhase(3), 7400), // "One year closer to half a century ;)"
        setTimeout(() => {
          setPhase(1); // Transition to credits crawl
          playSound(280, "sawtooth", 0.5, 0.02); // brief theater bass cue
        }, 11000)
      ];
      return () => timers.forEach(clearTimeout);
    }

    // Phase 1: Credits Crawl
    if (phase === 1) {
      // Setup a timer to auto-transition to the Final Poster card after 21 seconds (slower crawl)
      const timer = setTimeout(() => {
        setPhase(2);
        playSound(520, "triangle", 0.4, 0.05); // soft bells
      }, 21000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  return (
    <div
      id="ending-credits-theatre"
      className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center overflow-hidden font-sans text-white select-none"
    >
      {/* Background vignette card */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,15,15,0.2)_0%,rgba(0,0,0,1)_90%)] pointer-events-none" />

      {/* PHASE 0: Pre-Credits Emotional Statements */}
      <AnimatePresence mode="wait">
        {phase === 0 && (
          <motion.div
            key="pre-credits-statements"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center max-w-xl px-6 h-40 flex flex-col justify-center items-center relative"
          >
            {subPhase === 0 && (
              <motion.div
                key="stat-0"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="space-y-2"
              >
                <h1 className="text-2xl md:text-3xl font-extralight tracking-[0.15em] text-zinc-100 uppercase">
                  Happy Birthday Appa
                </h1>
                <p className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">THE SCREENING CONCLUDES</p>
              </motion.div>
            )}

            {subPhase === 1 && (
              <motion.h2
                key="stat-1"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 1.2 }}
                className="text-xl md:text-2xl font-light text-[#D4AF37] tracking-wide italic leading-relaxed"
              >
                "Thank you for being the best."
              </motion.h2>
            )}

            {subPhase === 2 && (
              <motion.h2
                key="stat-2"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 1.2 }}
                className="text-xl md:text-2xl font-light text-zinc-100 tracking-[0.08em] uppercase"
              >
                We love you so much.
              </motion.h2>
            )}

            {subPhase === 3 && (
              <motion.div
                key="stat-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
                className="space-y-4"
              >
                <h2 className="text-xl md:text-2xl font-extralight tracking-wide text-[#D4AF37]">
                  One year closer to half a century ;)
                </h2>
                <p className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
                  AND THE LEGEND CONTINUES
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* PHASE 1: Rolling Credits Crawl */}
      <AnimatePresence>
        {phase === 1 && (
          <motion.div
            key="credits-crawl-box"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-lg h-full flex flex-col items-center justify-end relative"
          >
            {/* The Scrolling content container */}
            <motion.div
              ref={creditsScrollRef}
              initial={{ y: "110%" }}
              animate={{ y: "-120%" }}
              transition={{ duration: 20, ease: "linear" }}
              className="w-full flex flex-col items-center text-center space-y-12 pb-[200px]"
            >
              {/* Title group */}
              <div className="space-y-1.5 font-mono">
                <span className="text-[10px] tracking-[0.3em] text-[#D4AF37] uppercase font-bold">THE CREDITS CRAWL</span>
                <h1 className="text-3xl font-light tracking-wide text-zinc-100 uppercase font-sans">MR. SURESH CHACKO</h1>
                <p className="text-[10px] tracking-widest text-zinc-500 uppercase">DIRECTOR'S CUT CREW</p>
              </div>

              {/* Roles */}
              <div className="space-y-8 max-w-xs font-light">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase block">YOUR LOVELY WIFE</span>
                  <span className="text-md text-zinc-105 font-medium tracking-wide">Amma</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase block">YOUR LOVELY SON</span>
                  <span className="text-md text-zinc-105 font-medium tracking-wide">Naithu</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase block">YOUR LOVELY DAUGHTER</span>
                  <span className="text-md text-zinc-105 font-medium tracking-wide">Kuttu</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase block">YOUR LOVELY SHANTHI</span>
                  <span className="text-md text-zinc-105 font-medium tracking-wide">Aunty</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase block">YOUR LOVELY DOG</span>
                  <span className="text-md text-zinc-105 font-medium tracking-wide">Rio</span>
                </div>
              </div>

              {/* Special Thanks block */}
              <div className="pt-8 border-t border-white/5 w-48 text-center font-mono">
                <span className="text-[9px] tracking-[0.25em] text-[#D4AF37] uppercase block mb-3 font-bold">SPECIAL THANKS</span>
                <p className="text-xs italic text-zinc-400 font-light leading-relaxed font-sans">
                  "For every sacrifice you make, and for all you do silently."
                </p>
              </div>

              {/* Tech/Made with credits */}
              <div className="pt-8 text-[9px] font-mono text-zinc-600 tracking-widest uppercase">
                MADE WITH LOVE BY YOUR CRAZY FAMILY
              </div>
            </motion.div>

            {/* Quick Skip button in corner */}
            <button
              id="skip-credits-btn"
              onClick={() => {
                playSound(320);
                setPhase(2);
              }}
              className="absolute bottom-6 right-6 px-3 py-1.5 bg-zinc-950/85 border border-white/10 rounded-full text-[9px] font-mono text-zinc-400 hover:text-zinc-100 hover:border-[#D4AF37]/35 transition cursor-pointer uppercase tracking-widest"
            >
              Skip Credits ❯
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PHASE 2: Final Poster Cards with warm family landscape image */}
      <AnimatePresence>
        {phase === 2 && (
          <motion.div
            key="final-poster-reveal"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full max-w-xl px-6 flex flex-col items-center justify-center text-center z-10"
          >
            {/* Cinematic Golden Projector light beam */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#D4AF37]/[0.05] blur-[100px] rounded-b-full pointer-events-none" />

            {/* Large Family Picture framed beautifully */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1.2 }}
              className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-zinc-950 shadow-[0_0_40px_rgba(211,175,55,0.12)] p-2 glow-editorial-card animate-fade-in"
            >
              <div className="w-full h-full rounded-xl overflow-hidden relative">
                <img
                  src={endingPic}
                  alt="Suresh Chacko Family"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter saturate-[95%] brightness-[95%]"
                />
                
                {/* Vintage dark film edge vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </motion.div>

            {/* Final typography details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 1.0 }}
              className="mt-8 space-y-3 font-mono"
            >
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-[#D4AF37] to-zinc-100 uppercase font-sans">
                HAPPY BIRTHDAY APPA
              </h1>
              
              <p className="text-xs text-[#D4AF37] tracking-[0.25em] uppercase font-bold">
                Always your biggest fans.
              </p>

              <p className="text-[11px] text-zinc-500 font-light max-w-sm mx-auto leading-relaxed pt-2">
                Amma • Naithu • Kuttu • Shanthi Aunty • Rio
              </p>
            </motion.div>

            {/* Control replay to enjoy once more */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
              className="mt-10"
            >
              <button
                id="replay-screening-btn"
                onClick={() => {
                  playSound(420, "sine", 0.2);
                  onRestart();
                }}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-950 hover:bg-zinc-900 border border-white/10 hover:border-[#D4AF37]/45 text-xs font-mono text-zinc-400 hover:text-zinc-200 rounded-full transition cursor-pointer uppercase tracking-widest"
              >
                <RefreshCw size={12} /> Play Screening Again
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
