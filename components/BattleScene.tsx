"use client"

import { useEffect, useState } from "react"

interface BattleSceneProps {
  category: string
  isAttacking: boolean
  isHeroAttacking: boolean
  playerHP: number
  monsterHP: number
}

const categoryData = {
  flood: {
    name: "Flood Monster",
    icon: "🌊",
    color: "from-blue-500/30 to-cyan-500/30",
    attackColor: "bg-blue-500",
    attackEffect: "💧",
    bgEffect: "bg-gradient-to-r from-blue-900/20 to-cyan-900/20",
  },
  earthquake: {
    name: "Earthquake Monster",
    icon: "🌋",
    color: "from-orange-500/30 to-red-500/30",
    attackColor: "bg-orange-500",
    attackEffect: "🪨",
    bgEffect: "bg-gradient-to-r from-orange-900/20 to-red-900/20",
  },
  lightning: {
    name: "Lightning Monster",
    icon: "⚡",
    color: "from-yellow-500/30 to-orange-500/30",
    attackColor: "bg-yellow-500",
    attackEffect: "⚡",
    bgEffect: "bg-gradient-to-r from-yellow-900/20 to-orange-900/20",
  },
  fire: {
    name: "Fire Monster",
    icon: "🔥",
    color: "from-red-500/30 to-pink-500/30",
    attackColor: "bg-red-500",
    attackEffect: "🔥",
    bgEffect: "bg-gradient-to-r from-red-900/20 to-pink-900/20",
  },
}

