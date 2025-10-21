"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Bell } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { AdminOnly } from "@/components/auth/admin-only"
import { AddStreamDialog } from "@/components/admin/add-stream-dialog"

export function UpcomingStreamsSection() {
  const [streams, setStreams] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    const fetchStreams = async () => {
      const { data } = await supabase
        .from("upcoming_streams")
        .select("*")
        .in("status", ["scheduled", "live"])
        .order("scheduled_date", { ascending: true })
        .limit(6)

      if (data) setStreams(data)
    }
    fetchStreams()
  }, [supabase])

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Programación</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Mantente al día con nuestros eventos y talleres programados
        </p>
        <div className="mt-6">
          <AdminOnly>
            <AddStreamDialog />
          </AdminOnly>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {streams.map((stream) => (
          <Card key={stream.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{stream.title}</CardTitle>
                {stream.status === "live" && <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {new Date(stream.scheduled_date).toLocaleDateString("es-ES", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {new Date(stream.scheduled_date).toLocaleTimeString("es-ES", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
                {stream.description && <p className="text-sm text-pretty">{stream.description}</p>}
                <Button size="sm" variant={stream.status === "live" ? "default" : "outline"} className="w-full">
                  <Bell className="h-4 w-4 mr-2" />
                  {stream.status === "live" ? "Ver Ahora" : "Recordarme"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
