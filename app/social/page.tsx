import { SocialFeed } from "@/components/social-media/social-feed"
import { SocialLinks } from "@/components/social-media/social-links"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Youtube, Users, TrendingUp, Heart } from "lucide-react"

export default function SocialPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Síguenos en Redes Sociales</h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Únete a nuestra comunidad y mantente al día con nuestras últimas producciones, historias inspiradoras y
              contenido exclusivo del Caribe colombiano.
            </p>
            <SocialLinks size="lg" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="text-3xl font-bold mb-1">15K+</div>
              <div className="text-sm text-muted-foreground">Seguidores</div>
            </Card>
            <Card className="p-6 text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="text-3xl font-bold mb-1">2.5M+</div>
              <div className="text-sm text-muted-foreground">Visualizaciones</div>
            </Card>
            <Card className="p-6 text-center">
              <Heart className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="text-3xl font-bold mb-1">50K+</div>
              <div className="text-sm text-muted-foreground">Me Gusta</div>
            </Card>
            <Card className="p-6 text-center">
              <Youtube className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="text-3xl font-bold mb-1">120+</div>
              <div className="text-sm text-muted-foreground">Videos</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Feed */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Últimas Publicaciones</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explora nuestro contenido más reciente en todas nuestras plataformas sociales
            </p>
          </div>
          <SocialFeed />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <Card className="p-8 md:p-12 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">¿Quieres colaborar con nosotros?</h2>
            <p className="text-muted-foreground mb-6">
              Estamos siempre buscando nuevas historias que contar y comunidades que empoderar. Contáctanos para
              discutir tu proyecto.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="/contact">Contáctanos</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/portfolio">Ver Portafolio</a>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
