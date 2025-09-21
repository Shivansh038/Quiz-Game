"use client"

import { useState } from "react"
// import { useLeaderboard } from "@/hooks/useLeaderboard"

interface GameState {
  playerHP: number
  monsterHP: number
  score: number
  currentQuestionIndex: number
  timeLeft: number
  gameStatus: "playing" | "victory" | "defeat"
  correctAnswers: number
  wrongAnswers: number
  streak: number
  difficulty: number
  startTime: number
}

interface EndScreenProps {
  gameState: GameState
  category: string
  onPlayAgain: () => void
  onBackToMenu: () => void
  totalQuestions: number
}

const categoryNames = {
  flood: "Flood",
  earthquake: "Earthquake",
  lightning: "Lightning",
  fire: "Fire",
}

export default function EndScreen({ gameState, category, onPlayAgain, onBackToMenu, totalQuestions }: EndScreenProps) {
  // const { submitScore, getPlayerRank } = useLeaderboard()
  const [playerName, setPlayerName] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [playerRank, setPlayerRank] = useState<number | null>(null)

  const isVictory = gameState.gameStatus === "victory"
  const categoryName = categoryNames[category as keyof typeof categoryNames] || category
  const accuracy = totalQuestions > 0 ? gameState.correctAnswers / totalQuestions : 0
  const gameDuration = Date.now() - gameState.startTime

  const handleSubmitScore = () => {
    if (!playerName.trim()) return

    // const entry = submitScore(playerName.trim(), gameState.score, category, {
    //   accuracy,
    //   streak: gameState.streak,
    //   timeBonus: 0, // Calculate if needed
    //   difficulty: gameState.difficulty,
    //   questionsAnswered: totalQuestions,
    //   correctAnswers: gameState.correctAnswers,
    //   gameDuration,
    // })

    // if (entry) {
    //   const rank = getPlayerRank(gameState.score, category)
    //   setPlayerRank(rank)
    //   setIsSubmitted(true)
    // }

    // Mock submission for now
    setPlayerRank(Math.floor(Math.random() * 10) + 1)
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B0B0D] to-[#070708] flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center">
        {/* Result Header */}
        <div className="mb-8">
          <div className="text-6xl mb-4">{isVictory ? "🏆" : "💀"}</div>
          <h1 className="text-4xl font-bold text-white mb-4">
            {isVictory ? `You defeated the ${categoryName} Monster!` : `The ${categoryName} Monster defeated you!`}
          </h1>
          <p className="text-[#BFC3C8] text-lg">
            {isVictory
              ? "Congratulations! You've mastered disaster safety knowledge."
              : "Don't give up! Try again to learn more disaster safety tips."}
          </p>
        </div>

        {/* Stats */}
        <div className="bg-[#0F1112] backdrop-blur-sm border border-white/10 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Battle Results</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#F25045]">{gameState.score}</div>
              <div className="text-sm text-[#BFC3C8]">Final Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{gameState.correctAnswers}</div>
              <div className="text-sm text-[#BFC3C8]">Correct</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{gameState.wrongAnswers}</div>
              <div className="text-sm text-[#BFC3C8]">Wrong</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{Math.round(accuracy * 100)}%</div>
              <div className="text-sm text-[#BFC3C8]">Accuracy</div>
            </div>
          </div>

          {gameState.streak > 1 && (
            <div className="text-center mb-4">
              <div className="text-[#F25045] font-bold">🔥 Best Streak: {gameState.streak}</div>
            </div>
          )}

          {/* Score Submission */}
          {!isSubmitted ? (
            <div className="border-t border-white/10 pt-4">
              <div className="text-white font-bold mb-3">Submit your score to the leaderboard!</div>
              <div className="flex gap-3 max-w-md mx-auto">
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-xl bg-[#1A1A1C] border border-white/10 text-white placeholder-[#BFC3C8] focus:border-[#F25045] focus:outline-none"
                  maxLength={20}
                />
                <button
                  onClick={handleSubmitScore}
                  disabled={!playerName.trim()}
                  className="px-6 py-2 rounded-xl bg-[#F25045] text-black font-semibold hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 transition-all duration-200"
                >
                  Submit
                </button>
              </div>
            </div>
          ) : (
            <div className="border-t border-white/10 pt-4">
              <div className="text-green-400 font-bold mb-2">✅ Score submitted!</div>
              {playerRank && (
                <div className="text-[#BFC3C8]">
                  You ranked #{playerRank} in {categoryName} category!
                </div>
              )}
            </div>
          )}
        </div>

        {/* Safety Tip */}
        <div className="bg-[#201212] border border-[#F25045]/20 rounded-2xl p-6 mb-8">
          <h3 className="text-lg font-bold text-[#F25045] mb-2">💡 Remember</h3>
          <p className="text-[#BFC3C8] text-sm">
            {isVictory
              ? `Great job learning ${categoryName.toLowerCase()} safety! Share this knowledge with others to help keep everyone safe.`
              : `Every mistake is a learning opportunity. Review the safety facts and try again to improve your disaster preparedness.`}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onPlayAgain}
            className="px-6 py-3 rounded-2xl bg-[#F25045] text-black font-semibold hover:scale-105 hover:shadow-[0_0_20px_rgba(242,80,69,0.4)] transition-all duration-200"
          >
            🔄 Play Again
          </button>
          <button
            onClick={onBackToMenu}
            className="px-6 py-3 rounded-2xl bg-[#0F1112] border border-white/10 text-white hover:bg-[#1A1A1C] transition-colors"
          >
            🏠 Choose Another Quiz
          </button>
          <button
            onClick={() => (window.location.href = "/leaderboard")}
            className="px-6 py-3 rounded-2xl bg-[#0F1112] border border-white/10 text-white hover:bg-[#1A1A1C] transition-colors"
          >
            🏆 View Leaderboard
          </button>
        </div>
      </div>
    </div>
  )
}
