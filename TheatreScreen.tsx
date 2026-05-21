import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Film } from "lucide-react";

interface TheatreScreenProps {
  onComplete: () => void;
}

export default function TheatreScreen({ onComplete }: TheatreScreenProps) {
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [textPhase, setTextPhase] = useState(0);

  // Synthesize a soft cinematic cinematic projector hum & opening swoosh sound
  const playSwooshSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      
      // Humming projector background node (sine wave filter)
      const oscDrone = ctx.createOscillator();
      const droneGain = ctx.createGain();
      oscDrone.type = "sine";
      oscDrone.frequency.setValueAtTime(60, now); // Low frequency hum
      droneGain.gain.setValueAtTime(0, now);
      droneGain.gain.linearRampToValueAtTime(0.04, now + 0.5);
      droneGain.gain.exponentialRampToValueAtTime(0.0001, now + 5);
      oscDrone.connect(droneGain);
      droneGain.connect(ctx.destination);
      oscDrone.start();
      oscDrone.stop(now + 5.5);

      // Velvet slide swoosh sound (lowpass noise sweep)
      const bufferSize = ctx.sampleRate * 2.0;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(40, now);
      filter.frequency.exponentialRampToValueAtTime(300, now + 1.2);
      filter.frequency.exponentialRampToValueAtTime(30, now + 2.0);
      
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      
      noise.start();
      noise.stop(now + 2.2);
    } catch (_) {}
  };

  useEffect(() => {
    // Stage 1: Wait 1 second, then play sound and open curtains
    const curtainTimer = setTimeout(() => {
      setCurtainsOpen(true);
      playSwooshSound();
    }, 1000);

    // Stage 2: Wait 2.8 seconds, show "Hello Mr. Chacko,"
    const text1Timer = setTimeout(() => {
      setTextPhase(1);
    }, 2800);

    // Stage 3: Wait 5.0 seconds, show "Hope you enjoy your screening."
    const text2Timer = setTimeout(() => {
      setTextPhase(2);
    }, 5000);

    // Stage 4: Wait 8.5 seconds, trigger main menu
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 8500);

    return () => {
      clearTimeout(curtainTimer);
      clearTimeout(text1Timer);
      clearTimeout(text2Timer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Red velvet-like drape linear gradient striping
  const leftCurtainGradient = "linear-gradient(90deg, #300 0%, #600 15%, #200 30%, #500 45%, #100 65%, #600 80%, #300 100%)";
  const rightCurtainGradient = "linear-gradient(90deg, #300 0%, #600 20%, #100 35%, #500 55%, #200 70%, #600 85%, #300 100%)";

  return (
    <div
      id="cinematic-theatre-screen"
      className="fixed inset-0 bg-black z-50 flex items-center justify-center overflow-hidden font-sans text-white select-none"
    >
      {/* Projector Light Cone overlaying the back screen */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[550px] bg-[#D4AF37]/[0.03] blur-[100px] rounded-b-full pointer-events-none origin-top mix-blend-screen scale-x-150 animate-pulse" />

      {/* Screen frame and dust motes simulation (vignette container) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(24,24,27,0.1)_0%,rgba(0,0,0,1)_85%)] pointer-events-none" />

      {/* The Movie Screen Content */}
      <div className="z-10 text-center max-w-lg px-6 flex flex-col items-center">
        <Film className="w-8 h-8 text-[#D4AF37]/35 mb-8 animate-spin" style={{ animationDuration: '8s' }} />
        
        <div className="h-28 flex flex-col justify-center items-center">
          <AnimatePresence mode="wait">
            {textPhase === 1 && (
              <motion.h1
                key="welcome-header"
                initial={{ opacity: 0, scale: 0.95, letterSpacing: "0.15em" }}
                animate={{ opacity: 1, scale: 1, letterSpacing: "0.22em" }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="text-2xl md:text-3xl font-light text-zinc-100 uppercase"
              >
                Hello Mr. Chacko,
              </motion.h1>
            )}

            {textPhase === 2 && (
              <motion.div
                key="welcome-body"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="flex flex-col items-center space-y-3"
              >
                <p className="text-md md:text-lg font-light text-[#D4AF37] tracking-[0.14em] uppercase">
                  Hope you enjoy your screening
                </p>
                <span className="text-[10px] font-mono tracking-[0.3em] text-zinc-500 uppercase">
                  the feature film starts now
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* The Cinematic Velvet Curtains */}
      <AnimatePresence>
        {/* Left Curtain */}
        <motion.div
          id="left-theatre-curtain"
          initial={{ x: 0 }}
          animate={curtainsOpen ? { x: "-100.5%" } : { x: 0 }}
          transition={{ duration: 2.2, ease: [0.77, 0, 0.175, 1] }}
          style={{ background: leftCurtainGradient }}
          className="absolute left-0 top-0 bottom-0 w-1/2 z-40 border-r border-zinc-950/80 shadow-[10px_0_40px_rgba(0,0,0,0.8)]"
        >
          {/* Gold tassel cord detail visually at the bottom */}
          <div className="absolute right-4 bottom-1/4 w-3 h-24 rounded-b-md bg-gradient-to-b from-[#8C6D1F] to-[#D4AF37] opacity-60 flex flex-col items-center justify-around">
            <span className="text-[6px] text-black font-bold font-mono">✦</span>
            <span className="text-[6px] text-black font-bold font-mono text-center">🏆</span>
          </div>
        </motion.div>

        {/* Right Curtain */}
        <motion.div
          id="right-theatre-curtain"
          initial={{ x: 0 }}
          animate={curtainsOpen ? { x: "100.5%" } : { x: 0 }}
          transition={{ duration: 2.2, ease: [0.77, 0, 0.175, 1] }}
          style={{ background: rightCurtainGradient }}
          className="absolute right-0 top-0 bottom-0 w-1/2 z-40 border-l border-zinc-950/80 shadow-[-10px_0_40px_rgba(0,0,0,0.8)]"
        >
          {/* Gold tassel cord detail visually at the bottom */}
          <div className="absolute left-4 bottom-1/4 w-3 h-24 rounded-b-md bg-gradient-to-b from-[#8C6D1F] to-[#D4AF37] opacity-60 flex flex-col items-center justify-around">
            <span className="text-[6px] text-black font-bold font-mono">✦</span>
            <span className="text-[6px] text-black font-bold font-mono text-center">🏆</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
