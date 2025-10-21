import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, Lightbulb, Target, Globe, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { StructuredData } from "@/components/seo/structured-data"
import { getOrganizationSchema } from "@/lib/seo/structured-data"
import { TeamSection } from "@/components/sections/team-section"

export const metadata: Metadata = {
  title: "Quiénes Somos | Historia y Equipo de Griots Comunicaciones",
  description:
    "Conoce la historia de Griots Comunicaciones desde 2002. Equipo profesional de comunicación social, producción audiovisual y storytelling con propósito desde el Caribe colombiano.",
  keywords: [
    "griots comunicaciones historia",
    "equipo comunicación caribe",
    "empresa producción audiovisual colombia",
    "comunicación social barranquilla",
    "storytelling caribe colombiano",
    "equipo creativo colombia",
    "valores comunicación social",
  ],
  openGraph: {
    title: "Quiénes Somos | Griots Comunicaciones",
    description:
      "Desde 2002 contando historias con sentido desde el Caribe colombiano. Conoce nuestro equipo y valores.",
    url: "https://griots.com/about",
    type: "website",
  },
  alternates: {
    canonical: "https://griots.com/about",
  },
}

const values = [
  {
    icon: Heart,
    title: "Comunicación con alma",
    description: "Creemos en la comunicación que toca corazones y transforma realidades desde la autenticidad.",
  },
  {
    icon: Users,
    title: "Relación institucional cercana",
    description: "Construimos vínculos duraderos basados en la confianza, el respeto y la colaboración mutua.",
  },
  {
    icon: Lightbulb,
    title: "Búsqueda creativa de soluciones",
    description: "Innovamos constantemente para encontrar respuestas originales a desafíos complejos.",
  },
  {
    icon: Target,
    title: "Actitud profesional y comprometida",
    description: "Combinamos excelencia técnica con pasión por el impacto social en cada proyecto.",
  },
  {
    icon: Globe,
    title: "Enfoque territorial y social",
    description: "Valoramos los saberes locales y trabajamos desde y para las comunidades del Caribe.",
  },
]

const timeline = [
  {
    year: "2002",
    title: "Los inicios",
    description:
      "Nacemos como un grupo juvenil que quería contar las historias que no se contaban en el Caribe colombiano.",
  },
  {
    year: "2005",
    title: "Primeros proyectos",
    description: "Desarrollamos nuestras primeras producciones audiovisuales con enfoque comunitario.",
  },
  {
    year: "2010",
    title: "Consolidación",
    description: "Nos establecimos como empresa creativa especializada en comunicación social.",
  },
  {
    year: "2015",
    title: "Expansión regional",
    description: "Ampliamos nuestro alcance trabajando con organizaciones de todo el Caribe colombiano.",
  },
  {
    year: "2020",
    title: "Transformación digital",
    description: "Adaptamos nuestros servicios al mundo digital sin perder la esencia comunitaria.",
  },
  {
    year: "2025",
    title: "Presente",
    description: "Seguimos construyendo mensajes con sentido, narrativas con memoria y contenidos con impacto.",
  },
]

export default function AboutPage() {
  return (
    <>
      <StructuredData data={getOrganizationSchema()} />
      <div className="min-h-screen pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="container mx-auto px-4 text-center">
            <Badge variant="secondary" className="mb-4">
              Desde 2002
            </Badge>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance">Quiénes Somos</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Somos Griots, guardianes de la memoria oral que transformamos historias en herramientas de cambio social
              desde el Caribe colombiano.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                <div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-balance">Nuestra Historia</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p className="text-pretty">
                      Nacimos en 2002 como un grupo juvenil que quería contar las historias que no se contaban.
                      Inspirados en la figura africana del griot —el guardián de la memoria oral— asumimos la misión de
                      comunicar para transformar.
                    </p>
                    <p className="text-pretty">
                      Hoy, más de 20 años después, seguimos construyendo mensajes con sentido, narrativas con memoria y
                      contenidos con impacto, conectando instituciones, comunidades y territorios a través de la
                      comunicación estratégica.
                    </p>
                    <p className="text-pretty">
                      Desde el Caribe colombiano, trabajamos con organizaciones sociales, instituciones públicas y
                      comunidades para visibilizar sus historias, fortalecer sus capacidades comunicativas y generar
                      transformaciones sociales duraderas.
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <Image
                    src="/caribbean-landscape-with-film-production-crew.jpg"
                    alt="Equipo Griots en producción"
                    width={600}
                    height={400}
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-8">
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-center mb-12">Nuestra Evolución</h3>
                <div className="relative">
                  <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 transform md:-translate-x-0.5" />
                  <div className="space-y-8">
                    {timeline.map((item, index) => (
                      <div
                        key={index}
                        className={`relative flex items-center ${
                          index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                        }`}
                      >
                        <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full transform md:-translate-x-1.5 z-10" />
                        <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                          <Card className="border-0 shadow-sm">
                            <CardContent className="p-6">
                              <div className="flex items-center gap-3 mb-3">
                                <Badge variant="outline" className="text-primary border-primary">
                                  {item.year}
                                </Badge>
                                <h4 className="font-semibold">{item.title}</h4>
                              </div>
                              <p className="text-sm text-muted-foreground text-pretty">{item.description}</p>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Nuestros Valores</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Los principios que guían nuestro trabajo y definen nuestra identidad como organización
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {values.map((value, index) => (
                <Card key={index} className="text-center border-0 bg-background">
                  <CardHeader>
                    <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm text-pretty">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <TeamSection />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">¿Quieres conocer más sobre nosotros?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Conversemos sobre cómo podemos trabajar juntos para contar tu historia y generar el impacto que buscas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                <Link href="/contact">
                  Conversemos
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
              >
                <Link href="/portfolio">Ver nuestro trabajo</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
