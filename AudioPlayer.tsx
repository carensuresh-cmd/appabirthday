import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const synthNodesRef = useRef<AudioNode[]>([]);

  const startAudio = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Play soft synth loop
      playAmbientChordLoop();
      setIsPlaying(true);
    } catch (e) {
      console.warn("Audio Context failed to start", e);
    }
  };

  const stopAudio = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    // Fade out active nodes
    synthNodesRef.current.forEach((node) => {
      try {
        if (node instanceof GainNode) {
          node.gain.setValueAtTime(node.gain.value, audioCtxRef.current?.currentTime || 0);
          node.gain.exponentialRampToValueAtTime(0.0001, (audioCtxRef.current?.currentTime || 0) + 1.5);
        }
      } catch (err) {}
    });
    setTimeout(() => {
      synthNodesRef.current = [];
    }, 1600);
    setIsPlaying(false);
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  const playOscillator = (freq: number, start: number, duration: number, volume: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "triangle"; // Soft flute/piano harmonic tone
    osc.frequency.setValueAtTime(freq, start);

    // Apply lowpass filter to make it deeply warm & cinematic
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(800, start);
    filter.Q.setValueAtTime(1, start);

    gain.gain.setValueAtTime(0, start);
    // Slow cinematic attack (fade-in)
    gain.gain.linearRampToValueAtTime(volume, start + 1.2);
    // Slow cinematic release (fade-out)
    gain.gain.setValueAtTime(volume, start + duration - 1.5);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    // Connections
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration);

    synthNodesRef.current.push(gain);
  };

  const playAmbientChordLoop = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    // A beautiful cinematic ambient chord progression (Cmaj9 - Fmaj7 - Am9 - G6)
    // Over a supportive drone base note (60 BPM: 8 seconds per chord)
    const chords = [
      // Cmaj9: C3 (130.81), G3 (196.00), B3 (246.94), E4 (329.63), G4 (392.00)
      [130.81, 196.00, 246.94, 329.63, 392.00],
      // Fmaj7: F2 (87.31), A3 (220.00), C4 (261.63), E4 (329.63), G4 (392.00)
      [87.31, 220.00, 261.63, 329.63, 392.00],
      // Am9: A2 (110.00), E3 (164.81), C4 (261.63), E4 (329.63), B4 (493.88)
      [110.00, 164.81, 261.63, 329.63, 493.88],
      // G6: G2 (98.00), D3 (146.83), B3 (246.94), D4 (293.66), E4 (329.63)
      [98.00, 146.83, 246.94, 293.66, 329.63]
    ];

    let chordIdx = 0;
    const playNextChord = () => {
      const now = ctx.currentTime;
      const notes = chords[chordIdx];
      const duration = 7.8; // overlap slightly less than 8s interval

      // Base note - deep support drone
      playOscillator(notes[0], now, duration, 0.05);
      
      // Arpeggiated slow entry for chord tones
      notes.slice(1).forEach((note, index) => {
        const delay = index * 0.4; // staggered romantic entry
        playOscillator(note, now + delay, duration - delay, 0.03);
      });

      chordIdx = (chordIdx + 1) % chords.length;
    };

    // Play first immediately
    playNextChord();

    // Loop every 8 seconds
    timerRef.current = setInterval(() => {
      playNextChord();
    }, 8000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div
      id="cinematic-audio-player"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800/80 px-4 py-2.5 rounded-full shadow-lg transition-all duration-300 backdrop-blur-md"
    >
      <div className="flex flex-col items-end">
        <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">Appa's Soundtrack</span>
        <span className="text-[11px] font-medium tracking-wide text-zinc-300">
          {isPlaying ? "Ambient Symphony" : "Music is Off"}
        </span>
      </div>
      <button
        id="toggle-soundtrack-btn"
        onClick={togglePlayback}
        className="p-1.5 rounded-full bg-zinc-800 text-zinc-300 hover:text-amber-400 hover:bg-zinc-700 transition-all duration-200"
        title={isPlaying ? "Mute Background Music" : "Play Theme Music"}
      >
        {isPlaying ? (
          <div className="flex items-center gap-1.5 px-0.5">
            <Volume2 size={16} className="text-amber-400 animate-pulse" />
            <div className="flex gap-0.5 items-end h-3">
              <span className="w-[2px] bg-amber-400/80 animate-bounce h-2" style={{ animationDelay: '0.1s', animationDuration: '0.6s' }}></span>
              <span className="w-[2px] bg-amber-400/80 animate-bounce h-3" style={{ animationDelay: '0.3s', animationDuration: '0.8s' }}></span>
              <span className="w-[2px] bg-amber-400/80 animate-bounce h-1.5" style={{ animationDelay: '0.5s', animationDuration: '0.5s' }}></span>
            </div>
          </div>
        ) : (
          <VolumeX size={16} />
        )}
      </button>
    </div>
  );
}
