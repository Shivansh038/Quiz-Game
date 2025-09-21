"use client"

import { useState } from "react"

const disasterInfo = {
  flood: {
    title: "Flood Safety",
    icon: "🌊",
    color: "text-blue-400",
    causes: "Heavy rainfall, dam failure, storm surge, rapid snowmelt",
    prevention: "Know evacuation routes, keep emergency supplies, monitor weather alerts",
    during: "Move to higher ground, avoid walking/driving through flood water",
    after: "Avoid flood water, check for structural damage, clean and disinfect",
  },
  fire: {
    title: "Fire Safety",
    icon: "🔥",
    color: "text-red-400",
    causes: "Electrical faults, cooking accidents, heating equipment, smoking materials",
    prevention: "Install smoke detectors, maintain electrical systems, safe cooking practices",
    during: "Stay low, check doors for heat, use stairs not elevators, call emergency services",
    after: "Wait for all-clear, check for structural damage, avoid damaged areas",
  },
  earthquake: {
    title: "Earthquake Safety",
    icon: "🌋",
    color: "text-orange-400",
    causes: "Tectonic plate movement, fault line activity, volcanic activity",
    prevention: "Secure heavy objects, create emergency kit, know safe spots in each room",
    during: "Drop, Cover, Hold On. Stay away from windows and heavy objects",
    after: "Check for injuries, inspect for damage, be prepared for aftershocks",
  },
  cyclone: {
    title: "Cyclone Safety",
    icon: "🌪️",
    color: "text-yellow-400",
    causes: "Warm ocean waters, low pressure systems, atmospheric conditions",
    prevention: "Monitor weather forecasts, secure outdoor items, prepare evacuation plan",
    during: "Stay indoors, away from windows, in strongest part of building",
    after: "Wait for all-clear, watch for flooding, avoid downed power lines",
  },
}

export default function DisasterInfo() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  return (
    <section className="mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">Disaster Preparedness Guide</h2>
        <p className="text-[#BFC3C8] max-w-2xl mx-auto">
          Essential knowledge for staying safe during natural disasters
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(disasterInfo).map(([key, info]) => (
          <div
            key={key}
            className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl shadow-md hover:shadow-xl hover:bg-white/10 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">{info.icon}</span>
              <h3 className={`text-xl font-bold ${info.color}`}>{info.title}</h3>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-white font-semibold mb-2">Causes</h4>
                <p className="text-[#BFC3C8] text-sm">{info.causes}</p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-2">Prevention</h4>
                <p className="text-[#BFC3C8] text-sm">{info.prevention}</p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-2">During {info.title.split(" ")[0]}</h4>
                <p className="text-[#BFC3C8] text-sm">{info.during}</p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-2">After {info.title.split(" ")[0]}</h4>
                <p className="text-[#BFC3C8] text-sm">{info.after}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
