interface HealthBarProps {
  label: string
  hp: number
  maxHP: number
  color: string
  side: "left" | "right"
}

export default function HealthBar({ label, hp, maxHP, color, side }: HealthBarProps) {
  const percentage = Math.max(0, (hp / maxHP) * 100)
  const isLow = percentage <= 25

  return (
    <div className={`flex flex-col ${side === "right" ? "items-end" : "items-start"} min-w-[200px]`}>
      <div className={`flex items-center gap-2 mb-2 ${side === "right" ? "flex-row-reverse" : ""}`}>
        <span className="text-white font-bold text-sm">{label}</span>
        <span className={`text-xs ${isLow ? "text-red-400" : "text-[#BFC3C8]"}`}>
          {hp}/{maxHP}
        </span>
      </div>
      <div className="w-full h-3 bg-[#0F1112] rounded-full border border-white/10 overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ease-out ${isLow ? "bg-red-500" : ""} rounded-full`}
          style={{
            width: `${percentage}%`,
            backgroundColor: isLow ? undefined : color,
            transform: side === "right" ? "scaleX(-1)" : undefined,
          }}
        />
      </div>
    </div>
  )
}
