interface LeaderboardEntry {
  id: string
  playerName: string
  score: number
  category: string
  accuracy: number
  streak: number
  timeBonus: number
  difficulty: number
  completedAt: Date
  questionsAnswered: number
  correctAnswers: number
}

interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlockedAt?: Date
  category?: string
}

interface PlayerStats {
  totalGamesPlayed: number
  totalScore: number
  bestScore: number
  totalQuestionsAnswered: number
  totalCorrectAnswers: number
  averageAccuracy: number
  achievements: Achievement[]
  favoriteCategory: string
}

class LeaderboardManager {
  private leaderboard: LeaderboardEntry[] = []
  private playerStats: PlayerStats = {
    totalGamesPlayed: 0,
    totalScore: 0,
    bestScore: 0,
    totalQuestionsAnswered: 0,
    totalCorrectAnswers: 0,
    averageAccuracy: 0,
    achievements: [],
    favoriteCategory: "",
  }

  private achievements: Achievement[] = [
    {
      id: "first_victory",
      name: "First Victory",
      description: "Win your first battle",
      icon: "🏆",
    },
    {
      id: "perfect_score",
      name: "Perfect Score",
      description: "Answer all questions correctly",
      icon: "💯",
    },
    {
      id: "speed_demon",
      name: "Speed Demon",
      description: "Complete a quiz in under 2 minutes",
      icon: "⚡",
    },
    {
      id: "streak_master",
      name: "Streak Master",
      description: "Get a 5+ answer streak",
      icon: "🔥",
    },
    {
      id: "disaster_expert",
      name: "Disaster Expert",
      description: "Complete all 4 categories",
      icon: "🎓",
    },
    {
      id: "high_scorer",
      name: "High Scorer",
      description: "Score over 500 points",
      icon: "⭐",
    },
    {
      id: "persistent_learner",
      name: "Persistent Learner",
      description: "Play 10 games",
      icon: "📚",
    },
  ]

  constructor() {
    this.loadData()
  }

  private loadData(): void {
    if (typeof window !== "undefined") {
      const savedLeaderboard = localStorage.getItem("disaster-quiz-leaderboard")
      if (savedLeaderboard) {
        this.leaderboard = JSON.parse(savedLeaderboard).map((entry: any) => ({
          ...entry,
          completedAt: new Date(entry.completedAt),
        }))
      }

      const savedStats = localStorage.getItem("disaster-quiz-player-stats")
      if (savedStats) {
        const stats = JSON.parse(savedStats)
        this.playerStats = {
          ...stats,
          achievements:
            stats.achievements?.map((achievement: any) => ({
              ...achievement,
              unlockedAt: achievement.unlockedAt ? new Date(achievement.unlockedAt) : undefined,
            })) || [],
        }
      }
    }
  }

