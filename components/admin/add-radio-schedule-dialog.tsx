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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function AddRadioScheduleDialog() {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const days = [
    { value: "0", label: "Domingo" },
    { value: "1", label: "Lunes" },
    { value: "2", label: "Martes" },
    { value: "3", label: "Miércoles" },
    { value: "4", label: "Jueves" },
    { value: "5", label: "Viernes" },
    { value: "6", label: "Sábado" },
  ]

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    const formData = new FormData(e.currentTarget)
    const dayOfWeek = formData.get("day_of_week") as string
    const startTime = formData.get("start_time") as string
    const endTime = formData.get("end_time") as string
    const programName = formData.get("program_name") as string
    const host = formData.get("host") as string
    const description = formData.get("description") as string

    try {
      const { error } = await supabase.from("radio_schedule").insert({
        day_of_week: Number.parseInt(dayOfWeek),
        start_time: startTime,
        end_time: endTime,
        program_name: programName,
        host,
        description: description || null,
        active: true,
      })

      if (error) throw error

      setOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Error adding radio schedule:", error)
      alert("Error al agregar programación. Por favor intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-terracota hover:bg-terracota/90">
          <Plus className="h-4 w-4 mr-2" />
          Agregar Programa
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Agregar Programa de Radio</DialogTitle>
          <DialogDescription>Programa un nuevo horario para la radio de Griots</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="day_of_week">Día de la Semana</Label>
              <Select name="day_of_week" required>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un día" />
                </SelectTrigger>
                <SelectContent>
                  {days.map((day) => (
                    <SelectItem key={day.value} value={day.value}>
                      {day.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="start_time">Hora de Inicio</Label>
                <Input id="start_time" name="start_time" type="time" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="end_time">Hora de Fin</Label>
                <Input id="end_time" name="end_time" type="time" required />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="program_name">Nombre del Programa</Label>
              <Input id="program_name" name="program_name" required placeholder="Ej: Voces del Caribe" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="host">Presentador</Label>
              <Input id="host" name="host" required placeholder="Nombre del presentador" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Descripción (opcional)</Label>
              <Textarea id="description" name="description" placeholder="Descripción del programa" rows={3} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={isLoading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading} className="bg-terracota hover:bg-terracota/90">
              {isLoading ? "Guardando..." : "Agregar Programa"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
