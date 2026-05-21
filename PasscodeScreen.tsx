import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Calendar, Heart } from "lucide-react";

interface PasscodeScreenProps {
  onUnlock: () => void;
}

export default function PasscodeScreen({ onUnlock }: PasscodeScreenProps) {
  const [code, setCode] = useState<string>("");
  const [attempts, setAttempts] = useState<number>(0);
  const [errorText, setErrorText] = useState<string>("");
  const [isShaking, setIsShaking] = useState<boolean>(false);

  const CORRECT_PASSCODE = "2105";

  // Play a beautiful mechanical keyboard / tick click sound using Web Audio
  const playClickSound = (f = 400, type: OscillatorType = "sine") => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (_) {}
  };

  const handleNumClick = (num: string) => {
    if (code.length >= 4) return;
    playClickSound(300, "sine");
    const newCode = code + num;
    setCode(newCode);
    setErrorText("");

    if (newCode.length === 4) {
      // Validate code after a small, elegant delay
      setTimeout(() => {
        if (newCode === CORRECT_PASSCODE) {
          playClickSound(520, "triangle");
          setErrorText("");
          onUnlock();
        } else {
          // Play buzzer element
          playClickSound(180, "sawtooth");
          setCode("");
          setIsShaking(true);
          const nextAttempts = attempts + 1;
          setAttempts(nextAttempts);

          if (nextAttempts === 1) {
            setErrorText("Try again.");
          } else if (nextAttempts === 2) {
            setErrorText("Think birthday ;)");
          } else {
            setErrorText("Guess third time is not the charm.");
          }

          // Stop shaking after animation
          setTimeout(() => {
            setIsShaking(false);
          }, 500);
        }
      }, 300);
    }
  };

  const handleDelete = () => {
    if (code.length === 0) return;
    playClickSound(250, "sine");
    setCode(code.slice(0, -1));
    setErrorText("");
  };

  // Keyboard support for convenience
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key >= "0" && e.key <= "9") {
        handleNumClick(e.key);
      } else if (e.key === "Backspace" || e.key === "Delete") {
        handleDelete();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [code, attempts]);

  const numpadButtons = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0"];

  return (
    <div
      id="passcode-screen-container"
      className="relative min-h-screen bg-black flex flex-col items-center justify-center text-white px-6 select-none font-sans"
    >
      {/* Cinematic subtle light glow from the top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Main visual lock screen box */}
      <div className="w-full max-w-xs flex flex-col items-center">
        {/* Keypad Avatar / Headings */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center mb-8 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-zinc-950 border border-white/10 flex items-center justify-center mb-4 shadow-xl">
            <Heart className="w-6 h-6 text-[#D4AF37] animate-pulse glow-gold-subtle" />
          </div>
          <h2 className="text-xl font-light tracking-wider text-zinc-100">
            Mr. Suresh Chacko
          </h2>
          <p className="text-xs text-zinc-500 tracking-widest font-mono uppercase mt-1">
            Private screening
          </p>
        </motion.div>

        {/* Enter Passcode Header */}
        <motion.h1
          animate={isShaking ? { x: [-10, 10, -8, 8, -5, 5, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="text-xs font-medium tracking-[0.3em] uppercase text-zinc-400 text-center mb-6 font-mono"
        >
          Enter Passcode
        </motion.h1>

        {/* Bullet dots representation */}
        <div className="flex gap-5 mb-8 justify-center">
          {[0, 1, 2, 3].map((index) => {
            const isActive = index < code.length;
            return (
              <motion.div
                key={index}
                animate={{
                  scale: isActive ? 1.2 : 1,
                  backgroundColor: isActive ? "#D4AF37" : "#18181b",
                }}
                className={`w-3.5 h-3.5 rounded-full border ${
                  isActive ? "border-[#D4AF37] shadow-[0_0_10px_#D4AF37]" : "border-zinc-800"
                }`}
              />
            );
          })}
        </div>

        {/* Numpad buttons */}
        <div className="grid grid-cols-3 gap-y-4 gap-x-6 justify-items-center mb-10 w-full px-2">
          {numpadButtons.map((btn, idx) => {
            if (btn === "") {
              return <div key={`numpad-empty-${idx}`} className="w-16 h-16" />;
            }
            return (
              <button
                key={`numpad-btn-${btn}`}
                id={`numpad-key-${btn}`}
                onClick={() => handleNumClick(btn)}
                className="w-16 h-16 rounded-full bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 flex items-center justify-center text-xl font-normal transition-all duration-200 active:scale-95 text-zinc-100 hover:text-[#D4AF37] cursor-pointer"
              >
                {btn}
              </button>
            );
          })}

          {/* Delete Option */}
          <button
            id="numpad-key-delete"
            onClick={handleDelete}
            className={`w-16 h-15 flex items-center justify-center text-xs tracking-widest uppercase font-mono transition-opacity cursor-pointer duration-200 hover:text-zinc-400 ${
              code.length > 0 ? "opacity-90" : "opacity-30 pointer-events-none"
            }`}
          >
            Delete
          </button>
        </div>

        {/* Feedback / Error Message Box */}
        <div className="h-10 text-center">
          <AnimatePresence mode="wait">
            {errorText && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm font-light text-rose-500 tracking-wide"
              >
                {errorText}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>


    </div>
  );
}
