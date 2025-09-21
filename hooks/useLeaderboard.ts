"use client"

import { useState, useEffect, useMemo, useCallback } from "react"
import LeaderboardManager from "@/lib/leaderboardManager"

export function useLeaderboard() {
  const [isInitialized, setIsInitialized] = useState(false)

  const leaderboardManager = useMemo(() => {
    if (typeof window !== "undefined") {
      return new LeaderboardManager()
    }
    return null
  }, [])

  useEffect(() => {
    if (leaderboardManager) {
      setIsInitialized(true)
    }
  }, [leaderboardManager])

  const submitScore = useCallback(
    (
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
    ) => {
      return leaderboardManager?.submitScore(playerName, score, category, gameData)
    },
    [leaderboardManager],
  )

  const getLeaderboard = useCallback(
    (category?: string, limit?: number) => {
      return leaderboardManager?.getLeaderboard(category, limit) || []
    },
    [leaderboardManager],
  )

  const getPlayerRank = useCallback(
    (score: number, category?: string) => {
      return leaderboardManager?.getPlayerRank(score, category) || 0
    },
    [leaderboardManager],
  )

  const getPlayerStats = useCallback(() => {
    return (
      leaderboardManager?.getPlayerStats() || {
        totalGamesPlayed: 0,
        totalScore: 0,
        bestScore: 0,
        totalQuestionsAnswered: 0,
        totalCorrectAnswers: 0,
        averageAccuracy: 0,
        achievements: [],
        favoriteCategory: "",
      }
    )
  }, [leaderboardManager])

  const getRecentAchievements = useCallback(
    (days?: number) => {
      return leaderboardManager?.getRecentAchievements(days) || []
    },
    [leaderboardManager],
  )

  const getCategoryStats = useCallback(() => {
    return leaderboardManager?.getCategoryStats() || {}
  }, [leaderboardManager])

  const resetData = useCallback(() => {
    leaderboardManager?.resetData()
  }, [leaderboardManager])

  const exportData = useCallback(() => {
    return leaderboardManager?.exportData() || ""
  }, [leaderboardManager])

  const importData = useCallback(
    (data: string) => {
      return leaderboardManager?.importData(data) || false
    },
    [leaderboardManager],
  )

  return {
    isInitialized,
    submitScore,
    getLeaderboard,
    getPlayerRank,
    getPlayerStats,
    getRecentAchievements,
    getCategoryStats,
    resetData,
    exportData,
    importData,
  }
}
