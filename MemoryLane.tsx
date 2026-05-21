import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, ArrowLeft, Play, Pause, RefreshCw, Star } from "lucide-react";
import { MEMORIES, MemoryItem } from "../types";

interface MemoryLaneProps {
  onBack: () => void;
}

export default function MemoryLane({ onBack }: MemoryLaneProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [imageOrientations, setImageOrientations] = useState<Record<string, "portrait" | "landscape">>({});
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const currentMemory: MemoryItem = MEMORIES[currentIndex];
  const slideDuration = 2000; // 2 seconds per slide as requested

  // Preload all images on mount to prevent layout shifts and pre-cache orientations
  useEffect(() => {
    MEMORIES.forEach((m) => {
      const img = new Image();
      img.src = m.imageUrl;
      const handleLoad = () => {
        const orientation = img.naturalWidth < img.naturalHeight ? "portrait" : "landscape";
        setImageOrientations((prev) => ({
          ...prev,
          [m.id]: orientation,
        }));
      };
      if (img.complete) {
        handleLoad();
      } else {
        img.onload = handleLoad;
      }
    });
  }, []);

  const handleImageLoad = (id: string, naturalWidth: number, naturalHeight: number) => {
    const orientation = naturalWidth < naturalHeight ? "portrait" : "landscape";
    setImageOrientations((prev) => {
      if (prev[id] === orientation) return prev;
      return {
        ...prev,
        [id]: orientation,
      };
    });
  };

  const playClickSound = (freq = 400) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (_) {}
  };

  const handleNext = () => {
    playClickSound(450);
    setProgress(0);
    setCurrentIndex((prev) => (prev + 1) % MEMORIES.length);
  };

  const handlePrev = () => {
    playClickSound(380);
    setProgress(0);
    setCurrentIndex((prev) => (prev - 1 + MEMORIES.length) % MEMORIES.length);
  };

  const togglePause = () => {
    playClickSound(PlayingPauseFreq());
    setIsPlaying(!isPlaying);
  };

  const PlayingPauseFreq = () => isPlaying ? 300 : 500;

  useEffect(() => {
    if (!isPlaying) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      return;
    }

    const intervalStep = 100; // update progress meter every 100ms
    const stepIncrement = (intervalStep / slideDuration) * 100;

    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + stepIncrement;
      });
    }, intervalStep);

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [currentIndex, isPlaying]);

  return (
    <div
      id="memory-lane-screen"
      className="min-h-screen bg-black text-white flex flex-col justify-between py-10 px-4 md:px-10 relative overflow-hidden font-sans select-none"
    >
      {/* Projection light ambiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-amber-500/[0.015] blur-[160px] rounded-full pointer-events-none" />

      {/* Top Bar Navigation */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between z-10 pb-4">
        <button
          id="memory-lane-back-btn"
          onClick={() => {
            playClickSound(300);
            onBack();
          }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-zinc-950/60 text-zinc-400 hover:text-zinc-100 hover:border-[#D4AF37]/40 transition-all cursor-pointer text-xs font-mono uppercase tracking-widest"
        >
          <ArrowLeft size={14} /> Back
        </button>

        {/* Narrative counter */}
        <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-500 uppercase">
          PROJECTOR SCREEN II • ARCHIVE {currentIndex + 1}/{MEMORIES.length}
        </span>

        {/* Control toggler */}
        <button
          id="slideshow-play-pause-btn"
          onClick={togglePause}
          className="p-2 rounded-full border border-white/10 bg-zinc-950/60 text-zinc-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition cursor-pointer"
          title={isPlaying ? "Pause Slideshow" : "Resume Slideshow"}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5 fill-current" />}
        </button>
      </header>

      {/* Instagram-style Progress Timelines at the Top */}
      <div
        className="w-full max-w-4xl mx-auto grid gap-2 mb-8 z-10"
        style={{ gridTemplateColumns: `repeat(${MEMORIES.length}, minmax(0, 1fr))` }}
      >
        {MEMORIES.map((m, idx) => {
          let fillPerc = 0;
          if (idx < currentIndex) fillPerc = 100;
          else if (idx === currentIndex) fillPerc = progress;
          
          return (
            <div key={`progress-bar-${m.id}`} className="h-[2px] bg-zinc-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#D4AF37] transition-all duration-100 ease-linear rounded-full"
                style={{ width: `${fillPerc}%` }}
              />
            </div>
          );
        })}
      </div>

      {/* Main Core Showcase View */}
      <main className="w-full max-w-4xl mx-auto flex-grow flex flex-col justify-center items-center z-10">
        
        {/* Slideshow frame container with suggested responsive heights and smooth transition animation */}
        <div 
          className="relative w-full h-[45vh] md:h-[55vh] lg:h-[70vh] rounded-2xl overflow-hidden border border-white/10 bg-zinc-950 shadow-2xl flex items-center justify-center transition-all duration-500 ease-in-out"
          style={{ transition: "all 0.5s ease" }}
        >
          
          {/* Symmetrical navigation arrows - forced high z-index above both image structures */}
          <button
            id="gallery-prev-btn"
            onClick={handlePrev}
            className="absolute left-4 z-30 p-2.5 rounded-full bg-black/60 border border-white/5 hover:border-[#D4AF37]/40 text-zinc-400 hover:text-zinc-100 hover:bg-black/90 active:scale-95 transition cursor-pointer backdrop-blur"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            id="gallery-next-btn"
            onClick={handleNext}
            className="absolute right-4 z-30 p-2.5 rounded-full bg-black/60 border border-white/5 hover:border-[#D4AF37]/40 text-zinc-400 hover:text-zinc-100 hover:bg-black/90 active:scale-95 transition cursor-pointer backdrop-blur"
          >
            <ChevronRight size={20} />
          </button>

          {/* Picture Animation Holder */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMemory.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden"
            >
              {/* Dynamic Orientation Render */}
              {(() => {
                const isPortrait = imageOrientations[currentMemory.id] === "portrait";

                return (
                  <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
                    {/* Ambient blurred background for Portrait images - no harsh/ugly black sidebars */}
                    {isPortrait && (
                      <div className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden blur-3xl scale-110 opacity-25 saturate-[130%] bg-black">
                        <img
                          src={currentMemory.imageUrl}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Ken burns custom zoom-in scaling */}
                    <motion.div
                      initial={{ scale: 1.02 }}
                      animate={{ scale: isPlaying ? 1.08 : 1.03 }}
                      transition={{
                        duration: slideDuration / 1000,
                        ease: "easeOut"
                      }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <img
                        src={currentMemory.imageUrl}
                        alt={currentMemory.era}
                        referrerPolicy="no-referrer"
                        onLoad={(e) => handleImageLoad(currentMemory.id, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)}
                        className={`transition-all duration-500 ease-in-out select-none ${
                          isPortrait 
                            ? "max-h-full max-w-full object-contain filter saturate-[95%] brightness-[95%] shadow-[0_0_50px_rgba(0,0,0,0.85)]" 
                            : "w-full h-full object-cover filter saturate-[85%] brightness-[85%]"
                        }`}
                        style={{ imageOrientation: "from-image" }}
                      />
                    </motion.div>
                  </div>
                );
              })()}
            </motion.div>
          </AnimatePresence>

          {/* Low-hanging subtle dark gradient masks to ensure absolute maximum text contrast */}
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none z-10" />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/50 to-transparent pointer-events-none z-10" />


        </div>

        {/* Narrative Description & Caption */}
        <div className="w-full max-w-3xl mt-8 text-center px-4 md:px-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={`captions-${currentMemory.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-2"
            >
              {/* Single aesthetic display text */}
              <p className="text-base md:text-lg text-zinc-100 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
                {currentMemory.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

      </main>

      {/* Discrete Navigation Dots Footer Indicator */}
      <footer className="w-full max-w-4xl mx-auto flex justify-center items-center gap-2.5 z-10 pt-4 font-mono">
        {MEMORIES.map((m, idx) => (
          <button
            key={`nav-dot-${m.id}`}
            onClick={() => {
              playClickSound(300 + idx * 30);
              setProgress(0);
              setCurrentIndex(idx);
            }}
            className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
              idx === currentIndex
                ? "w-8 bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]"
                : "w-2 bg-zinc-800 hover:bg-zinc-700"
            }`}
          />
        ))}
      </footer>
    </div>
  );
}
