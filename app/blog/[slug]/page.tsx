import { notFound } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Clock, ArrowLeft, Share2, BookOpen, Camera, Search, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// This would typically come from a CMS or database
const posts = [
  {
    id: 1,
    title: "Transformando comunidades a través del storytelling",
    slug: "transformando-comunidades-storytelling",
    excerpt:
      "Cómo nuestro proyecto en La Guajira está empoderando a las comunidades locales para contar sus propias historias y generar cambio social.",
    content: `En los últimos meses, hemos estado trabajando en La Guajira con comunidades indígenas Wayuu para desarrollar un proyecto de storytelling comunitario que está transformando la manera en que estas comunidades se comunican con el mundo exterior.

El proyecto, llamado "Voces del Desierto", surgió de la necesidad de las comunidades de contar sus propias historias, más allá de las narrativas tradicionales que los medios de comunicación han construido sobre ellos. Durante seis meses, trabajamos con 15 líderes comunitarios, capacitándolos en técnicas de narrativa audiovisual y comunicación digital.

Los resultados han sido extraordinarios. Las comunidades han producido más de 20 videos cortos que documentan sus tradiciones, desafíos y propuestas de solución. Estos contenidos han sido compartidos en redes sociales y han alcanzado a más de 100,000 personas, generando conversaciones importantes sobre los derechos de los pueblos indígenas.

Uno de los aspectos más poderosos del proyecto ha sido ver cómo los jóvenes Wayuu han adoptado estas herramientas para preservar su cultura mientras se conectan con el mundo digital. Han creado contenidos en su lengua materna, wayuunaiki, con subtítulos en español, creando puentes entre culturas.

El impacto va más allá de lo comunicacional. Las comunidades han reportado que el proyecto ha fortalecido su identidad cultural y ha mejorado su capacidad de diálogo con instituciones gubernamentales y organizaciones internacionales.

Este proyecto nos recuerda por qué hacemos lo que hacemos: la comunicación tiene el poder de transformar realidades cuando se pone al servicio de las comunidades.`,
    image: "/community-storytelling-workshop-in-la-guajira.jpg",
    category: "Casos de Éxito",
    author: "Equipo Griots",
    date: "2025-01-15",
    readTime: "8 min",
    tags: ["Storytelling", "Comunidades Indígenas", "La Guajira", "Transformación Social"],
  },
  {
    id: 2,
    title: "El poder de la comunicación visual en campañas sociales",
    slug: "comunicacion-visual-campanas-sociales",
    excerpt:
      "Analizamos el impacto de nuestras últimas campañas audiovisuales y cómo el diseño puede generar cambio social en el Caribe colombiano.",
    content: `La comunicación visual tiene un poder único para generar emociones, crear conexiones y movilizar a las personas hacia la acción. En nuestros más de 20 años de experiencia, hemos comprobado que una imagen bien diseñada puede comunicar más que mil palabras, especialmente cuando se trata de campañas sociales.

Recientemente, analizamos el impacto de tres de nuestras campañas más exitosas: "Agua es Vida" en La Guajira, "Mujeres Líderes del Caribe" y "Jóvenes por la Paz". Los resultados nos han dado insights valiosos sobre cómo la comunicación visual puede ser una herramienta poderosa para el cambio social.

En "Agua es Vida", utilizamos una paleta de colores que contrastaba el azul del agua con los tonos áridos del desierto guajiro. Esta decisión visual no solo era estéticamente impactante, sino que comunicaba de manera inmediata la escasez del recurso. La campaña alcanzó a más de 2 millones de personas y contribuyó a la construcción de 8 pozos de agua potable.

Para "Mujeres Líderes del Caribe", optamos por retratos en blanco y negro que resaltaran la fuerza y dignidad de las protagonistas. Los colores vibrantes del Caribe aparecían solo en elementos específicos, creando un contraste que dirigía la atención hacia las historias personales. Esta campaña generó más de 500,000 interacciones en redes sociales.

"Jóvenes por la Paz" utilizó una estética más contemporánea, con colores neón y tipografías urbanas que conectaran con las audiencias jóvenes. Los resultados mostraron un 300% más de engagement entre personas de 16 a 25 años comparado con nuestras campañas anteriores.

Estos casos nos enseñan que la comunicación visual efectiva para el cambio social debe:

1. Ser culturalmente relevante y respetuosa
2. Generar contraste emocional que llame a la acción
3. Utilizar elementos visuales que refuercen el mensaje central
4. Adaptarse a las audiencias específicas sin perder autenticidad

La comunicación visual no es solo decoración; es una herramienta estratégica que puede amplificar voces, visibilizar causas y movilizar comunidades hacia la transformación social.`,
    image: "/visual-communication-campaign-design-process.jpg",
    category: "Análisis",
    author: "María González",
    date: "2025-01-10",
    readTime: "6 min",
    tags: ["Comunicación Visual", "Campañas Sociales", "Diseño", "Impacto Social"],
  },
  {
    id: 3,
    title: "Detrás de cámaras: Documental 'Voces del Caribe'",
    slug: "detras-camaras-voces-caribe",
    excerpt:
      "Un vistazo al proceso creativo y los desafíos de producir nuestro último documental sobre la cultura caribeña y sus guardianes.",
    content: `La producción de "Voces del Caribe" ha sido uno de los proyectos más ambiciosos y emotivos que hemos emprendido en Griots. Durante 18 meses, recorrimos cinco departamentos del Caribe colombiano documentando las historias de 20 guardianes de la cultura tradicional.

El proyecto nació de una conversación con Don Emilio, un maestro de tambores de 85 años de Palenque de San Basilio, quien nos dijo: "Los jóvenes ya no quieren aprender, y cuando nosotros nos vayamos, ¿quién va a tocar los tambores?" Esa frase se convirtió en el hilo conductor de todo el documental.

Los desafíos fueron múltiples. Primero, la logística: llegar a comunidades remotas con equipo de filmación profesional no es tarea fácil. Hubo días en que caminamos durante horas bajo el sol caribeño cargando cámaras y equipos de sonido. Pero cada paso valió la pena cuando veíamos la emoción en los ojos de nuestros protagonistas al contar sus historias.

El segundo desafío fue ganarnos la confianza de las comunidades. No queríamos ser "extractivos" en nuestra aproximación. Por eso, antes de filmar, pasamos semanas conviviendo con cada comunidad, participando en sus actividades cotidianas, aprendiendo sus tradiciones. Solo cuando sentimos que éramos bienvenidos, comenzamos a grabar.

Técnicamente, decidimos filmar en 4K para capturar cada detalle de los rostros curtidos por el tiempo y el sol caribeño. Utilizamos lentes fijos para crear una intimidad visual que pusiera al espectador cara a cara con nuestros protagonistas. El sonido fue especialmente importante: grabamos cada conversación con micrófonos de solapa y capturamos el ambiente natural de cada locación.

Uno de los momentos más emotivos fue cuando Doña Carmen, una tejedora de hamacas de 78 años, nos enseñó técnicas que había aprendido de su abuela. Mientras sus manos trabajaban con una destreza increíble, nos contaba historias de su juventud. En ese momento, entendimos que no estábamos solo documentando técnicas artesanales, sino preservando memoria viva.

El proceso de edición tomó seis meses. Teníamos más de 200 horas de material grabado que debíamos condensar en 90 minutos. Cada corte era una decisión difícil, porque cada historia merecía ser contada completa. Finalmente, optamos por una estructura que intercalara las diferentes tradiciones, mostrando cómo todas están conectadas por hilos invisibles de resistencia cultural.

"Voces del Caribe" se estrenará el próximo mes en el Festival Internacional de Cine de Cartagena. Pero más allá de los reconocimientos que pueda recibir, sabemos que ya cumplió su propósito: preservar estas voces para las futuras generaciones y recordarnos la riqueza cultural que tenemos en nuestro territorio.

Como dice Don Emilio al final del documental: "Ahora que está grabado, los tambores van a sonar para siempre."`,
    image: "/behind-the-scenes-documentary-production-caribbean.jpg",
    category: "Detrás de Cámaras",
    author: "Carlos Mendoza",
    date: "2025-01-05",
    readTime: "10 min",
    tags: ["Documental", "Cultura Caribeña", "Producción", "Tradiciones"],
  },
]

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "Casos de Éxito":
      return BookOpen
    case "Detrás de Cámaras":
      return Camera
    case "Análisis":
      return Search
    case "Comunidad":
      return Users
    default:
      return BookOpen
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  const CategoryIcon = getCategoryIcon(post.category)
  const relatedPosts = posts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 2)

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Button variant="ghost" asChild className="mb-6 text-muted-foreground hover:text-primary">
              <Link href="/blog">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver a Historias
              </Link>
            </Button>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">
                  <CategoryIcon className="h-3 w-3 mr-1" />
                  {post.category}
                </Badge>
              </div>

              <h1 className="text-3xl md:text-5xl font-serif font-bold text-balance">{post.title}</h1>

              <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  {post.author}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {new Date(post.date).toLocaleDateString("es-ES", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </div>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                  <Share2 className="h-4 w-4 mr-2" />
                  Compartir
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-lg">
              <Image
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                width={800}
                height={500}
                className="w-full h-64 md:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <div className="prose prose-lg max-w-none">
                  <div className="text-xl text-muted-foreground mb-8 font-medium text-pretty">{post.excerpt}</div>
                  <div className="space-y-6 text-foreground leading-relaxed">
                    {post.content.split("\n\n").map((paragraph, index) => (
                      <p key={index} className="text-pretty">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-12 pt-8 border-t">
                  <h3 className="text-lg font-semibold mb-4">Etiquetas</h3>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <Badge key={index} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-8">
                  {/* Author Info */}
                  <Card className="border-0 bg-muted/30">
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-2">Sobre el autor</h3>
                      <p className="text-sm text-muted-foreground">
                        {post.author === "Equipo Griots"
                          ? "Nuestro equipo multidisciplinario de comunicadores, productores y formadores comprometidos con la transformación social."
                          : `${post.author} es parte del equipo de Griots Comunicaciones & Producciones, especializado en comunicación social y producción de contenidos.`}
                      </p>
                    </CardContent>
                  </Card>

                  {/* Share */}
                  <Card className="border-0 bg-muted/30">
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-4">Compartir</h3>
                      <div className="space-y-2">
                        <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                          <Share2 className="h-4 w-4 mr-2" />
                          Facebook
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                          <Share2 className="h-4 w-4 mr-2" />
                          Twitter
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                          <Share2 className="h-4 w-4 mr-2" />
                          LinkedIn
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-serif font-bold mb-8">Historias relacionadas</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedPosts.map((relatedPost) => {
                  const RelatedCategoryIcon = getCategoryIcon(relatedPost.category)
                  return (
                    <Card key={relatedPost.id} className="group hover:shadow-lg transition-all duration-300 border-0">
                      <div className="relative overflow-hidden">
                        <Image
                          src={relatedPost.image || "/placeholder.svg"}
                          alt={relatedPost.title}
                          width={400}
                          height={200}
                          className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2 left-2">
                          <Badge variant="secondary" className="bg-white/90 text-foreground text-xs">
                            <RelatedCategoryIcon className="h-3 w-3 mr-1" />
                            {relatedPost.category}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2 text-balance group-hover:text-primary transition-colors">
                          <Link href={`/blog/${relatedPost.slug}`}>{relatedPost.title}</Link>
                        </h3>
                        <p className="text-sm text-muted-foreground text-pretty line-clamp-2">{relatedPost.excerpt}</p>
                        <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {new Date(relatedPost.date).toLocaleDateString("es-ES", {
                            day: "numeric",
                            month: "short",
                          })}
                          <span>•</span>
                          <Clock className="h-3 w-3" />
                          {relatedPost.readTime}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
