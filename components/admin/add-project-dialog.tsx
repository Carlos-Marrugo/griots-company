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
import { Plus, Upload } from "lucide-react"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function AddProjectDialog() {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    const formData = new FormData(e.currentTarget)
    const title = formData.get("title") as string
    const slug = title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
    const description = formData.get("description") as string
    const category = formData.get("category") as string
    const client = formData.get("client") as string
    const year = formData.get("year") as string
    const videoUrl = formData.get("video_url") as string

    try {
      let imageUrl = ""

      if (imageFile) {
        const fileExt = imageFile.name.split(".").pop()
        const fileName = `${slug}-${Date.now()}.${fileExt}`
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("portfolio-images")
          .upload(fileName, imageFile)

        if (uploadError) throw uploadError

        const {
          data: { publicUrl },
        } = supabase.storage.from("portfolio-images").getPublicUrl(uploadData.path)
        imageUrl = publicUrl
      }

      const { error } = await supabase.from("portfolio_projects").insert({
        title,
        slug,
        description,
        category,
        client,
        year: year ? Number.parseInt(year) : null,
        video_url: videoUrl || null,
        image_url: imageUrl,
        published: true,
      })

      if (error) throw error

      setOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Error creating project:", error)
      alert("Error al crear el proyecto. Por favor intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-terracota hover:bg-terracota/90">
          <Plus className="h-4 w-4 mr-2" />
          Agregar Proyecto
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Agregar Nuevo Proyecto</DialogTitle>
          <DialogDescription>Agrega un nuevo proyecto al portafolio de Griots</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Título del Proyecto</Label>
              <Input id="title" name="title" required placeholder="Nombre del proyecto" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="category">Categoría</Label>
              <Select name="category" required>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Documentales">Documentales</SelectItem>
                  <SelectItem value="Campañas">Campañas</SelectItem>
                  <SelectItem value="Formación">Formación</SelectItem>
                  <SelectItem value="Eventos">Eventos</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="client">Cliente</Label>
                <Input id="client" name="client" placeholder="Nombre del cliente" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="year">Año</Label>
                <Input id="year" name="year" type="number" placeholder="2024" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea id="description" name="description" required placeholder="Descripción del proyecto" rows={4} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="video_url">URL del Video (opcional)</Label>
              <Input id="video_url" name="video_url" placeholder="https://youtube.com/watch?v=..." />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="image">Imagen de Portada</Label>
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
              <p className="text-xs text-muted-foreground">Recomendado: 800x600px, formato JPG o PNG</p>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={isLoading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading} className="bg-terracota hover:bg-terracota/90">
              {isLoading ? "Guardando..." : "Publicar Proyecto"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
