import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Mail, Lock, Feather, CheckCircle, HelpCircle, AlertCircle, Heart } from "lucide-react";
import { LETTERS, LetterItem } from "../types";

interface LettersProps {
  onBack: () => void;
  completedLetters: string[];
  onLetterComplete: (letterId: string) => void;
}

export default function Letters({ onBack, completedLetters, onLetterComplete }: LettersProps) {
  const [selectedLetter, setSelectedLetter] = useState<LetterItem | null>(null);
  const [activeQuizLetter, setActiveQuizLetter] = useState<LetterItem | null>(null);
  const [quizSelection, setQuizSelection] = useState<string>("");
  const [quizError, setQuizError] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  // Play custom synthesizer audio rewards / ticks
  const playSound = (freq = 400, type: OscillatorType = "sine", duration = 0.15, vol = 0.04) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration + 0.02);
    } catch (_) {}
  };

  const handleLetterClick = (letter: LetterItem) => {
    playSound(400);
    // If already unlocked, read directly
    if (completedLetters.includes(letter.id)) {
      setSelectedLetter(letter);
    } else {
      // Trigger identity confirmation quiz
      setActiveQuizLetter(letter);
      setQuizSelection("");
      setQuizError(false);
      setShowHint(false);
    }
  };

  const handleQuizSubmit = (option: string) => {
    if (!activeQuizLetter) return;
    setQuizSelection(option);

    if (option === activeQuizLetter.correctAnswer) {
      // Correct! Decode and open
      playSound(550, "sine", 0.25, 0.06);
      setTimeout(() => {
        // Play an arpeggio for success
        playSound(700, "sine", 0.3, 0.04);
      }, 100);

      onLetterComplete(activeQuizLetter.id);
      setSelectedLetter(activeQuizLetter);
      setActiveQuizLetter(null);
    } else {
      // Wrong!
      playSound(180, "sawtooth", 0.3, 0.06);
      setQuizError(true);
      setTimeout(() => {
        setQuizError(false);
      }, 500);
    }
  };

  const currentQuizPercent = () => {
    if (LETTERS.length === 0) return 0;
    return Math.round((completedLetters.length / LETTERS.length) * 100);
  };

  // Color mappings for different envelope aesthetics under the Editorial theme
  const getEnvelopeAesthetic = (color: string) => {
    switch (color) {
      case "gold":
        return {
          border: "border-[#D4AF37]/40 hover:border-[#D4AF37]",
          stamp: "bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/30",
          shadow: "shadow-[#D4AF37]/[0.02] hover:shadow-[#D4AF37]/[0.08]",
          badge: "bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/30"
        };
      case "slate":
        return {
          border: "border-slate-400/30 hover:border-slate-300",
          stamp: "bg-slate-450/15 text-slate-300 border-slate-400/20",
          shadow: "shadow-slate-500/[0.01] hover:shadow-slate-500/[0.08]",
          badge: "bg-slate-900/80 text-slate-300 border-slate-800"
        };
      case "zinc":
        return {
          border: "border-zinc-500/40 hover:border-zinc-300",
          stamp: "bg-zinc-650/15 text-zinc-300 border-zinc-500/30",
          shadow: "shadow-zinc-500/[0.01] hover:shadow-zinc-500/[0.08]",
          badge: "bg-zinc-900/80 text-zinc-300 border-zinc-800"
        };
      case "neutral":
        return {
          border: "border-zinc-400/30 hover:border-[#D4AF37]/40",
          stamp: "bg-zinc-400/10 text-zinc-300 border-zinc-400/20",
          shadow: "shadow-zinc-400/[0.01] hover:shadow-zinc-400/[0.08]",
          badge: "bg-zinc-950/20 text-zinc-300 border-zinc-900/30"
        };
      default:
        return {
          border: "border-zinc-800 hover:border-zinc-700",
          stamp: "bg-zinc-900 text-zinc-400 border-zinc-800",
          shadow: "shadow-none",
          badge: "bg-zinc-950 text-zinc-400"
        };
    }
  };

  return (
    <div
      id="letters-lane-screen"
      className="min-h-screen bg-black text-white flex flex-col justify-between py-10 px-4 md:px-10 relative overflow-hidden font-sans select-none animate-fade-in"
    >
      {/* Background glow effects */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#D4AF37]/[0.01] blur-[150px] rounded-full pointer-events-none" />

      {/* Top Header Bar */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between z-10 pb-4">
        <button
          id="letters-back-btn"
          onClick={() => {
            playSound(300);
            onBack();
          }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-zinc-950/60 text-zinc-400 hover:text-zinc-100 hover:border-[#D4AF37]/40 transition-all cursor-pointer text-xs font-mono uppercase tracking-widest"
        >
          <ArrowLeft size={14} /> Main Menu
        </button>

        <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-500 uppercase">
          PROJECTOR SCREEN III • LETTERS ARCHIVE
        </span>

        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono text-zinc-500 uppercase">OPENED:</span>
          <span className="text-xs font-mono text-[#D4AF37] font-bold bg-[#D4AF37]/10 px-2.5 py-0.5 border border-[#D4AF37]/30 rounded">
            {completedLetters.length}/{LETTERS.length}
          </span>
        </div>
      </header>

      {/* Main Core Showcase View */}
      <main className="w-full max-w-5xl mx-auto flex-grow flex items-center justify-center py-6 z-10">
        <AnimatePresence mode="wait">
          
          {/* STATE A: Detailed Reading View */}
          {selectedLetter ? (
            <motion.div
              key="letter-reader"
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-2xl bg-zinc-950 border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl relative glow-editorial-card animate-fade-in"
            >
              {/* Envelope styling strip decoration on the side */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-2xl bg-gradient-to-b from-[#D4AF37] to-amber-600" />
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[9px] font-mono tracking-[0.2em] text-[#D4AF37] uppercase font-bold">
                    Sender Chapter
                  </span>
                  <h3 className="text-2xl font-light text-zinc-100 tracking-wide mt-1 animate-fade-in">
                    From {selectedLetter.sender}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">{selectedLetter.relation}</p>
                </div>
                <button
                  id="close-letter-reader-btn"
                  onClick={() => {
                    playSound(320);
                    setSelectedLetter(null);
                  }}
                  className="px-3.5 py-1 bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-300 hover:text-zinc-100 rounded-lg text-xs font-mono uppercase tracking-widest cursor-pointer"
                >
                  Close Letter
                </button>
              </div>

              {/* Letter document sheet simulation */}
              <div className="bg-zinc-900/30 border border-white/5 p-6 md:p-8 rounded-xl min-h-[250px] relative">
                {/* Vintage pen feather stamp in backdrop */}
                <Feather className="absolute right-6 top-6 w-16 h-16 text-[#D4AF37]/5 pointer-events-none" />
                
                {/* Letter Body Text */}
                <p className="text-zinc-300 font-light text-sm md:text-base leading-relaxed whitespace-pre-line text-left font-serif">
                  {selectedLetter.letterText}
                </p>

                {/* Signature Block */}
                <div className="mt-8 pt-6 border-t border-white/5 text-right">
                  <p className="text-[#D4AF37] font-serif italic text-md">
                    {selectedLetter.signature}
                  </p>
                </div>
              </div>

              {/* Red Wax Seal badge representation */}
              <div className="mt-6 flex justify-center items-center">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#D4AF37]/5 text-[#D4AF37] border border-[#D4AF37]/30 rounded-full text-[10px] font-mono tracking-widest uppercase">
                  <Heart size={10} className="fill-[#D4AF37]/20 animate-pulse" /> Verified Wax Stamp Passed
                </div>
              </div>
            </motion.div>
          ) : (
            
            // STATE B: Dashboard overview grid of 5 envelopes
            <motion.div
              key="letters-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center"
            >
              <div className="text-center mb-8 max-w-md">
                <h2 className="text-xl md:text-2xl font-light text-zinc-200 tracking-wide">
                  The Family Postbox
                </h2>
                <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                  Appa, you have received {LETTERS.length} sealed birthday letters. To read each message, you must answer a personal quiz question to break the wax seal.
                </p>
              </div>

              {/* Progress Bar of Unlocks */}
              <div className="w-full max-w-md bg-zinc-950 border border-white/5 px-4 py-2.5 rounded-full flex items-center justify-between gap-4 mb-10 text-xs font-mono text-zinc-500">
                <span>SEAL STATUS</span>
                <div className="flex-grow h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D4AF37] transition-all duration-500 ease-out rounded-full"
                    style={{ width: `${currentQuizPercent()}%` }}
                  />
                </div>
                <span className="text-[#D4AF37] font-bold">{currentQuizPercent()}% OPENED</span>
              </div>

              {/* 5 Envelopes Container Flex Grid */}
              <div className="flex flex-wrap gap-6 justify-center w-full max-w-4xl">
                {LETTERS.map((letter) => {
                  const isOpened = completedLetters.includes(letter.id);
                  const aes = getEnvelopeAesthetic(letter.accentColor);
                  
                  return (
                    <motion.div
                      key={`envelope-card-wrapper-${letter.id}`}
                      id={`envelope-card-${letter.id}`}
                      whileHover={{ y: -6, scale: 1.01 }}
                      onClick={() => handleLetterClick(letter)}
                      className={`w-[160px] h-[200px] md:w-[170px] md:h-[210px] bg-zinc-950/80 border ${aes.border} ${aes.shadow} rounded-2xl p-4 flex flex-col justify-between items-center text-center cursor-pointer relative overflow-hidden transition-all duration-300`}
                    >
                      {/* Interactive wax stamp visual circle centered */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-12 z-0 opacity-10">
                        <Feather className="w-18 h-18 text-zinc-700" />
                      </div>

                      <div className="z-10 flex flex-col items-center">
                        <span className={`text-[8px] font-mono px-2 py-0.5 rounded-full border ${aes.badge} uppercase tracking-wider mb-2`}>
                          {letter.relation}
                        </span>
                        <h4 className="text-sm font-semibold tracking-wide text-zinc-200 mt-1">
                          {letter.sender}
                        </h4>
                      </div>

                      {/* Wax Seal icon section in bottom 1/3 */}
                      <div className="z-10 flex flex-col items-center gap-1.5 mb-2 font-mono">
                        {isOpened ? (
                          <div className="w-10 h-10 rounded-full bg-zinc-900 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] select-none shadow-[0_0_10px_rgba(211,175,55,0.2)]">
                            <CheckCircle size={18} className="fill-zinc-950" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-500 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition">
                            <Lock size={16} />
                          </div>
                        )}
                        <span className="text-[9px] tracking-widest text-[#D4AF37] font-bold">
                          {isOpened ? "READ NOW" : "REVEAL"}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* QUIZ IDENTIFICATION DIALOG MODAL */}
      <AnimatePresence>
        {activeQuizLetter && (
          <div
            id="letter-quiz-modal-backdrop"
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              id="letter-quiz-modal-box"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={quizError ? {
                scale: 1,
                opacity: 1,
                x: [-6, 6, -4, 4, -2, 2, 0]
              } : { scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-md bg-zinc-950 border border-white/10 p-6 md:p-8 rounded-2xl shadow-2xl relative"
            >
              {/* Back out option */}
              <button
                id="quit-quiz-btn"
                onClick={() => {
                  playSound(250);
                  setActiveQuizLetter(null);
                }}
                className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 transition p-1 text-xs cursor-pointer font-mono"
              >
                Cancel
              </button>

              <div className="flex flex-col items-center text-center font-sans">
                <div className="w-12 h-12 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-[#D4AF37] mb-4 shadow-xl">
                  <HelpCircle size={22} className="animate-pulse" />
                </div>
                
                <span className="text-[10px] font-mono tracking-[0.18em] text-[#D4AF37] uppercase font-bold">
                  Seal Identity Verification
                </span>
                
                <h3 className="text-lg font-light text-zinc-100 tracking-wide mt-2">
                  Confirm it's you, Appa!
                </h3>
                
                <p className="text-xs text-zinc-500 max-w-xs mt-1">
                  Answer this small question from {activeQuizLetter.sender} to unlock their personal birthday letter.
                </p>

                {/* The Quiz Question */}
                <div className="my-6 w-full bg-zinc-900/40 border border-white/5 rounded-xl p-4 text-left">
                  <p className="text-zinc-200 text-sm font-medium leading-relaxed">
                    "{activeQuizLetter.quizQuestion}"
                  </p>
                </div>

                {/* Multiple Options List */}
                <div className="space-y-2.5 w-full text-left">
                  {activeQuizLetter.quizOptions.map((opt) => (
                    <button
                      key={`quiz-opt-${opt}`}
                      id={`quiz-option-btn-${opt.replace(/\s+/g, '-').toLowerCase()}`}
                      onClick={() => handleQuizSubmit(opt)}
                      className="w-full px-4 py-2.5 bg-zinc-900 border border-white/5 hover:border-[#D4AF37]/50 hover:bg-zinc-900 text-zinc-300 hover:text-zinc-100 rounded-xl text-xs sm:text-xs font-light transition-all text-left flex justify-between items-center active:scale-99 cursor-pointer"
                    >
                      <span>{opt}</span>
                    </button>
                  ))}
                </div>

                {/* Shaky error indicator */}
                <div className="mt-4 min-h-[20px] w-full text-center">
                  {quizError && (
                    <p className="text-xs text-rose-500 flex items-center gap-1.5 justify-center">
                      <AlertCircle size={12} /> That's not the right answer, Appa.
                    </p>
                  )}
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer message */}
      <footer className="w-full max-w-4xl mx-auto text-center z-10 pt-4">
        <span className="text-[10px] font-mono tracking-widest text-zinc-600 uppercase">
          ✦ Every letter contains a heart filled with gratitude ✦
        </span>
      </footer>
    </div>
  );
}
