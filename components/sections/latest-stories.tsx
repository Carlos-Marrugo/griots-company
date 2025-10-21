"use client"

import { AdminOnly } from "@/components/auth/admin-only"
import { AddBlogPostDialog } from "@/components/admin/add-blog-post-dialog"
import { Plus } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, User } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const stories = [
  {
    title: "Transformando comunidades a través del storytelling",
    excerpt:
      "Cómo nuestro proyecto en La Guajira está empoderando a las comunidades locales para contar sus propias historias.",
    image: "/community-storytelling-workshop-in-la-guajira.jpg",
    author: "Equipo Griots",
    date: "15 Enero 2025",
    href: "/blog/transformando-comunidades-storytelling",
  },
  {
    title: "El poder de la comunicación visual en campañas sociales",
    excerpt:
      "Analizamos el impacto de nuestras últimas campañas audiovisuales y cómo el diseño puede generar cambio social.",
    image: "/visual-communication-campaign-design-process.jpg",
    author: "María González",
    date: "10 Enero 2025",
    href: "/blog/comunicacion-visual-campanas-sociales",
  },
  {
    title: "Detrás de cámaras: Documental 'Voces del Caribe'",
    excerpt:
      "Un vistazo al proceso creativo y los desafíos de producir nuestro último documental sobre la cultura caribeña.",
    image: "/behind-the-scenes-documentary-production-caribbean.jpg",
    author: "Carlos Mendoza",
    date: "5 Enero 2025",
    href: "/blog/detras-camaras-voces-caribe",
  },
]

export function LatestStories() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-balance">Últimas Historias</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Descubre los procesos, reflexiones y casos de éxito detrás de nuestros proyectos
          </p>
          <AdminOnly>
            <div className="mt-6">
              <AddBlogPostDialog>
                <Button className="bg-amber-500 hover:bg-amber-600 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Nueva Historia
                </Button>
              </AddBlogPostDialog>
            </div>
          </AdminOnly>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 overflow-hidden border-0">
              <div className="relative overflow-hidden">
                <Image
                  src={story.image || "/placeholder.svg"}
                  alt={story.title}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {story.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {story.date}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-balance group-hover:text-primary transition-colors">
                  {story.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 text-pretty">{story.excerpt}</p>
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:text-primary-foreground hover:bg-primary p-0"
                >
                  <Link href={story.href}>
                    Leer más
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline">
            <Link href="/blog">
              Ver todas las historias
              <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
