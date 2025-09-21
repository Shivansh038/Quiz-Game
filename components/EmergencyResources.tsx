"use client"

const emergencyContacts = [
  {
    title: "Emergency Services",
    icon: "📞",
    contact: "911",
    description: "Fire, Police, Medical",
    color: "text-red-400",
  },
  {
    title: "Disaster Hotline",
    icon: "⚠️",
    contact: "1-800-RED-CROSS",
    description: "Disaster Relief",
    color: "text-green-400",
  },
  {
    title: "Weather Service",
    icon: "🌊",
    contact: "weather.gov",
    description: "Weather Alerts",
    color: "text-blue-400",
  },
  {
    title: "FEMA",
    icon: "🛡️",
    contact: "ready.gov",
    description: "Preparedness Guide",
    color: "text-gray-400",
  },
]

export default function EmergencyResources() {
  return (
    <section className="mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">Emergency Resources</h2>
        <p className="text-[#BFC3C8] max-w-2xl mx-auto">Important contacts and resources for disaster situations</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {emergencyContacts.map((contact, index) => (
          <div
            key={index}
            className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl shadow-md hover:shadow-xl hover:bg-white/10 transition-all duration-300 text-center"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl bg-white/5 border border-white/10">
                {contact.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">{contact.title}</h3>
                <div className={`text-xl font-bold ${contact.color} mb-1`}>{contact.contact}</div>
                <p className="text-sm text-[#BFC3C8]">{contact.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
