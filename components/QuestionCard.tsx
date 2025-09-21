"use client"

import { useEffect } from "react"

interface Question {
  question: string
  options: string[]
  answer: string
  fact: string
}

interface QuestionCardProps {
  question: Question
  onAnswer: (answer: string) => void
  showFeedback: {
    show: boolean
    isCorrect: boolean
    fact: string
  }
  disabled: boolean
}

export default function QuestionCard({ question, onAnswer, showFeedback, disabled }: QuestionCardProps) {
  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (disabled) return

      const key = e.key
      if (key >= "1" && key <= "4") {
        const index = Number.parseInt(key) - 1
        if (question.options[index]) {
          onAnswer(question.options[index])
        }
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [question.options, onAnswer, disabled])

  return (
    <div className="bg-[#0F1112] backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-xl">
      {/* Question */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white text-balance leading-relaxed">{question.question}</h2>
      </div>

      {/* Answer Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        {question.options.map((option, index) => {
          let buttonClass = "w-full p-4 rounded-xl border text-left transition-all duration-200 font-medium"

          if (showFeedback.show) {
            if (option === question.answer) {
              buttonClass += " bg-green-500/20 border-green-500 text-green-400"
            } else {
              buttonClass += " bg-[#1A1A1C] border-white/10 text-[#BFC3C8] opacity-60"
            }
          } else {
            buttonClass +=
              " bg-[#1A1A1C] border-white/10 text-white hover:bg-[#F25045]/10 hover:border-[#F25045] hover:scale-[1.02] focus:bg-[#F25045]/10 focus:border-[#F25045] focus:outline-none"
          }

          return (
            <button
              key={index}
              onClick={() => !disabled && onAnswer(option)}
              disabled={disabled}
              className={buttonClass}
              aria-label={`Option ${index + 1}: ${option}`}
            >
              <span className="text-[#F25045] font-bold mr-3">{index + 1}.</span>
              {option}
            </button>
          )
        })}
      </div>

      {/* Feedback */}
      {showFeedback.show && (
        <div
          className={`p-4 rounded-xl border ${
            showFeedback.isCorrect
              ? "bg-green-500/10 border-green-500/30 text-green-400"
              : "bg-red-500/10 border-red-500/30 text-red-400"
          }`}
          role="alert"
          aria-live="polite"
        >
          <div className="font-bold mb-2">{showFeedback.isCorrect ? "✅ Correct!" : "❌ Incorrect!"}</div>
          <div className="text-sm text-[#BFC3C8]">{showFeedback.fact}</div>
        </div>
      )}

      {/* Keyboard Hint */}
      {!showFeedback.show && (
        <div className="text-center text-xs text-[#BFC3C8] mt-4">Use keys 1-4 or click to answer</div>
      )}
    </div>
  )
}
