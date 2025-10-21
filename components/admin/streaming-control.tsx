"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Play, Square, Trash2, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface StreamingSession {
  id: string
  title: string
  description: string | null
  youtube_video_id: string | null
  is_live: boolean
  started_at: string | null
  ended_at: string | null
}

export function StreamingControl() {
  const [sessions, setSessions] = useState<StreamingSession[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [youtubeVideoId, setYoutubeVideoId] = useState("")
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    loadSessions()
  }, [])

  const loadSessions = async () => {
    try {
      const { data, error } = await supabase
        .from("streaming_sessions")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(10)

      if (error) throw error
      setSessions(data || [])
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudieron cargar las sesiones",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const startStream = async () => {
    if (!title || !youtubeVideoId) {
      toast({
        title: "Campos requeridos",
        description: "Por favor completa el título y el ID del video de YouTube",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      const { error } = await supabase.from("streaming_sessions").insert({
        title,
        description,
        youtube_video_id: youtubeVideoId,
        is_live: true,
        started_at: new Date().toISOString(),
        created_by: user?.id,
      })

      if (error) throw error

      toast({
        title: "Transmisión iniciada",
        description: "La transmisión en vivo ha comenzado exitosamente",
      })

      setTitle("")
      setDescription("")
      setYoutubeVideoId("")
      loadSessions()
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo iniciar la transmisión",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const stopStream = async (sessionId: string) => {
    try {
      const { error } = await supabase
        .from("streaming_sessions")
        .update({
          is_live: false,
          ended_at: new Date().toISOString(),
        })
        .eq("id", sessionId)

      if (error) throw error

      toast({
        title: "Transmisión finalizada",
        description: "La transmisión en vivo ha sido detenida",
      })

      loadSessions()
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo detener la transmisión",
        variant: "destructive",
      })
    }
  }

  const deleteSession = async (sessionId: string) => {
    try {
      const { error } = await supabase.from("streaming_sessions").delete().eq("id", sessionId)

      if (error) throw error

      toast({
        title: "Sesión eliminada",
        description: "La sesión ha sido eliminada exitosamente",
      })

      loadSessions()
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo eliminar la sesión",
        variant: "destructive",
      })
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-terracota" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-lg border border-terracota/20 bg-terracota/5 p-6">
        <h3 className="text-lg font-semibold text-terracota">Nueva Transmisión</h3>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Título de la Transmisión</Label>
            <Input
              id="title"
              placeholder="Ej: Conversatorio sobre Comunicación Comunitaria"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Descripción (opcional)</Label>
            <Textarea
              id="description"
              placeholder="Describe de qué trata esta transmisión..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="youtube-id">ID del Video de YouTube</Label>
            <Input
              id="youtube-id"
              placeholder="Ej: dQw4w9WgXcQ"
              value={youtubeVideoId}
              onChange={(e) => setYoutubeVideoId(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              El ID se encuentra en la URL: youtube.com/watch?v=
              <span className="font-mono text-terracota">ID_AQUI</span>
            </p>
          </div>
          <Button onClick={startStream} disabled={isSubmitting} className="bg-terracota hover:bg-terracota/90">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Iniciando...
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                Iniciar Transmisión
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Sesiones Recientes</h3>
        {sessions.length === 0 ? (
          <p className="text-sm text-muted-foreground">No hay sesiones registradas</p>
        ) : (
          <div className="space-y-3">
            {sessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{session.title}</h4>
                    {session.is_live && (
                      <Badge variant="destructive" className="animate-pulse">
                        EN VIVO
                      </Badge>
                    )}
                  </div>
                  {session.description && <p className="text-sm text-muted-foreground mt-1">{session.description}</p>}
                  <p className="text-xs text-muted-foreground mt-2">
                    YouTube ID: <span className="font-mono">{session.youtube_video_id}</span>
                  </p>
                </div>
                <div className="flex gap-2">
                  {session.is_live ? (
                    <Button variant="outline" size="sm" onClick={() => stopStream(session.id)}>
                      <Square className="h-4 w-4 mr-1" />
                      Detener
                    </Button>
                  ) : (
                    <Button variant="ghost" size="sm" onClick={() => deleteSession(session.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
