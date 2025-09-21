import NavBar from "@/components/NavBar"
import LandingHero from "@/components/LandingHero"
import QuizGrid from "@/components/QuizGrid"
import DisasterInfo from "@/components/DisasterInfo"
import EmergencyResources from "@/components/EmergencyResources"
import TopSurvivors from "@/components/TopSurvivors"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B0B0D] to-[#070708]">
      <NavBar />
      <main className="max-w-6xl mx-auto px-6 pt-20">
        <LandingHero />
        <QuizGrid />
        <div id="disaster-info">
          <DisasterInfo />
        </div>
        <EmergencyResources />
        <TopSurvivors />
      </main>
      <footer className="mt-20 py-8 text-center text-sm text-[#BFC3C8]">
        © 2025 Disaster Quiz Battle — Educational Safety Game
      </footer>
    </div>
  )
}
