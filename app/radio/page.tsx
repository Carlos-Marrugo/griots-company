import { createClient } from "@/lib/supabase/server"
import { RadioPlayer } from "@/components/radio/radio-player"
import { RadioScheduleSection } from "@/components/radio/radio-schedule-section"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Radio, Calendar, Headphones } from "lucide-react"

export const metadata = {
  title: "Radio Griots - Emisora en Vivo | Griots Comunicaciones",
  description:
    "Escucha Radio Griots en vivo. Programación cultural, entrevistas, música caribeña y contenido comunitario las 24 horas.",
  keywords:
    "radio en vivo, radio caribe, radio comunitaria, emisora online, radio griots, streaming audio, radio colombia",
  openGraph: {
    title: "Radio Griots - Emisora en Vivo",
    description: "Escucha nuestra programación cultural y comunitaria en vivo",
    type: "website",
  },
}

export default async function RadioPage() {
  const supabase = await createClient()

  const { data: radioConfig } = await supabase.from("radio_config").select("*").single()

  return (
    <div className="min-h-screen bg-gradient-to-br from-turquoise/5 via-background to-terracota/5">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-turquoise/10 mb-6">
            <Radio className="h-10 w-10 text-turquoise" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-terracota mb-4">Radio Griots</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            La voz del Caribe. Historias, cultura y música que conectan comunidades.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Radio Player - Main Column */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-turquoise/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Headphones className="h-5 w-5 text-turquoise" />
                  Escucha en Vivo
                </CardTitle>
                <CardDescription>
                  {radioConfig?.is_live ? "Transmitiendo ahora en vivo" : "Actualmente fuera del aire - Vuelve pronto"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioPlayer config={radioConfig} />
              </CardContent>
            </Card>

            {/* About Radio Section */}
            <Card>
              <CardHeader>
                <CardTitle>Sobre Radio Griots</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Radio Griots es más que una emisora, es un espacio de encuentro donde las voces del Caribe cobran
                  vida. Inspirados en la tradición de los griots africanos, compartimos historias, música y cultura que
                  fortalecen nuestra identidad comunitaria.
                </p>
                <div className="grid sm:grid-cols-3 gap-4 pt-4">
                  <div className="text-center p-4 rounded-lg bg-turquoise/5">
                    <p className="text-3xl font-bold text-turquoise">24/7</p>
                    <p className="text-sm text-muted-foreground">Transmisión continua</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-terracota/5">
                    <p className="text-3xl font-bold text-terracota">100%</p>
                    <p className="text-sm text-muted-foreground">Contenido local</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-gold/5">
                    <p className="text-3xl font-bold text-gold">+50</p>
                    <p className="text-sm text-muted-foreground">Programas semanales</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Schedule */}
          <div className="space-y-6">
            <Card className="border-gold/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-gold" />
                  Programación
                </CardTitle>
                <CardDescription>Horarios de nuestros programas</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioScheduleSection />
              </CardContent>
            </Card>

            {/* Contact Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Participa con Nosotros</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p className="text-muted-foreground">
                  ¿Tienes una historia que contar? ¿Quieres participar en nuestros programas?
                </p>
                <div className="space-y-2">
                  <p>
                    <strong>WhatsApp:</strong> +57 300 123 4567
                  </p>
                  <p>
                    <strong>Email:</strong> radio@griots.com
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
