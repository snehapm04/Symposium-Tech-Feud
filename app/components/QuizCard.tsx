"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface QuizCardProps {
  option: string;
  score: number;
  index: number;
  isRevealed: boolean;
  onReveal: () => void;
}

export default function QuizCard({ option, score, index, isRevealed, onReveal }: QuizCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      onReveal();
    }
  };

  return (
    <div 
      className="relative w-full h-24 cursor-pointer"
      style={{ perspective: "1000px" }}
      onClick={handleClick}
    >
      <motion.div
        className="w-full h-full absolute"
        style={{
          transformStyle: "preserve-3d",
          transformOrigin: "center",
        }}
        initial={false}
        animate={{ rotateX: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
      >
        {/* Front of card */}
        <div
          className="w-full h-full absolute bg-[#1947BA] border-4 border-white rounded-lg shadow-lg flex items-center justify-between px-6"
          style={{
            backfaceVisibility: "hidden",
          }}
        >
          <span className="text-white text-2xl font-bold">{index + 1}</span>
        </div>

        {/* Back of card */}
        <div
          className="w-full h-full absolute bg-[#1947BA] border-4 border-white rounded-lg shadow-lg flex items-center justify-between px-6"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateX(180deg)",
          }}
        >
          <div className="flex items-center justify-between w-full">
            <span className="uppercase text-yellow-400 text-2xl font-bold">{option}</span>
            <span className="text-4xl text-yellow-400 font-bold">{score}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}