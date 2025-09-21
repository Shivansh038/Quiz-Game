"use client"

import { useRouter } from "next/navigation"

export default function TopSurvivors() {
  const router = useRouter()

  return (
    <section className="mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">Top Survivors</h2>
        <p className="text-[#BFC3C8] max-w-2xl mx-auto">
          See how you rank against other disaster preparedness champions
        </p>
      </div>

      <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl shadow-md text-center">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="text-[#F25045] text-xl">🏆</span>
            <div className="text-left">
              <h3 className="text-white font-bold">Leaderboard</h3>
              <p className="text-[#BFC3C8] text-sm">Top 10 highest scores</p>
            </div>
          </div>
          <button
            onClick={() => router.push("/leaderboard")}
            className="px-4 py-2 rounded-full bg-[#0F1112] border border-white/10 text-white hover:bg-[#1A1A1C] transition-colors"
          >
            View All
          </button>
        </div>
      </div>
    </section>
  )
}
