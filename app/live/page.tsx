import { LiveStreamSection } from "@/components/sections/live-stream-section"
import { UpcomingStreamsSection } from "@/components/sections/upcoming-streams-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Transmisiones en Vivo | Talleres y Eventos Online de Griots",
  description:
    "Participa en transmisiones en vivo de Griots Comunicaciones. Talleres de storytelling, producción audiovisual, conferencias y eventos sobre comunicación social desde el Caribe colombiano.",
  keywords: [
    "transmisiones en vivo",
    "streaming griots",
    "talleres online comunicación",
    "eventos virtuales colombia",
    "webinars storytelling",
    "formación online audiovisual",
    "conferencias comunicación social",
    "youtube live griots",
  ],
  openGraph: {
    title: "Transmisiones en Vivo | Griots Comunicaciones",
    description:
      "Conecta con Griots en tiempo real. Talleres, conferencias y eventos sobre comunicación social y producción audiovisual.",
    url: "https://griots.com/live",
    type: "website",
  },
  alternates: {
    canonical: "https://griots.com/live",
  },
}

export default function LivePage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-balance">Transmisiones en Vivo</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Conecta con Griots en tiempo real. Participa en nuestros talleres, conferencias y eventos desde cualquier
            lugar del mundo.
          </p>
        </div>
      </section>

      {/* Live Stream Section */}
      <LiveStreamSection />

      {/* Schedule Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <UpcomingStreamsSection />
        </div>
      </section>

      {/* How to Join Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">Cómo Participar</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <h3 className="text-lg font-semibold">Regístrate</h3>
                <p className="text-muted-foreground text-sm">
                  Inscríbete en los eventos que te interesen para recibir recordatorios
                </p>
              </div>
              <div className="space-y-4">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
                <h3 className="text-lg font-semibold">Conéctate</h3>
                <p className="text-muted-foreground text-sm">
                  Únete a la transmisión en vivo desde esta página o nuestro canal de YouTube
                </p>
              </div>
              <div className="space-y-4">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
                <h3 className="text-lg font-semibold">Participa</h3>
                <p className="text-muted-foreground text-sm">
                  Interactúa a través del chat en vivo y haz preguntas durante las sesiones
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
