import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Video, GraduationCap, Megaphone, ArrowRight, CheckCircle, Play } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Servicios de Comunicación y Producción Audiovisual | Griots",
  description:
    "Estrategias de comunicación, producción audiovisual, formación y campañas sociales. Servicios profesionales con impacto desde el Caribe colombiano. Documentales, videos institucionales y más.",
  keywords: [
    "servicios comunicación",
    "producción audiovisual",
    "estrategias comunicación",
    "formación comunicación",
    "campañas sociales",
    "documentales colombia",
    "videos institucionales",
    "comunicación comunitaria",
    "storytelling social",
    "diseño gráfico",
    "marketing digital",
  ],
  openGraph: {
    title: "Servicios de Comunicación y Producción | Griots Comunicaciones",
    description:
      "Estrategias de comunicación, producción audiovisual, formación y campañas sociales con impacto desde el Caribe colombiano.",
    url: "https://griots.com/services",
    type: "website",
  },
  alternates: {
    canonical: "https://griots.com/services",
  },
}

const services = [
  {
    id: "comunicacion",
    icon: MessageSquare,
    title: "Estrategias y Comunicación",
    subtitle: "Narrativas que conectan y transforman",
    description:
      "Desarrollamos estrategias de comunicación institucional, social y comunitaria que generan impacto real.",
    image: "/placeholder.svg?key=comunicacion",
    features: [
      "Estrategias de comunicación institucional",
      "Narrativa de marca y lenguaje visual",
      "Campañas de comunicación social",
      "Comunicación comunitaria y territorial",
      "Consultoría en comunicación estratégica",
    ],
    examples: [
      "Campaña 'Voces del Territorio' para Funsarep",
      "Estrategia comunicacional para IPCC",
      "Narrativa institucional Fundación Santo Domingo",
    ],
  },
  {
    id: "produccion",
    icon: Video,
    title: "Producción de Contenidos",
    subtitle: "Historias audiovisuales con propósito",
    description:
      "Creamos contenido audiovisual, gráfico y digital que conecta con las audiencias y genera transformación social.",
    image: "/placeholder.svg?key=produccion",
    features: [
      "Documentales y cortometrajes",
      "Videos institucionales y promocionales",
      "Cobertura de eventos y testimoniales",
      "Diseño gráfico y editorial",
      "Contenido para redes sociales",
      "Desarrollo web y aplicaciones",
    ],
    examples: [
      "Documental 'Guardianes del Manglar'",
      "Serie web 'Historias de Resistencia'",
      "Campaña visual 'Mujeres Líderes del Caribe'",
    ],
  },
  {
    id: "formacion",
    icon: GraduationCap,
    title: "Formación en Comunicación",
    subtitle: "Empoderando voces comunitarias",
    description:
      "Ofrecemos talleres y diplomados que fortalecen capacidades en comunicación, producción y liderazgo social.",
    image: "/placeholder.svg?key=formacion",
    features: [
      "Talleres de periodismo comunitario",
      "Diplomados en producción audiovisual",
      "Formación en diseño gráfico",
      "Talleres de podcast y radio",
      "Capacitación en marketing digital",
      "Liderazgo comunicacional",
    ],
    examples: [
      "Escuela de Comunicadores Comunitarios",
      "Diplomado en Storytelling Social",
      "Taller 'Mujeres Narradoras del Caribe'",
    ],
  },
  {
    id: "campanas",
    icon: Megaphone,
    title: "Campañas y Proyectos Sociales",
    subtitle: "Comunicación para el cambio",
    description:
      "Diseñamos campañas de comunicación para el cambio social, movilización ciudadana y visibilización de causas.",
    image: "/placeholder.svg?key=campanas",
    features: [
      "Campañas de movilización ciudadana",
      "Comunicación para el cambio social",
      "Visibilización de causas y derechos",
      "Campañas de sensibilización",
      "Comunicación en crisis y emergencias",
      "Advocacy y incidencia política",
    ],
    examples: [
      "Campaña 'Agua es Vida' en La Guajira",
      "Movilización 'Jóvenes por la Paz'",
      "Campaña contra la violencia de género",
    ],
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance">Nuestros Servicios</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Transformamos ideas en narrativas poderosas que conectan instituciones, comunidades y territorios a través
            de la comunicación estratégica y la producción de contenidos con propósito social.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div key={service.id} id={service.id} className="scroll-mt-20">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                  }`}
                >
                  {/* Content */}
                  <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <service.icon className="h-6 w-6 text-primary" />
                        </div>
                        <Badge variant="secondary" className="text-sm">
                          {service.subtitle}
                        </Badge>
                      </div>

                      <div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-balance">{service.title}</h2>
                        <p className="text-lg text-muted-foreground text-pretty">{service.description}</p>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">¿Qué incluye?</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                              <span className="text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Proyectos destacados</h3>
                        <ul className="space-y-2">
                          {service.examples.map((example, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                              <div className="h-1.5 w-1.5 bg-primary rounded-full flex-shrink-0" />
                              {example}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex gap-4">
                        <Button asChild>
                          <Link href="/contact">
                            Solicitar cotización
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Link>
                        </Button>
                        <Button variant="outline" asChild className="bg-transparent">
                          <Link href="/portfolio">
                            Ver ejemplos
                            <Play className="h-4 w-4 ml-2" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Image */}
                  <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                    <div className="relative">
                      <Image
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        width={600}
                        height={400}
                        className="w-full h-80 object-cover rounded-lg shadow-lg"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Nuestro Proceso</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Un enfoque colaborativo que garantiza resultados con impacto social
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center border-0">
              <CardHeader>
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <CardTitle className="text-lg">Escucha y Diagnóstico</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Conocemos tu organización, audiencias y objetivos para diseñar estrategias personalizadas.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0">
              <CardHeader>
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
                <CardTitle className="text-lg">Creación Colaborativa</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Desarrollamos contenidos y estrategias de manera participativa, integrando saberes locales.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0">
              <CardHeader>
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
                <CardTitle className="text-lg">Impacto y Seguimiento</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Medimos resultados y acompañamos la implementación para garantizar el impacto esperado.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">¿Listo para transformar tu comunicación?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Conversemos sobre tu proyecto y diseñemos juntos una estrategia de comunicación con impacto social.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact">
                Solicitar consulta gratuita
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Link href="/portfolio">
                Ver nuestro trabajo
                <Play className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
