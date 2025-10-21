"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function AddStreamDialog() {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    const formData = new FormData(e.currentTarget)
    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const scheduledDate = formData.get("scheduled_date") as string
    const youtubeVideoId = formData.get("youtube_video_id") as string

    try {
      const { error } = await supabase.from("upcoming_streams").insert({
        title,
        description: description || null,
        scheduled_date: scheduledDate,
        youtube_video_id: youtubeVideoId || null,
        status: "scheduled",
      })

      if (error) throw error

      setOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Error adding stream:", error)
      alert("Error al agregar transmisión. Por favor intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-terracota hover:bg-terracota/90">
          <Plus className="h-4 w-4 mr-2" />
          Agregar Transmisión
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Agregar Próxima Transmisión</DialogTitle>
          <DialogDescription>Programa una nueva transmisión en vivo</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Título de la Transmisión</Label>
              <Input id="title" name="title" required placeholder="Ej: Conversatorio sobre Comunicación Social" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea id="description" name="description" placeholder="Descripción de la transmisión" rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="scheduled_date">Fecha y Hora</Label>
              <Input id="scheduled_date" name="scheduled_date" type="datetime-local" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="youtube_video_id">ID del Video de YouTube (opcional)</Label>
              <Input id="youtube_video_id" name="youtube_video_id" placeholder="Ej: dQw4w9WgXcQ" />
              <p className="text-xs text-muted-foreground">
                Solo el ID del video, no la URL completa. Ejemplo: si la URL es youtube.com/watch?v=dQw4w9WgXcQ, el ID
                es dQw4w9WgXcQ
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={isLoading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading} className="bg-terracota hover:bg-terracota/90">
              {isLoading ? "Guardando..." : "Programar Transmisión"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
