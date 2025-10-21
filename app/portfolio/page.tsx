"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, ExternalLink, Calendar, Users, Award } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { AdminOnly } from "@/components/auth/admin-only"
import { AddProjectDialog } from "@/components/admin/add-project-dialog"
import { createClient } from "@/lib/supabase/client"

const categories = ["Todos", "Audiovisual", "Editorial", "Digital", "Campañas", "Formación"]

const projects = [
  {
    id: 1,
    title: "Documental 'Guardianes del Manglar'",
    category: "Audiovisual",
    client: "Fundación Santo Domingo",
    year: "2024",
    description:
      "Documental sobre la conservación de manglares en el Caribe colombiano y las comunidades que los protegen.",
    image: "/placeholder.svg?key=manglar",
    tags: ["Documental", "Medio Ambiente", "Comunidades"],
    awards: ["Mejor Documental Social - Festival Caribe"],
    videoUrl: "https://youtube.com/watch?v=example1",
    results: "500K+ visualizaciones, 15 comunidades beneficiadas",
  },
  {
    id: 2,
    title: "Campaña 'Agua es Vida'",
    category: "Campañas",
    client: "IPCC",
    year: "2024",
    description: "Campaña de sensibilización sobre el acceso al agua potable en comunidades rurales de La Guajira.",
    image: "/placeholder.svg?key=agua",
    tags: ["Campaña Social", "Derechos Humanos", "La Guajira"],
    awards: [],
    videoUrl: "https://youtube.com/watch?v=example2",
    results: "2M+ personas alcanzadas, 8 pozos construidos",
  },
  {
    id: 3,
    title: "Revista Digital 'Voces del Territorio'",
    category: "Editorial",
    client: "Funsarep",
    year: "2023",
    description: "Publicación digital que visibiliza historias de liderazgo comunitario en el Caribe colombiano.",
    image: "/placeholder.svg?key=revista",
    tags: ["Editorial", "Liderazgo", "Comunidades"],
    awards: [],
    videoUrl: null,
    results: "50K+ lectores mensuales, 12 ediciones publicadas",
  },
  {
    id: 4,
    title: "Plataforma Web 'Conecta Caribe'",
    category: "Digital",
    client: "GIZ",
    year: "2023",
    description: "Plataforma digital para conectar organizaciones sociales del Caribe colombiano.",
    image: "/placeholder.svg?key=plataforma",
    tags: ["Desarrollo Web", "Redes", "Tecnología Social"],
    awards: [],
    videoUrl: null,
    results: "200+ organizaciones conectadas, 1000+ usuarios activos",
  },
  {
    id: 5,
    title: "Escuela de Comunicadores Comunitarios",
    category: "Formación",
    client: "Ministerio de Cultura",
    year: "2023",
    description: "Programa de formación en comunicación comunitaria para líderes sociales del Caribe.",
    image: "/placeholder.svg?key=escuela",
    tags: ["Formación", "Comunicación", "Liderazgo"],
    awards: ["Reconocimiento Ministerio de Cultura"],
    videoUrl: "https://youtube.com/watch?v=example3",
    results: "150 comunicadores formados, 30 comunidades impactadas",
  },
  {
    id: 6,
    title: "Serie Web 'Historias de Resistencia'",
    category: "Audiovisual",
    client: "USAID",
    year: "2022",
    description: "Serie de 8 capítulos sobre mujeres líderes que transforman sus comunidades en el Caribe.",
    image: "/placeholder.svg?key=resistencia",
    tags: ["Serie Web", "Mujeres", "Liderazgo"],
    awards: ["Premio Nacional de Comunicación Social"],
    videoUrl: "https://youtube.com/watch?v=example4",
    results: "1M+ visualizaciones, 20 lideresas visibilizadas",
  },
]

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [selectedProject, setSelectedProject] = useState<any | null>(null)
  const [dbProjects, setDbProjects] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    const fetchProjects = async () => {
      const { data } = await supabase
        .from("portfolio_projects")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false })

      if (data) setDbProjects(data)
    }
    fetchProjects()
  }, [supabase])

  const allProjects = [
    ...projects,
    ...dbProjects.map((project) => ({
      id: project.id,
      title: project.title,
      category: project.category,
      client: project.client || "Cliente",
      year: project.year?.toString() || "2024",
      description: project.description,
      image: project.image_url,
      tags: [],
      awards: [],
      videoUrl: project.video_url,
      results: "Proyecto reciente",
    })),
  ]

  const filteredProjects =
    selectedCategory === "Todos" ? allProjects : allProjects.filter((project) => project.category === selectedCategory)

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance">Nuestro Portafolio</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Más de 20 años creando contenidos y estrategias de comunicación que transforman realidades y conectan
            comunidades en el Caribe colombiano.
          </p>
          <div className="mt-6">
            <AdminOnly>
              <AddProjectDialog />
            </AdminOnly>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-background sticky top-16 z-40 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory !== category ? "bg-transparent" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card
                key={project.id}
                className="group hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden border-0"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90 text-foreground">
                      {project.category}
                    </Badge>
                  </div>
                  {project.videoUrl && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="h-16 w-16 bg-white/90 rounded-full flex items-center justify-center">
                        <Play className="h-8 w-8 text-primary ml-1" />
                      </div>
                    </div>
                  )}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 text-white text-sm">
                      <Calendar className="h-4 w-4" />
                      {project.year}
                      <span className="mx-2">•</span>
                      <Users className="h-4 w-4" />
                      {project.client}
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-balance group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm text-pretty line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 3).map((tag, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    {project.awards.length > 0 && (
                      <div className="flex items-center gap-1 text-sm text-primary">
                        <Award className="h-4 w-4" />
                        <span className="text-xs">{project.awards[0]}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <Image
                src={selectedProject.image || "/placeholder.svg"}
                alt={selectedProject.title}
                width={800}
                height={400}
                className="w-full h-64 md:h-80 object-cover"
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-4 bg-black/50 text-white hover:bg-black/70"
                onClick={() => setSelectedProject(null)}
              >
                ✕
              </Button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary">{selectedProject.category}</Badge>
                  <span className="text-sm text-muted-foreground">{selectedProject.year}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-serif font-bold mb-2">{selectedProject.title}</h2>
                <p className="text-muted-foreground">Cliente: {selectedProject.client}</p>
              </div>

              <p className="text-pretty">{selectedProject.description}</p>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Resultados</h3>
                  <p className="text-sm text-muted-foreground">{selectedProject.results}</p>
                </div>

                {selectedProject.awards.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">Reconocimientos</h3>
                    <ul className="space-y-1">
                      {selectedProject.awards.map((award, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                          <Award className="h-4 w-4 text-primary" />
                          {award}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h3 className="font-semibold mb-2">Etiquetas</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, idx) => (
                      <Badge key={idx} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                {selectedProject.videoUrl && (
                  <Button asChild>
                    <a href={selectedProject.videoUrl} target="_blank" rel="noopener noreferrer">
                      <Play className="h-4 w-4 mr-2" />
                      Ver Video
                    </a>
                  </Button>
                )}
                <Button variant="outline" asChild className="bg-transparent">
                  <Link href="/contact">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Proyecto Similar
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Nuestro Impacto</h2>
            <p className="text-xl text-muted-foreground">Más de dos décadas transformando realidades</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground text-sm">Proyectos realizados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">100+</div>
              <div className="text-muted-foreground text-sm">Comunidades impactadas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground text-sm">Organizaciones aliadas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">15</div>
              <div className="text-muted-foreground text-sm">Premios recibidos</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">¿Tienes un proyecto en mente?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Conversemos sobre cómo podemos ayudarte a contar tu historia y generar el impacto que buscas.
          </p>
          <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            <Link href="/contact">Iniciar proyecto</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
