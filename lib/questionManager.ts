interface Question {
  question: string
  options: string[]
  answer: string
  fact: string
  difficulty?: "easy" | "medium" | "hard"
  category?: string
  id?: string
}

interface QuestionStats {
  totalAnswered: number
  correctAnswers: number
  wrongAnswers: number
  averageTime: number
  lastAnswered: Date
}

interface QuestionProgress {
  questionId: string
  isCorrect: boolean
  timeSpent: number
  timestamp: Date
}

class QuestionManager {
  private questions: Record<string, Question[]> = {}
  private questionStats: Record<string, QuestionStats> = {}
  private questionProgress: QuestionProgress[] = []

  constructor(questionsData: Record<string, Question[]>) {
    this.questions = this.processQuestions(questionsData)
    this.loadStats()
  }

  private processQuestions(questionsData: Record<string, Question[]>): Record<string, Question[]> {
    const processed: Record<string, Question[]> = {}

    Object.entries(questionsData).forEach(([category, questions]) => {
      processed[category] = questions.map((q, index) => ({
        ...q,
        id: `${category}_${index}`,
        category,
        difficulty: this.inferDifficulty(q),
      }))
    })

    return processed
  }

  private inferDifficulty(question: Question): "easy" | "medium" | "hard" {
    const questionLength = question.question.length
    const optionsComplexity = question.options.reduce((sum, opt) => sum + opt.length, 0) / question.options.length

    if (questionLength < 50 && optionsComplexity < 20) return "easy"
    if (questionLength < 100 && optionsComplexity < 35) return "medium"
    return "hard"
  }

  private loadStats(): void {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("disaster-quiz-stats")
      if (saved) {
        this.questionStats = JSON.parse(saved)
      }

      const progress = localStorage.getItem("disaster-quiz-progress")
      if (progress) {
        this.questionProgress = JSON.parse(progress).map((p: any) => ({
          ...p,
          timestamp: new Date(p.timestamp),
        }))
      }
    }
  }

  private saveStats(): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("disaster-quiz-stats", JSON.stringify(this.questionStats))
      localStorage.setItem("disaster-quiz-progress", JSON.stringify(this.questionProgress))
    }
  }

  getQuestions(
    category: string,
    options?: {
      difficulty?: "easy" | "medium" | "hard"
      shuffle?: boolean
      limit?: number
      excludeAnswered?: boolean
    },
  ): Question[] {
    let questions = this.questions[category] || []

    // Filter by difficulty
    if (options?.difficulty) {
      questions = questions.filter((q) => q.difficulty === options.difficulty)
    }

    // Exclude previously answered questions
    if (options?.excludeAnswered) {
      const answeredIds = this.questionProgress.map((p) => p.questionId)
      questions = questions.filter((q) => !answeredIds.includes(q.id!))
    }

    // Shuffle questions
    if (options?.shuffle !== false) {
      questions = this.shuffleArray([...questions])
    }

    // Limit number of questions
    if (options?.limit) {
      questions = questions.slice(0, options.limit)
    }

    return questions
  }

  getAdaptiveQuestions(
    category: string,
    playerPerformance: {
      correctAnswers: number
      wrongAnswers: number
      averageTime: number
    },
  ): Question[] {
    const totalAnswered = playerPerformance.correctAnswers + playerPerformance.wrongAnswers
    const accuracy = totalAnswered > 0 ? playerPerformance.correctAnswers / totalAnswered : 0

    let targetDifficulty: "easy" | "medium" | "hard"

    if (accuracy >= 0.8 && totalAnswered >= 3) {
      targetDifficulty = "hard"
    } else if (accuracy >= 0.6 && totalAnswered >= 2) {
      targetDifficulty = "medium"
    } else {
      targetDifficulty = "easy"
    }

    return this.getQuestions(category, {
      difficulty: targetDifficulty,
      shuffle: true,
      limit: 10,
    })
  }

  recordAnswer(questionId: string, isCorrect: boolean, timeSpent: number): void {
    // Record progress
    this.questionProgress.push({
      questionId,
      isCorrect,
      timeSpent,
      timestamp: new Date(),
    })

    // Update stats
    if (!this.questionStats[questionId]) {
      this.questionStats[questionId] = {
        totalAnswered: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        averageTime: 0,
        lastAnswered: new Date(),
      }
    }

    const stats = this.questionStats[questionId]
    stats.totalAnswered += 1
    if (isCorrect) {
      stats.correctAnswers += 1
    } else {
      stats.wrongAnswers += 1
    }

    // Update average time
    stats.averageTime = (stats.averageTime * (stats.totalAnswered - 1) + timeSpent) / stats.totalAnswered
    stats.lastAnswered = new Date()

    this.saveStats()
  }

  getQuestionStats(questionId: string): QuestionStats | null {
    return this.questionStats[questionId] || null
  }

  getCategoryStats(category: string): {
    totalQuestions: number
    answeredQuestions: number
    accuracy: number
    averageTime: number
  } {
    const categoryQuestions = this.questions[category] || []
    const categoryIds = categoryQuestions.map((q) => q.id!)

    const relevantProgress = this.questionProgress.filter((p) => categoryIds.includes(p.questionId))

    const totalAnswered = relevantProgress.length
    const correctAnswers = relevantProgress.filter((p) => p.isCorrect).length
    const averageTime =
      totalAnswered > 0 ? relevantProgress.reduce((sum, p) => sum + p.timeSpent, 0) / totalAnswered : 0

    return {
      totalQuestions: categoryQuestions.length,
      answeredQuestions: new Set(relevantProgress.map((p) => p.questionId)).size,
      accuracy: totalAnswered > 0 ? correctAnswers / totalAnswered : 0,
      averageTime,
    }
  }

  getWeakAreas(category: string): Question[] {
    const categoryQuestions = this.questions[category] || []

    return categoryQuestions
      .filter((q) => {
        const stats = this.questionStats[q.id!]
        return stats && stats.totalAnswered >= 2 && stats.correctAnswers / stats.totalAnswered < 0.5
      })
      .sort((a, b) => {
        const statsA = this.questionStats[a.id!]
        const statsB = this.questionStats[b.id!]
        return statsA.correctAnswers / statsA.totalAnswered - statsB.correctAnswers / statsB.totalAnswered
      })
  }

  getRecentProgress(days = 7): QuestionProgress[] {
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - days)

    return this.questionProgress.filter((p) => p.timestamp >= cutoffDate)
  }

  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  resetProgress(category?: string): void {
    if (category) {
      const categoryQuestions = this.questions[category] || []
      const categoryIds = categoryQuestions.map((q) => q.id!)

      this.questionProgress = this.questionProgress.filter((p) => !categoryIds.includes(p.questionId))

      categoryIds.forEach((id) => {
        delete this.questionStats[id]
      })
    } else {
      this.questionProgress = []
      this.questionStats = {}
    }

    this.saveStats()
  }

  exportProgress(): string {
    return JSON.stringify(
      {
        stats: this.questionStats,
        progress: this.questionProgress,
        exportDate: new Date().toISOString(),
      },
      null,
      2,
    )
  }

  importProgress(data: string): boolean {
    try {
      const parsed = JSON.parse(data)
      if (parsed.stats && parsed.progress) {
        this.questionStats = parsed.stats
        this.questionProgress = parsed.progress.map((p: any) => ({
          ...p,
          timestamp: new Date(p.timestamp),
        }))
        this.saveStats()
        return true
      }
    } catch (error) {
      console.error("Failed to import progress:", error)
    }
    return false
  }
}

export default QuestionManager
export type { Question, QuestionStats, QuestionProgress }
