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
import { Plus, Upload } from "lucide-react"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function AddTeamMemberDialog() {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string
    const role = formData.get("role") as string
    const bio = formData.get("bio") as string
    const email = formData.get("email") as string

    try {
      let imageUrl = ""

      if (imageFile) {
        const fileExt = imageFile.name.split(".").pop()
        const fileName = `${name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}.${fileExt}`
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("team-images")
          .upload(fileName, imageFile)

        if (uploadError) throw uploadError

        const {
          data: { publicUrl },
        } = supabase.storage.from("team-images").getPublicUrl(uploadData.path)
        imageUrl = publicUrl
      }

      const { error } = await supabase.from("team_members").insert({
        name,
        role,
        bio,
        email: email || null,
        image_url: imageUrl,
        active: true,
      })

      if (error) throw error

      setOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Error adding team member:", error)
      alert("Error al agregar miembro del equipo. Por favor intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-terracota hover:bg-terracota/90">
          <Plus className="h-4 w-4 mr-2" />
          Agregar Miembro
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Agregar Miembro del Equipo</DialogTitle>
          <DialogDescription>Agrega un nuevo miembro al equipo de Griots</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nombre Completo</Label>
              <Input id="name" name="name" required placeholder="Nombre del miembro" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="role">Cargo/Rol</Label>
              <Input id="role" name="role" required placeholder="Ej: Director de Producción" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="bio">Biografía</Label>
              <Textarea id="bio" name="bio" placeholder="Breve biografía del miembro" rows={4} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email (opcional)</Label>
              <Input id="email" name="email" type="email" placeholder="email@griots.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="image">Foto del Miembro</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="cursor-pointer"
                  required
                />
                <Upload className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-xs text-muted-foreground">Recomendado: 300x300px (cuadrada), formato JPG o PNG</p>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={isLoading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading} className="bg-terracota hover:bg-terracota/90">
              {isLoading ? "Guardando..." : "Agregar Miembro"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