export default function BattleScene({ category, isAttacking, isHeroAttacking, playerHP, monsterHP }: BattleSceneProps) {
  const [screenShake, setScreenShake] = useState(false)
  const [heroGlow, setHeroGlow] = useState(false)
  const [monsterGlow, setMonsterGlow] = useState(false)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; type: string }>>([])
  const [damageNumbers, setDamageNumbers] = useState<
    Array<{ id: number; damage: number; x: number; y: number; isHero: boolean }>
  >([])
  const [comboCount, setComboCount] = useState(0)

  const monster = categoryData[category as keyof typeof categoryData] || categoryData.flood

  useEffect(() => {
    if (isAttacking) {
      setScreenShake(true)

      // Create particles
      const newParticles = Array.from({ length: 8 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        type: isHeroAttacking ? "hero" : monster.attackEffect,
      }))
      setParticles(newParticles)

      // Create damage numbers
      const damage = isHeroAttacking ? 25 : 20
      const newDamageNumber = {
        id: Date.now(),
        damage,
        x: isHeroAttacking ? 70 : 30,
        y: 40,
        isHero: !isHeroAttacking,
      }
      setDamageNumbers((prev) => [...prev, newDamageNumber])

      if (isHeroAttacking) {
        setHeroGlow(true)
        setComboCount((prev) => prev + 1)
        setTimeout(() => setMonsterGlow(true), 300)
      } else {
        setMonsterGlow(true)
        setComboCount(0)
        setTimeout(() => setHeroGlow(true), 300)
      }

      // Clear effects
      const timer = setTimeout(() => {
        setScreenShake(false)
        setHeroGlow(false)
        setMonsterGlow(false)
        setParticles([])
      }, 1200)

      // Clear damage numbers
      const damageTimer = setTimeout(() => {
        setDamageNumbers((prev) => prev.filter((d) => d.id !== newDamageNumber.id))
      }, 2000)

      return () => {
        clearTimeout(timer)
        clearTimeout(damageTimer)
      }
    }
  }, [isAttacking, isHeroAttacking, monster.attackEffect])

  return (
    <div className={`relative w-full max-w-4xl h-96 transition-all duration-300 ${screenShake ? "animate-pulse" : ""}`}>
      {/* Enhanced Battle Arena Background */}
      <div
        className={`absolute inset-0 bg-gradient-radial from-transparent via-[#0F1112]/50 to-[#0B0B0D] rounded-3xl border border-white/10 transition-all duration-500 ${isAttacking ? monster.bgEffect : ""}`}
      />

      {/* Combo Counter */}
      {comboCount > 1 && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-[#F25045] text-black px-4 py-2 rounded-full font-bold text-sm animate-bounce">
            {comboCount}x COMBO!
          </div>
        </div>
      )}

      {/* Hero (Left Side) */}
      <div className="absolute left-8 top-1/2 transform -translate-y-1/2">
        <div
          className={`relative transition-all duration-500 ${
            heroGlow ? "scale-110" : "scale-100"
          } ${playerHP <= 25 ? "opacity-60 grayscale" : "opacity-100"} ${playerHP <= 50 ? "animate-pulse" : ""}`}
        >
          <div
            className={`w-24 h-24 rounded-full bg-gradient-to-br from-[#F25045]/30 to-[#F25045]/10 border-2 border-[#F25045] flex items-center justify-center text-4xl transition-all duration-300 ${
              heroGlow ? "shadow-[0_0_40px_rgba(242,80,69,0.8)] border-[#F25045] animate-pulse" : ""
            }`}
          >
            🛡️
          </div>
          <div className="text-center mt-2">
            <div className="text-white font-bold text-sm">Hero</div>
            {playerHP <= 25 && <div className="text-red-400 text-xs animate-pulse">Critical!</div>}
          </div>
          {/* Enhanced Hero Attack Effect */}
          {isAttacking && isHeroAttacking && (
            <>
              <div className="absolute -right-12 top-1/2 transform -translate-y-1/2 z-10">
                <div className="w-8 h-8 bg-[#F25045] rounded-full animate-ping opacity-75" />
                <div className="absolute inset-0 w-8 h-8 bg-[#F25045] rounded-full animate-pulse" />
                <div className="absolute inset-2 w-4 h-4 bg-white rounded-full animate-bounce" />
              </div>
              {/* Energy beam effect */}
              <div className="absolute -right-32 top-1/2 transform -translate-y-1/2 w-20 h-1 bg-gradient-to-r from-[#F25045] to-transparent animate-pulse" />
            </>
          )}
        </div>
      </div>

      {/* Monster (Right Side) */}
      <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
        <div
          className={`relative transition-all duration-500 ${
            monsterGlow ? "scale-110" : "scale-100"
          } ${monsterHP <= 25 ? "opacity-60 grayscale" : "opacity-100"} ${monsterHP <= 50 ? "animate-pulse" : ""}`}
        >
          <div
            className={`w-24 h-24 rounded-full bg-gradient-to-br ${monster.color} border-2 border-white/20 flex items-center justify-center text-4xl transition-all duration-300 ${
              monsterGlow ? "shadow-[0_0_40px_rgba(255,107,107,0.8)] border-red-400 animate-pulse" : ""
            }`}
          >
            {monster.icon}
          </div>
          <div className="text-center mt-2">
            <div className="text-white font-bold text-sm">{monster.name}</div>
            {monsterHP <= 25 && <div className="text-red-400 text-xs animate-pulse">Weakened!</div>}
          </div>
          {/* Enhanced Monster Attack Effect */}
          {isAttacking && !isHeroAttacking && (
            <>
              <div className="absolute -left-12 top-1/2 transform -translate-y-1/2 z-10">
                <div className={`w-8 h-8 ${monster.attackColor} rounded-full animate-ping opacity-75`} />
                <div className={`absolute inset-0 w-8 h-8 ${monster.attackColor} rounded-full animate-pulse`} />
                <div className="absolute inset-2 w-4 h-4 bg-white rounded-full animate-bounce" />
              </div>
              {/* Monster energy beam */}
              <div
                className={`absolute -left-32 top-1/2 transform -translate-y-1/2 w-20 h-1 bg-gradient-to-l ${monster.attackColor} to-transparent animate-pulse`}
              />
            </>
          )}
        </div>
      </div>

      {/* Particle Effects */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute text-2xl animate-ping pointer-events-none z-10"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDuration: "0.8s",
            animationDelay: `${Math.random() * 0.3}s`,
          }}
        >
          {particle.type === "hero" ? "✨" : particle.type}
        </div>
      ))}

      {/* Damage Numbers */}
      {damageNumbers.map((dmg) => (
        <div
          key={dmg.id}
          className={`absolute font-bold text-2xl pointer-events-none z-20 animate-bounce ${
            dmg.isHero ? "text-red-400" : "text-green-400"
          }`}
          style={{
            left: `${dmg.x}%`,
            top: `${dmg.y}%`,
            animation: "damageFloat 2s ease-out forwards",
          }}
        >
          -{dmg.damage}
        </div>
      ))}

      {/* Enhanced Battle Effects */}
      {isAttacking && (
        <div className="absolute inset-0 flex items-center justify-center z-15">
          <div className="text-8xl animate-bounce opacity-80">{isHeroAttacking ? "💥" : monster.attackEffect}</div>
          {/* Screen flash effect */}
          <div
            className={`absolute inset-0 ${isHeroAttacking ? "bg-[#F25045]" : monster.attackColor} opacity-10 animate-pulse rounded-3xl`}
          />
        </div>
      )}

      {/* Environmental Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating particles based on category */}
        {category === "fire" && <div className="absolute bottom-4 left-1/4 text-orange-500 animate-pulse">🔥</div>}
        {category === "flood" && <div className="absolute top-4 right-1/4 text-blue-500 animate-bounce">💧</div>}
        {category === "lightning" && <div className="absolute top-8 left-1/3 text-yellow-500 animate-ping">⚡</div>}
        {category === "earthquake" && (
          <div className="absolute bottom-8 right-1/3 text-orange-600 animate-pulse">🪨</div>
        )}
      </div>
    </div>
  )
}