  private saveData(): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("disaster-quiz-leaderboard", JSON.stringify(this.leaderboard))
      localStorage.setItem("disaster-quiz-player-stats", JSON.stringify(this.playerStats))
    }
  }

  submitScore(
    playerName: string,
    score: number,
    category: string,
    gameData: {
      accuracy: number
      streak: number
      timeBonus: number
      difficulty: number
      questionsAnswered: number
      correctAnswers: number
      gameDuration: number
    },
  ): LeaderboardEntry {
    const entry: LeaderboardEntry = {
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      playerName,
      score,
      category,
      accuracy: gameData.accuracy,
      streak: gameData.streak,
      timeBonus: gameData.timeBonus,
      difficulty: gameData.difficulty,
      completedAt: new Date(),
      questionsAnswered: gameData.questionsAnswered,
      correctAnswers: gameData.correctAnswers,
    }

    this.leaderboard.push(entry)
    this.leaderboard.sort((a, b) => b.score - a.score)

    // Keep only top 100 entries
    if (this.leaderboard.length > 100) {
      this.leaderboard = this.leaderboard.slice(0, 100)
    }

    // Update player stats
    this.updatePlayerStats(entry, gameData.gameDuration)

    // Check for achievements
    this.checkAchievements(entry, gameData)

    this.saveData()
    return entry
  }

  private updatePlayerStats(entry: LeaderboardEntry, gameDuration: number): void {
    this.playerStats.totalGamesPlayed += 1
    this.playerStats.totalScore += entry.score
    this.playerStats.bestScore = Math.max(this.playerStats.bestScore, entry.score)
    this.playerStats.totalQuestionsAnswered += entry.questionsAnswered
    this.playerStats.totalCorrectAnswers += entry.correctAnswers

    if (this.playerStats.totalQuestionsAnswered > 0) {
      this.playerStats.averageAccuracy = this.playerStats.totalCorrectAnswers / this.playerStats.totalQuestionsAnswered
    }

    // Update favorite category
    const categoryCount: Record<string, number> = {}
    this.leaderboard.forEach((e) => {
      categoryCount[e.category] = (categoryCount[e.category] || 0) + 1
    })

    this.playerStats.favoriteCategory = Object.entries(categoryCount).reduce((a, b) =>
      categoryCount[a[0]] > categoryCount[b[0]] ? a : b,
    )[0]
  }

  private checkAchievements(entry: LeaderboardEntry, gameData: { gameDuration: number }): void {
    const newAchievements: Achievement[] = []

    // First Victory
    if (
      !this.playerStats.achievements.find((a) => a.id === "first_victory") &&
      this.playerStats.totalGamesPlayed === 1
    ) {
      newAchievements.push({ ...this.achievements.find((a) => a.id === "first_victory")!, unlockedAt: new Date() })
    }

    // Perfect Score
    if (!this.playerStats.achievements.find((a) => a.id === "perfect_score") && entry.accuracy === 1) {
      newAchievements.push({ ...this.achievements.find((a) => a.id === "perfect_score")!, unlockedAt: new Date() })
    }

    // Speed Demon
    if (!this.playerStats.achievements.find((a) => a.id === "speed_demon") && gameData.gameDuration < 120000) {
      newAchievements.push({ ...this.achievements.find((a) => a.id === "speed_demon")!, unlockedAt: new Date() })
    }

    // Streak Master
    if (!this.playerStats.achievements.find((a) => a.id === "streak_master") && entry.streak >= 5) {
      newAchievements.push({ ...this.achievements.find((a) => a.id === "streak_master")!, unlockedAt: new Date() })
    }

    // High Scorer
    if (!this.playerStats.achievements.find((a) => a.id === "high_scorer") && entry.score >= 500) {
      newAchievements.push({ ...this.achievements.find((a) => a.id === "high_scorer")!, unlockedAt: new Date() })
    }

    // Persistent Learner
    if (
      !this.playerStats.achievements.find((a) => a.id === "persistent_learner") &&
      this.playerStats.totalGamesPlayed >= 10
    ) {
      newAchievements.push({
        ...this.achievements.find((a) => a.id === "persistent_learner")!,
        unlockedAt: new Date(),
      })
    }

    // Disaster Expert
    const completedCategories = new Set(this.leaderboard.map((e) => e.category))
    if (!this.playerStats.achievements.find((a) => a.id === "disaster_expert") && completedCategories.size >= 4) {
      newAchievements.push({ ...this.achievements.find((a) => a.id === "disaster_expert")!, unlockedAt: new Date() })
    }

    this.playerStats.achievements.push(...newAchievements)
  }

  getLeaderboard(category?: string, limit = 10): LeaderboardEntry[] {
    let filtered = this.leaderboard

    if (category) {
      filtered = filtered.filter((entry) => entry.category === category)
    }

    return filtered.slice(0, limit)
  }

  getPlayerRank(score: number, category?: string): number {
    const leaderboard = this.getLeaderboard(category, 1000)
    const rank = leaderboard.findIndex((entry) => entry.score <= score)
    return rank === -1 ? leaderboard.length + 1 : rank + 1
  }

  getPlayerStats(): PlayerStats {
    return { ...this.playerStats }
  }

  getRecentAchievements(days = 7): Achievement[] {
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - days)

    return this.playerStats.achievements.filter(
      (achievement) => achievement.unlockedAt && achievement.unlockedAt >= cutoffDate,
    )
  }

  getCategoryStats(): Record<string, { games: number; bestScore: number; averageScore: number }> {
    const stats: Record<string, { games: number; bestScore: number; averageScore: number }> = {}

    this.leaderboard.forEach((entry) => {
      if (!stats[entry.category]) {
        stats[entry.category] = { games: 0, bestScore: 0, averageScore: 0 }
      }

      stats[entry.category].games += 1
      stats[entry.category].bestScore = Math.max(stats[entry.category].bestScore, entry.score)
    })

    // Calculate average scores
    Object.keys(stats).forEach((category) => {
      const categoryEntries = this.leaderboard.filter((e) => e.category === category)
      const totalScore = categoryEntries.reduce((sum, e) => sum + e.score, 0)
      stats[category].averageScore = Math.round(totalScore / categoryEntries.length)
    })

    return stats
  }

  resetData(): void {
    this.leaderboard = []
    this.playerStats = {
      totalGamesPlayed: 0,
      totalScore: 0,
      bestScore: 0,
      totalQuestionsAnswered: 0,
      totalCorrectAnswers: 0,
      averageAccuracy: 0,
      achievements: [],
      favoriteCategory: "",
    }
    this.saveData()
  }

  exportData(): string {
    return JSON.stringify(
      {
        leaderboard: this.leaderboard,
        playerStats: this.playerStats,
        exportDate: new Date().toISOString(),
      },
      null,
      2,
    )
  }

  importData(data: string): boolean {
    try {
      const parsed = JSON.parse(data)
      if (parsed.leaderboard && parsed.playerStats) {
        this.leaderboard = parsed.leaderboard.map((entry: any) => ({
          ...entry,
          completedAt: new Date(entry.completedAt),
        }))
        this.playerStats = {
          ...parsed.playerStats,
          achievements:
            parsed.playerStats.achievements?.map((achievement: any) => ({
              ...achievement,
              unlockedAt: achievement.unlockedAt ? new Date(achievement.unlockedAt) : undefined,
            })) || [],
        }
        this.saveData()
        return true
      }
    } catch (error) {
      console.error("Failed to import leaderboard data:", error)
    }
    return false
  }
}

export default LeaderboardManager
export type { LeaderboardEntry, Achievement, PlayerStats }
