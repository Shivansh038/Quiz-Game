interface TimerBarProps {
  timeLeft: number
  maxTime: number
}

export default function TimerBar({ timeLeft, maxTime }: TimerBarProps) {
  const percentage = (timeLeft / maxTime) * 100
  const isUrgent = percentage <= 25

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-[#BFC3C8] text-sm">Time Remaining</span>
        <span className={`text-sm font-bold ${isUrgent ? "text-red-400" : "text-white"}`}>{timeLeft}s</span>
      </div>
      <div className="w-full h-2 bg-[#0F1112] rounded-full border border-white/10 overflow-hidden">
        <div
          className={`h-full transition-all duration-1000 ease-linear rounded-full ${
            isUrgent ? "bg-red-500" : "bg-[#F25045]"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
