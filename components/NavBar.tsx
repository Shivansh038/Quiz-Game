"use client"

export default function NavBar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#0F1112] backdrop-blur-sm border border-white/5 shadow-md">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L3 7v6c0 5 3.8 9.9 9 11 5.2-1.1 9-6 9-11V7l-9-5z"
                stroke="#F25045"
                strokeWidth="1.2"
                fill="none"
              />
            </svg>
          </div>
          <span className="text-white font-bold text-lg">Disaster Quiz Battle</span>
        </div>
        <nav className="flex items-center gap-3">
          <button
            onClick={() => (window.location.href = "/leaderboard")}
            className="px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-sm text-[#BFC3C8] hover:bg-white/10 transition-colors"
          >
            🏆 Leaderboard
          </button>
          <button className="px-4 py-2 rounded-full bg-[#0F1112] border border-white/10 text-sm text-white hover:bg-[#1A1A1C] transition-colors">
            🎓 Educational Game
          </button>
        </nav>
      </div>
    </header>
  )
}
