"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LandingHero() {
  const router = useRouter()
  const [isStarting, setIsStarting] = useState(false)

  const handleStartPlaying = async () => {
    setIsStarting(true)

    try {
      console.log("[v0] Start Playing button clicked")
      // Navigate to the first available quiz category
      await router.push("/battle/flood")
      console.log("[v0] Navigation to battle page initiated")
    } catch (error) {
      console.error("[v0] Navigation error:", error)
      setIsStarting(false)
    }
  }

  return (
    <section className="pt-28 pb-16 text-center">
      <div className="inline-block px-3 py-1 rounded-full text-xs bg-[#201212] text-[#F25045] mb-6 border border-[#F25045]/20">
        ⚠️ Safety at every step
      </div>
      <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-balance">
        <span className="block text-white">Learn Disaster Safety</span>
        <span className="block">
          Through <span className="text-[#F25045]">Interactive Gaming</span>
        </span>
      </h1>
      <p className="mt-6 text-[#BFC3C8] max-w-2xl mx-auto text-pretty leading-relaxed">
        Navigate through challenging quiz battles while learning essential safety tips for fires, earthquakes, floods,
        cyclones, and landslides. Every answer teaches you how to stay safe.
      </p>

      <div className="mt-10 flex items-center justify-center gap-6 flex-wrap">
        <button
          onClick={handleStartPlaying}
          disabled={isStarting}
          className="bg-[#F25045] text-black font-semibold px-6 py-3 rounded-2xl shadow-lg hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(242,80,69,0.3)] transform transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {isStarting ? (
            <>
              <div className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin mr-2" />
              Starting...
            </>
          ) : (
            "▶ Start Playing Now"
          )}
        </button>
        <button
          onClick={() => (window.location.href = "/leaderboard")}
          className="px-6 py-3 rounded-2xl bg-[#0F1112] backdrop-blur-sm border border-white/10 text-white hover:bg-[#1A1A1C] transition-colors"
        >
          🏆 View Leaderboard
        </button>
      </div>
    </section>
  )
}
