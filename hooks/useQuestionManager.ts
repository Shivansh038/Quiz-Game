"use client"

import { useState, useEffect, useMemo } from "react"
import QuestionManager from "@/lib/questionManager"
import questionsData from "@/data/questions.json"

export function useQuestionManager() {
  const [isInitialized, setIsInitialized] = useState(false)

  const questionManager = useMemo(() => {
    if (typeof window !== "undefined") {
      return new QuestionManager(questionsData)
    }
    return null
  }, [])

  useEffect(() => {
    if (questionManager) {
      setIsInitialized(true)
    }
  }, [questionManager])

  const getQuestions = (
    category: string,
    options?: {
      difficulty?: "easy" | "medium" | "hard"
      shuffle?: boolean
      limit?: number
      excludeAnswered?: boolean
    },
  ) => {
    return questionManager?.getQuestions(category, options) || []
  }

  const getAdaptiveQuestions = (
    category: string,
    playerPerformance: {
      correctAnswers: number
      wrongAnswers: number
      averageTime: number
    },
  ) => {
    return questionManager?.getAdaptiveQuestions(category, playerPerformance) || []
  }

  const recordAnswer = (questionId: string, isCorrect: boolean, timeSpent: number) => {
    questionManager?.recordAnswer(questionId, isCorrect, timeSpent)
  }

  const getCategoryStats = (category: string) => {
    return (
      questionManager?.getCategoryStats(category) || {
        totalQuestions: 0,
        answeredQuestions: 0,
        accuracy: 0,
        averageTime: 0,
      }
    )
  }

  const getWeakAreas = (category: string) => {
    return questionManager?.getWeakAreas(category) || []
  }

  const getRecentProgress = (days?: number) => {
    return questionManager?.getRecentProgress(days) || []
  }

  const resetProgress = (category?: string) => {
    questionManager?.resetProgress(category)
  }

  const exportProgress = () => {
    return questionManager?.exportProgress() || ""
  }

  const importProgress = (data: string) => {
    return questionManager?.importProgress(data) || false
  }

  return {
    isInitialized,
    getQuestions,
    getAdaptiveQuestions,
    recordAnswer,
    getCategoryStats,
    getWeakAreas,
    getRecentProgress,
    resetProgress,
    exportProgress,
    importProgress,
  }
}
