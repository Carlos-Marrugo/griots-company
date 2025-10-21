"use client"

import { Badge } from "@/components/ui/badge"
import { Clock } from "lucide-react"

const schedule = [
  {
    day: "Lunes - Viernes",
    programs: [
      { time: "06:00 - 09:00", name: "Buenos Días Caribe", host: "María González" },
      { time: "09:00 - 12:00", name: "Voces Comunitarias", host: "Carlos Marrugo" },
      { time: "12:00 - 14:00", name: "Música y Tradición", host: "Ana Martínez" },
      { time: "14:00 - 18:00", name: "Tarde Cultural", host: "Luis Pérez" },
      { time: "18:00 - 21:00", name: "Noche de Historias", host: "Diana Rojas" },
    ],
  },
  {
    day: "Sábado - Domingo",
    programs: [
      { time: "08:00 - 12:00", name: "Fin de Semana Caribeño", host: "Varios" },
      { time: "12:00 - 16:00", name: "Música sin Fronteras", host: "DJ Caribe" },
      { time: "16:00 - 20:00", name: "Especiales Dominicales", host: "Equipo Griots" },
    ],
  },
]

export function RadioSchedule() {
  const now = new Date()
  const currentHour = now.getHours()
  const currentDay = now.getDay() // 0 = Sunday, 1 = Monday, etc.
  const isWeekday = currentDay >= 1 && currentDay <= 5

  const isCurrentProgram = (timeRange: string, day: string) => {
    const isCorrectDay =
      (day === "Lunes - Viernes" && isWeekday) || (day === "Sábado - Domingo" && !isWeekday && currentDay !== 0)

    if (!isCorrectDay) return false

    const [start] = timeRange.split(" - ")
    const [startHour] = start.split(":").map(Number)

    return currentHour >= startHour && currentHour < startHour + 3
  }

  return (
    <div className="space-y-6">
      {schedule.map((daySchedule, idx) => (
        <div key={idx} className="space-y-3">
          <h4 className="font-semibold text-sm text-gold">{daySchedule.day}</h4>
          <div className="space-y-2">
            {daySchedule.programs.map((program, programIdx) => {
              const isCurrent = isCurrentProgram(program.time, daySchedule.day)
              return (
                <div
                  key={programIdx}
                  className={`p-3 rounded-lg border transition-colors ${
                    isCurrent ? "bg-turquoise/10 border-turquoise/30" : "bg-muted/30 border-transparent"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                        <span className="text-xs text-muted-foreground">{program.time}</span>
                        {isCurrent && (
                          <Badge variant="destructive" className="text-xs py-0 px-1 h-4">
                            AHORA
                          </Badge>
                        )}
                      </div>
                      <p className="font-medium text-sm leading-tight">{program.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{program.host}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
