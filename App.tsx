import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import PasscodeScreen from "./components/PasscodeScreen";
import MovieTicket from "./components/MovieTicket";
import TheatreScreen from "./components/TheatreScreen";
import MainMenu from "./components/MainMenu";
import MemoryLane from "./components/MemoryLane";
import Letters from "./components/Letters";
import EndingCredits from "./components/EndingCredits";

type FlowState = "passcode" | "ticket" | "theatre" | "menu" | "memory_lane" | "letters" | "credits";

export default function App() {
  const [flowState, setFlowState] = useState<FlowState>("passcode");
  const [hasVisitedMemoryLane, setHasVisitedMemoryLane] = useState<boolean>(false);
  const [hasVisitedLetters, setHasVisitedLetters] = useState<boolean>(false);
  
  // Track IDs of letters that Appa has successfully completed matching quizzes for
  const [completedLetters, setCompletedLetters] = useState<string[]>([]);

  const handleUnlock = () => {
    setFlowState("ticket");
  };

  const handleTicketClick = () => {
    setFlowState("theatre");
  };

  const handleTheatreComplete = () => {
    setFlowState("menu");
  };

  const handleSelectMemoryLane = () => {
    setHasVisitedMemoryLane(true);
    setFlowState("memory_lane");
  };

  const handleSelectLetters = () => {
    setHasVisitedLetters(true);
    setFlowState("letters");
  };

  const handleLetterComplete = (letterId: string) => {
    if (!completedLetters.includes(letterId)) {
      setCompletedLetters((prev) => [...prev, letterId]);
    }
  };

  const handleEndScreening = () => {
    setFlowState("credits");
  };

  const handleRestartScreening = () => {
    setFlowState("passcode");
    setHasVisitedMemoryLane(false);
    setHasVisitedLetters(false);
    setCompletedLetters([]);
  };

  return (
    <div className="relative min-h-screen bg-black text-white w-full h-full font-sans overflow-x-hidden">


      {/* Screen Transitions Manager */}
      <AnimatePresence mode="wait">
        <motion.div
          key={flowState}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="w-full min-h-screen"
        >
          {flowState === "passcode" && (
            <PasscodeScreen onUnlock={handleUnlock} />
          )}

          {flowState === "ticket" && (
            <MovieTicket onTicketClick={handleTicketClick} />
          )}

          {flowState === "theatre" && (
            <TheatreScreen onComplete={handleTheatreComplete} />
          )}

          {flowState === "menu" && (
            <MainMenu
              onSelectMemoryLane={handleSelectMemoryLane}
              onSelectLetters={handleSelectLetters}
              onEndScreening={handleEndScreening}
              hasVisitedMemoryLane={hasVisitedMemoryLane}
              hasVisitedLetters={hasVisitedLetters}
            />
          )}

          {flowState === "memory_lane" && (
            <MemoryLane onBack={() => setFlowState("menu")} />
          )}

          {flowState === "letters" && (
            <Letters
              onBack={() => setFlowState("menu")}
              completedLetters={completedLetters}
              onLetterComplete={handleLetterComplete}
            />
          )}

          {flowState === "credits" && (
            <EndingCredits onRestart={handleRestartScreening} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
