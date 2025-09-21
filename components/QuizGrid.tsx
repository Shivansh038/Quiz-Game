"use client"

import { useRouter } from "next/navigation"
import { useQuestionManager } from "@/hooks/useQuestionManager"
import { useEffect, useState, useCallback } from "react"

const quizCategories = [
  {
    key: "flood",
    title: "Flood Safety Quiz",
    desc: "Learn how to stay safe during floods",
    icon: "🌊",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    key: "earthquake",
    title: "Earthquake Quiz",
    desc: "Drop, cover and hold on",
    icon: "🌋",
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    key: "lightning",
    title: "Lightning Quiz",
    desc: "Stay safe from lightning strikes",
    icon: "⚡",
    color: "from-yellow-500/20 to-orange-500/20",
  },
  {
    key: "fire",
    title: "Fire Safety Quiz",
    desc: "Prevent & react to fires",
    icon: "🔥",
    color: "from-red-500/20 to-pink-500/20",
  },
]

export default function QuizGrid() {
  const router = useRouter()
  const { isInitialized, getCategoryStats } = useQuestionManager()
  const [categoryStats, setCategoryStats] = useState<Record<string, any>>({})

  useEffect(() => {
    if (isInitialized) {
      const stats: Record<string, any> = {}
      quizCategories.forEach((category) => {
        stats[category.key] = getCategoryStats(category.key)
      })
      setCategoryStats(stats)
    }
  }, [isInitialized]) // Removed getCategoryStats dependency to prevent infinite loop

  const handlePlayQuiz = useCallback(
    (category: string) => {
      console.log(`[v0] Starting quiz for category: ${category}`)
      router.push(`/battle/${category}`)
    },
    [router],
  )

  const handleViewDetails = useCallback((category: string) => {
    // Scroll to the disaster info section
    const element = document.getElementById("disaster-info")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  return (
    <section className="mt-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">How It Works</h2>
        <p className="text-[#BFC3C8] max-w-2xl mx-auto">
          Navigate through disaster scenarios, collect safety items, and learn life-saving tips
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quizCategories.map((category) => {
          const stats = categoryStats[category.key]
          const progress = stats ? (stats.answeredQuestions / stats.totalQuestions) * 100 : 0
          const accuracy = stats ? Math.round(stats.accuracy * 100) : 0

          return (
            <article
              key={category.key}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl shadow-md hover:shadow-xl hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl bg-gradient-to-br ${category.color} border border-white/10`}
                  >
                    {category.icon}
                  </div>
                  {stats && stats.answeredQuestions > 0 && (
                    <div className="text-right">
                      <div className="text-xs text-[#BFC3C8]">Progress</div>
                      <div className="text-sm font-bold text-[#F25045]">{Math.round(progress)}%</div>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#F25045] transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-sm text-[#BFC3C8] mt-1 leading-relaxed">{category.desc}</p>

                  {stats && stats.answeredQuestions > 0 && (
                    <div className="mt-2 flex gap-4 text-xs">
                      <span className="text-green-400">{accuracy}% accuracy</span>
                      <span className="text-[#BFC3C8]">
                        {stats.answeredQuestions}/{stats.totalQuestions} answered
                      </span>
                    </div>
                  )}

                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => handlePlayQuiz(category.key)}
                      className="px-4 py-2 rounded-full bg-[#F25045] text-black font-semibold hover:scale-105 hover:shadow-[0_0_15px_rgba(242,80,69,0.4)] transform transition-all duration-200"
                    >
                      {stats && stats.answeredQuestions > 0 ? "Continue" : "Play"}
                    </button>
                    <button
                      onClick={() => handleViewDetails(category.key)}
                      className="px-4 py-2 rounded-full bg-[#0F1112] border border-white/10 text-white hover:bg-[#1A1A1C] transition-colors"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
