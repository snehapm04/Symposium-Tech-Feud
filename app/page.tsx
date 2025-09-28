"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { questions } from "./data/questions";
import QuizCard from "./components/QuizCard";

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [revealedCards, setRevealedCards] = useState<number[]>([]);
  const [team1Score, setTeam1Score] = useState(0);
  const [team2Score, setTeam2Score] = useState(0);
  const [currentTeam, setCurrentTeam] = useState<1 | 2>(1);

  const handleCardReveal = (index: number) => {
    if (!revealedCards.includes(index)) {
      setRevealedCards([...revealedCards, index]);
      const score = questions[currentQuestion].options[index].score;
      if (currentTeam === 1) {
        setTeam1Score(team1Score + score);
      } else {
        setTeam2Score(team2Score + score);
      }
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setRevealedCards([]);
      setCurrentTeam(currentTeam === 1 ? 2 : 1);
    }
  };

  return (
    <div className="min-h-screen bg-black py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Team Scores */}
        <div className="flex justify-between mb-8">
          <div className={`p-4 rounded-lg ${currentTeam === 1 ? 'bg-yellow-400' : 'bg-[#1947BA]'}`}>
            <h2 className={`text-2xl font-bold ${currentTeam === 1 ? 'text-[#1947BA]' : 'text-yellow-400'}`}>
              Team 1: {team1Score}
            </h2>
          </div>
          <div className={`p-4 rounded-lg ${currentTeam === 2 ? 'bg-yellow-400' : 'bg-[#1947BA]'}`}>
            <h2 className={`text-2xl font-bold ${currentTeam === 2 ? 'text-[#1947BA]' : 'text-yellow-400'}`}>
              Team 2: {team2Score}
            </h2>
          </div>
        </div>

        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="mb-8"
        >
          <div className="bg-[#1947BA] border-4 border-yellow-400 rounded-lg p-6 mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-yellow-400 text-center uppercase">
              {questions[currentQuestion].question}
            </h1>
            <p className="text-white text-center mt-2">
              Current Turn: Team {currentTeam}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 mb-8">
            {questions[currentQuestion].options.map((option, index) => (
              <QuizCard
                key={index}
                option={option.answer}
                score={option.score}
                index={index}
                isRevealed={revealedCards.includes(index)}
                onReveal={() => handleCardReveal(index)}
              />
            ))}
          </div>
        </motion.div>

        <div className="text-center">
          <button
            onClick={handleNextQuestion}
            disabled={currentQuestion === questions.length - 1}
            className={`px-8 py-3 rounded-lg text-lg font-bold transition-all uppercase ${
              currentQuestion === questions.length - 1
                ? "bg-gray-600 text-gray-300 cursor-not-allowed"
                : "bg-yellow-400 hover:bg-yellow-500 text-[#1947BA]"
            }`}
          >
            {currentQuestion === questions.length - 1 ? (
              team1Score > team2Score ? "Team 1 Wins!" : team2Score > team1Score ? "Team 2 Wins!" : "It's a Tie!"
            ) : "Next Question"}
          </button>
        </div>
      </div>
    </div>
  );
}