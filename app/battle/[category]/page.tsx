"use client"

import { useParams, useRouter } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import BattleScene from "@/components/BattleScene"
import QuestionCard from "@/components/QuestionCard"
import HealthBar from "@/components/HealthBar"
import TimerBar from "@/components/TimerBar"
import EndScreen from "@/components/EndScreen"
import { useQuestionManager } from "@/hooks/useQuestionManager"
import type { Question } from "@/lib/questionManager"

const INITIAL_HP = 100
const QUESTION_TIME = 15
const BASE_CORRECT_DAMAGE = 25
const BASE_WRONG_DAMAGE = 20

export default function BattlePage() {
  const params = useParams()
  const router = useRouter()
  const category = params.category as string

  const { isInitialized, getAdaptiveQuestions, recordAnswer, getCategoryStats } = useQuestionManager()

  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME)
  const [playerHP, setPlayerHP] = useState(INITIAL_HP)
  const [monsterHP, setMonsterHP] = useState(INITIAL_HP)
  const [score, setScore] = useState(0)
  const [gameStatus, setGameStatus] = useState<"playing" | "victory" | "defeat">("playing")
  const [showFeedback, setShowFeedback] = useState(false)
  const [feedbackCorrect, setFeedbackCorrect] = useState(false)
  const [feedbackFact, setFeedbackFact] = useState("")
  const [streak, setStreak] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [wrongAnswers, setWrongAnswers] = useState(0)

  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const isTimerActiveRef = useRef(false)

  useEffect(() => {
    console.log("[v0] Battle page mounted for category:", category)
    console.log("[v0] Question manager initialized:", isInitialized)
  }, [category, isInitialized])

  // Load questions once
  useEffect(() => {
    if (isInitialized) {
      console.log("[v0] Loading questions for category:", category)
      const categoryStats = getCategoryStats(category)
      console.log("[v0] Category stats:", categoryStats)
      const adaptiveQuestions = getAdaptiveQuestions(category, {
        correctAnswers: categoryStats.answeredQuestions * categoryStats.accuracy,
        wrongAnswers: categoryStats.answeredQuestions * (1 - categoryStats.accuracy),
        averageTime: categoryStats.averageTime,
      })
      console.log("[v0] Loaded questions:", adaptiveQuestions.length)
      setQuestions(adaptiveQuestions)
    }
  }, [isInitialized, category, getAdaptiveQuestions, getCategoryStats])

  useEffect(() => {
    if (gameStatus === "playing" && !showFeedback && timeLeft > 0 && !isTimerActiveRef.current) {
      isTimerActiveRef.current = true
      timerRef.current = setTimeout(() => {
        isTimerActiveRef.current = false
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Time's up - handle as timeout
            handleTimeout()
            return QUESTION_TIME
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        isTimerActiveRef.current = false
      }
    }
  }, [timeLeft, gameStatus, showFeedback])

  const handleTimeout = () => {
    if (showFeedback) return

    const currentQuestion = questions[currentQuestionIndex]
    if (!currentQuestion) return

    // Handle timeout as wrong answer
    setShowFeedback(true)
    setFeedbackCorrect(false)
    setFeedbackFact(currentQuestion.fact)

    const newPlayerHP = Math.max(0, playerHP - BASE_WRONG_DAMAGE)
    setPlayerHP(newPlayerHP)
    setWrongAnswers(wrongAnswers + 1)
    setStreak(0)

    // Check defeat
    if (newPlayerHP <= 0) {
      setTimeout(() => setGameStatus("defeat"), 2500)
    } else if (currentQuestionIndex >= questions.length - 1) {
      setTimeout(() => setGameStatus(newPlayerHP >= monsterHP ? "victory" : "defeat"), 2500)
    } else {
      // Next question after delay
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setTimeLeft(QUESTION_TIME)
        setShowFeedback(false)
      }, 2500)
    }
  }

  const handleAnswer = (selectedAnswer: string) => {
    if (showFeedback) return

    if (timerRef.current) {
      clearTimeout(timerRef.current)
      isTimerActiveRef.current = false
    }

    const currentQuestion = questions[currentQuestionIndex]
    if (!currentQuestion) return

    const isCorrect = selectedAnswer === currentQuestion.answer
    const timeSpent = QUESTION_TIME - timeLeft

    // Show feedback
    setShowFeedback(true)
    setFeedbackCorrect(isCorrect)
    setFeedbackFact(currentQuestion.fact)

    if (isCorrect) {
      // Correct answer
      const newMonsterHP = Math.max(0, monsterHP - BASE_CORRECT_DAMAGE)
      const newScore = score + 10 + Math.max(0, timeLeft - 5)
      const newStreak = streak + 1

      setMonsterHP(newMonsterHP)
      setScore(newScore)
      setStreak(newStreak)
      setCorrectAnswers(correctAnswers + 1)

      // Check victory
      if (newMonsterHP <= 0) {
        setTimeout(() => setGameStatus("victory"), 2500)
      } else if (currentQuestionIndex >= questions.length - 1) {
        setTimeout(() => setGameStatus("victory"), 2500)
      } else {
        // Next question after delay
        setTimeout(() => {
          setCurrentQuestionIndex(currentQuestionIndex + 1)
          setTimeLeft(QUESTION_TIME)
          setShowFeedback(false)
        }, 2500)
      }
    } else {
      // Wrong answer
      const newPlayerHP = Math.max(0, playerHP - BASE_WRONG_DAMAGE)
      setPlayerHP(newPlayerHP)
      setWrongAnswers(wrongAnswers + 1)
      setStreak(0)

      // Check defeat
      if (newPlayerHP <= 0) {
        setTimeout(() => setGameStatus("defeat"), 2500)
      } else if (currentQuestionIndex >= questions.length - 1) {
        setTimeout(() => setGameStatus(newPlayerHP >= monsterHP ? "victory" : "defeat"), 2500)
      } else {
        // Next question after delay
        setTimeout(() => {
          setCurrentQuestionIndex(currentQuestionIndex + 1)
          setTimeLeft(QUESTION_TIME)
          setShowFeedback(false)
        }, 2500)
      }
    }
  }

  const handlePlayAgain = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      isTimerActiveRef.current = false
    }

    const categoryStats = getCategoryStats(category)
    const adaptiveQuestions = getAdaptiveQuestions(category, {
      correctAnswers: categoryStats.answeredQuestions * categoryStats.accuracy,
      wrongAnswers: categoryStats.answeredQuestions * (1 - categoryStats.accuracy),
      averageTime: categoryStats.averageTime,
    })

    setQuestions(adaptiveQuestions)
    setCurrentQuestionIndex(0)
    setTimeLeft(QUESTION_TIME)
    setPlayerHP(INITIAL_HP)
    setMonsterHP(INITIAL_HP)
    setScore(0)
    setGameStatus("playing")
    setShowFeedback(false)
    setStreak(0)
    setCorrectAnswers(0)
    setWrongAnswers(0)
  }

  const handleBackToMenu = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      isTimerActiveRef.current = false
    }
    router.push("/")
  }

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0B0B0D] to-[#070708] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#F25045] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <div className="text-white">Loading questions...</div>
        </div>
      </div>
    )
  }

  if (!questions.length) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0B0B0D] to-[#070708] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">No questions available</h1>
          <p className="text-[#BFC3C8] mb-6">
            The "{category}" category might not exist or has no questions loaded.
            <br />
            Check the console for more details.
          </p>
          <div className="space-y-4">
            <button
              onClick={() => router.push("/battle/flood")}
              className="block mx-auto px-6 py-3 rounded-2xl bg-[#F25045] text-black font-semibold hover:scale-105 transition-transform"
            >
              Try Flood Category
            </button>
            <button
              onClick={handleBackToMenu}
              className="block mx-auto px-6 py-3 rounded-2xl bg-[#0F1112] border border-white/10 text-white font-semibold hover:scale-105 transition-transform"
            >
              Back to Menu
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (gameStatus !== "playing") {
    const gameStateForEndScreen = {
      playerHP,
      monsterHP,
      score,
      currentQuestionIndex,
      timeLeft,
      gameStatus,
      correctAnswers,
      wrongAnswers,
      streak,
      difficulty: 1,
      startTime: Date.now(),
    }

    return (
      <EndScreen
        gameState={gameStateForEndScreen}
        category={category}
        onPlayAgain={handlePlayAgain}
        onBackToMenu={handleBackToMenu}
        totalQuestions={questions.length}
      />
    )
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B0B0D] to-[#070708] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-6 max-w-6xl mx-auto w-full">
        <HealthBar label="Hero" hp={playerHP} maxHP={INITIAL_HP} color="#F25045" side="left" />
        <div className="text-center">
          <div className="text-white font-bold text-lg">Score: {score}</div>
          <div className="text-[#BFC3C8] text-sm">
            Question {currentQuestionIndex + 1} of {questions.length}
          </div>
          {streak > 1 && <div className="text-[#F25045] text-sm font-bold animate-pulse">🔥 {streak} Streak!</div>}
        </div>
        <HealthBar label="Monster" hp={monsterHP} maxHP={INITIAL_HP} color="#FF6B6B" side="right" />
      </div>

      {/* Battle Scene */}
      <div className="flex-1 flex items-center justify-center px-6">
        <BattleScene
          category={category}
          isAttacking={showFeedback}
          isHeroAttacking={feedbackCorrect}
          playerHP={playerHP}
          monsterHP={monsterHP}
        />
      </div>

      {/* Question Area */}
      <div className="p-6 max-w-4xl mx-auto w-full">
        <TimerBar timeLeft={timeLeft} maxTime={QUESTION_TIME} />
        <QuestionCard
          question={currentQuestion}
          onAnswer={handleAnswer}
          showFeedback={{
            show: showFeedback,
            isCorrect: feedbackCorrect,
            fact: feedbackFact,
          }}
          disabled={showFeedback}
        />
      </div>
    </div>
  )
}
