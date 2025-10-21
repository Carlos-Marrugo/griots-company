import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, Video, GraduationCap, Megaphone, ArrowRight } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: MessageSquare,
    title: "Estrategias de Comunicación",
    description: "Desarrollamos narrativas de marca y estrategias de comunicación institucional, social y comunitaria.",
    href: "/services#comunicacion",
  },
  {
    icon: Video,
    title: "Producción de Contenidos",
    description: "Creamos contenido audiovisual, gráfico y digital que conecta con las audiencias y genera impacto.",
    href: "/services#produccion",
  },
  {
    icon: GraduationCap,
    title: "Formación en Comunicación",
    description:
      "Ofrecemos talleres y diplomados en periodismo comunitario, producción audiovisual y marketing digital.",
    href: "/services#formacion",
  },
  {
    icon: Megaphone,
    title: "Campañas y Proyectos Sociales",
    description: "Diseñamos campañas de comunicación para el cambio social y la movilización ciudadana.",
    href: "/services#campanas",
  },
]

export function ServicesOverview() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-balance">Qué hacemos</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Transformamos ideas en narrativas poderosas que conectan, inspiran y generan cambio social
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card">
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-balance">{service.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 text-pretty">{service.description}</p>
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:text-primary-foreground hover:bg-primary"
                >
                  <Link href={service.href}>
                    Ver más
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link href="/services">
              Ver todos los servicios
              <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
