"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

const categories = [
  { key: "all", name: "Overall", icon: "🏆" },
  { key: "flood", name: "Flood", icon: "🌊" },
  { key: "earthquake", name: "Earthquake", icon: "🌋" },
  { key: "lightning", name: "Lightning", icon: "⚡" },
  { key: "fire", name: "Fire", icon: "🔥" },
]

// Static placeholder data to prevent infinite loops
const mockLeaderboardData = [
  {
    id: "1",
    playerName: "DisasterHero",
    score: 1250,
    accuracy: 0.95,
    questionsAnswered: 20,
    streak: 8,
    completedAt: new Date(),
  },
  {
    id: "2",
    playerName: "SafetyExpert",
    score: 1100,
    accuracy: 0.88,
    questionsAnswered: 18,
    streak: 5,
    completedAt: new Date(),
  },
  {
    id: "3",
    playerName: "QuizMaster",
    score: 950,
    accuracy: 0.82,
    questionsAnswered: 15,
    streak: 3,
    completedAt: new Date(),
  },
]

const mockPlayerStats = {
  totalGamesPlayed: 5,
  bestScore: 850,
  averageAccuracy: 0.78,
  totalScore: 3200,
  achievements: [],
  favoriteCategory: "flood",
}

export default function LeaderboardPage() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState("all")

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  const getRankSuffix = (rank: number) => {
    if (rank % 10 === 1 && rank % 100 !== 11) return "st"
    if (rank % 10 === 2 && rank % 100 !== 12) return "nd"
    if (rank % 10 === 3 && rank % 100 !== 13) return "rd"
    return "th"
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B0B0D] to-[#070708]">
      {/* Header */}
      <div className="border-b border-white/10 bg-[#0F1112]/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/")}
              className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#0F1112] border border-white/10 hover:bg-[#1A1A1C] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <h1 className="text-2xl font-bold text-white">Leaderboard</h1>
          </div>
          <div className="text-[#BFC3C8] text-sm">
            {mockPlayerStats.totalGamesPlayed} games played • Best: {mockPlayerStats.bestScore} pts
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setSelectedCategory(category.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === category.key
                  ? "bg-[#F25045] text-black"
                  : "bg-[#0F1112] border border-white/10 text-white hover:bg-[#1A1A1C]"
              }`}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Leaderboard */}
          <div className="lg:col-span-2">
            <div className="bg-[#0F1112] backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                🏆 Top Players
                {selectedCategory !== "all" && (
                  <span className="text-sm text-[#BFC3C8] font-normal">
                    ({categories.find((c) => c.key === selectedCategory)?.name})
                  </span>
                )}
              </h2>

              <div className="space-y-3">
                {mockLeaderboardData.map((entry, index) => (
                  <div
                    key={entry.id}
                    className={`flex items-center gap-4 p-4 rounded-xl transition-colors ${
                      index < 3
                        ? "bg-gradient-to-r from-[#F25045]/10 to-transparent border border-[#F25045]/20"
                        : "bg-[#1A1A1C] hover:bg-[#1F1F21]"
                    }`}
                  >
                    <div className="flex-shrink-0 w-8 text-center">
                      {index === 0 && <div className="text-2xl">🥇</div>}
                      {index === 1 && <div className="text-2xl">🥈</div>}
                      {index === 2 && <div className="text-2xl">🥉</div>}
                      {index > 2 && (
                        <div className="text-[#BFC3C8] font-bold">
                          {index + 1}
                          {getRankSuffix(index + 1)}
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-white font-bold">{entry.playerName}</div>
                          <div className="text-[#BFC3C8] text-sm flex items-center gap-2">
                            <span>{Math.round(entry.accuracy * 100)}% accuracy</span>
                            <span>•</span>
                            <span>{entry.questionsAnswered} questions</span>
                            {entry.streak > 1 && (
                              <>
                                <span>•</span>
                                <span className="text-[#F25045]">{entry.streak} streak</span>
                              </>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-[#F25045]">{entry.score}</div>
                          <div className="text-[#BFC3C8] text-xs">{formatDate(entry.completedAt)}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Player Stats */}
            <div className="bg-[#0F1112] backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">📊 Your Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-[#BFC3C8]">Games Played</span>
                  <span className="text-white font-bold">{mockPlayerStats.totalGamesPlayed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#BFC3C8]">Best Score</span>
                  <span className="text-[#F25045] font-bold">{mockPlayerStats.bestScore}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#BFC3C8]">Avg Accuracy</span>
                  <span className="text-white font-bold">{Math.round(mockPlayerStats.averageAccuracy * 100)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#BFC3C8]">Total Score</span>
                  <span className="text-white font-bold">{mockPlayerStats.totalScore}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#BFC3C8]">Favorite</span>
                  <span className="text-white font-bold capitalize">{mockPlayerStats.favoriteCategory}</span>
                </div>
              </div>
            </div>

            {/* All Achievements */}
            <div className="bg-[#0F1112] backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">🎖️ Achievements (0/7)</h3>
              <div className="grid grid-cols-3 gap-2">
                {[
                  "first_victory",
                  "perfect_score",
                  "speed_demon",
                  "streak_master",
                  "disaster_expert",
                  "high_scorer",
                  "persistent_learner",
                ].map((achievementId) => {
                  const template = {
                    first_victory: { icon: "🏆", name: "First Victory" },
                    perfect_score: { icon: "💯", name: "Perfect Score" },
                    speed_demon: { icon: "⚡", name: "Speed Demon" },
                    streak_master: { icon: "🔥", name: "Streak Master" },
                    disaster_expert: { icon: "🎓", name: "Disaster Expert" },
                    high_scorer: { icon: "⭐", name: "High Scorer" },
                    persistent_learner: { icon: "📚", name: "Persistent Learner" },
                  }[achievementId]

                  return (
                    <div
                      key={achievementId}
                      className="aspect-square rounded-lg flex items-center justify-center text-2xl bg-[#1A1A1C] border border-white/10 opacity-50"
                      title={template?.name}
                    >
                      🔒
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
