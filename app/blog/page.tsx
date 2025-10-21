"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, User, Clock, Search, ArrowRight, BookOpen, Camera, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { AdminOnly } from "@/components/auth/admin-only"
import { AddBlogPostDialog } from "@/components/admin/add-blog-post-dialog"
import { createClient } from "@/lib/supabase/client"

const categories = ["Todos", "Casos de Éxito", "Detrás de Cámaras", "Análisis", "Comunidad"]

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
  {
    id: 4,
    title: "Comunicación comunitaria en la era digital",
    slug: "comunicacion-comunitaria-era-digital",
    excerpt:
      "Reflexiones sobre cómo las comunidades del Caribe están adaptando sus formas de comunicación a las plataformas digitales.",
    content: `La llegada de internet y las redes sociales a las comunidades rurales del Caribe colombiano ha transformado radicalmente las formas tradicionales de comunicación. En los últimos cinco años, hemos sido testigos de una revolución silenciosa pero poderosa en la manera en que estas comunidades se conectan entre sí y con el mundo exterior.

Tradicionalmente, la comunicación comunitaria en el Caribe se basaba en encuentros presenciales: las tertulias en las plazas, los mercados como centros de intercambio de información, las emisoras comunitarias como voces del territorio. Estas formas siguen siendo importantes, pero ahora conviven con WhatsApp, Facebook, TikTok e Instagram.

Lo fascinante es cómo las comunidades han adaptado estas herramientas digitales a sus propias necesidades y formas de comunicación. Por ejemplo, en Mompox, los artesanos han creado grupos de WhatsApp para coordinar la producción de filigrana y compartir técnicas ancestrales. En La Guajira, las mujeres Wayuu utilizan Facebook para vender sus mochilas directamente a compradores de todo el país, eliminando intermediarios.

Pero quizás lo más interesante es cómo los jóvenes están utilizando TikTok e Instagram para preservar y difundir su cultura. Hemos visto videos virales de jóvenes enseñando pasos de cumbia, explicando recetas tradicionales o contando leyendas ancestrales. Estos contenidos no solo entretienen, sino que educan y preservan memoria cultural.

Sin embargo, esta transición digital también presenta desafíos. La brecha generacional se ha acentuado: mientras los jóvenes navegan naturalmente en el mundo digital, muchos adultos mayores se sienten excluidos. Además, la conectividad sigue siendo un problema en muchas zonas rurales, creando nuevas formas de desigualdad.

En Griots, hemos desarrollado programas de alfabetización digital específicamente diseñados para líderes comunitarios mayores de 50 años. Los resultados han sido sorprendentes: Don Rafael, un líder de 68 años de Ciénaga, ahora maneja un canal de YouTube donde comparte historias de su pueblo. Doña Esperanza, de 72 años, utiliza Facebook para coordinar las actividades de su grupo de mujeres emprendedoras.

La clave está en entender que la comunicación digital no debe reemplazar las formas tradicionales, sino complementarlas. Las mejores experiencias que hemos documentado son aquellas donde las comunidades utilizan las herramientas digitales para fortalecer sus vínculos presenciales y amplificar sus voces territoriales.

El futuro de la comunicación comunitaria en el Caribe será híbrido: digital y presencial, global y local, innovador y tradicional. Nuestro papel como comunicadores es acompañar este proceso, asegurándonos de que la tecnología sirva para empoderar a las comunidades, no para homogeneizarlas.`,
    image: "/placeholder.svg?key=digital-community",
    category: "Análisis",
    author: "Ana Rodríguez",
    date: "2024-12-28",
    readTime: "7 min",
    tags: ["Comunicación Digital", "Comunidades", "Tecnología", "Cultura"],
  },
  {
    id: 5,
    title: "Lecciones aprendidas: 5 años de formación comunitaria",
    slug: "lecciones-formacion-comunitaria",
    excerpt:
      "Reflexiones y aprendizajes de nuestro programa de formación en comunicación para líderes comunitarios del Caribe.",
    content: `Hace cinco años iniciamos nuestro programa "Escuela de Comunicadores Comunitarios" con la convicción de que empoderar a los líderes locales en herramientas de comunicación podría generar transformaciones profundas en sus territorios. Hoy, después de formar a más de 300 líderes en 50 comunidades, queremos compartir las lecciones más importantes que hemos aprendido en este camino.

**Lección 1: La metodología debe ser tan diversa como las comunidades**

Al principio, utilizábamos la misma metodología para todas las comunidades. Pronto nos dimos cuenta de que lo que funcionaba en Cartagena no necesariamente funcionaba en La Guajira. Cada territorio tiene sus propios ritmos, formas de aprendizaje y prioridades comunicacionales. Aprendimos a adaptar nuestros talleres a cada contexto, incorporando elementos culturales locales y respetando los tiempos comunitarios.

**Lección 2: El conocimiento fluye en ambas direcciones**

Llegamos pensando que íbamos a "enseñar" comunicación, pero descubrimos que las comunidades tenían mucho que enseñarnos. Los líderes comunitarios conocen mejor que nadie a sus audiencias, entienden los códigos culturales locales y tienen una intuición comunicacional desarrollada a través de años de trabajo social. Nuestro papel se transformó de "maestros" a "facilitadores" de un intercambio de saberes.

**Lección 3: La tecnología es una herramienta, no un fin**

Inicialmente, muchos participantes llegaban obsesionados con aprender a usar las últimas aplicaciones o equipos más sofisticados. Con el tiempo, entendimos que lo más importante era desarrollar capacidades narrativas y estratégicas. Un líder que sabe contar una historia poderosa puede hacerlo con un celular básico y generar más impacto que alguien con equipo profesional pero sin mensaje claro.

**Lección 4: La sostenibilidad requiere redes**

Los líderes que más han prosperado después de nuestros talleres son aquellos que han logrado crear redes con otros comunicadores comunitarios. Por eso, ahora dedicamos tiempo específico en nuestros programas para facilitar estas conexiones. Hemos visto colaboraciones hermosas: un comunicador de Sucre que apoya a otro de Córdoba, intercambios de experiencias entre diferentes territorios.

**Lección 5: El impacto se mide en transformaciones, no en métricas**

Al principio, medíamos el éxito de nuestros programas en número de seguidores, visualizaciones o likes. Pero las historias más poderosas que hemos documentado no siempre tienen las mejores métricas digitales. Una campaña que logra que una comunidad acceda a agua potable, o un video que reconcilia a dos familias en conflicto, puede tener pocas visualizaciones pero un impacto profundo.

**Lección 6: La formación nunca termina**

La comunicación evoluciona constantemente, y las necesidades de las comunidades también. Por eso, hemos desarrollado un programa de acompañamiento post-formación que incluye asesorías virtuales, encuentros anuales y una plataforma digital donde los egresados pueden seguir aprendiendo y compartiendo experiencias.

**Mirando hacia el futuro**

Estos cinco años nos han enseñado que la formación en comunicación comunitaria no es solo sobre técnicas o herramientas; es sobre empoderar voces, fortalecer identidades y construir puentes entre territorios. Cada líder que se forma se convierte en un multiplicador de estas capacidades en su comunidad.

Como dice María, una de nuestras primeras egresadas: "Ustedes nos enseñaron a usar las herramientas, pero nosotros les enseñamos para qué usarlas."`,
    image: "/placeholder.svg?key=community-training",
    category: "Comunidad",
    author: "Equipo Griots",
    date: "2024-12-20",
    readTime: "9 min",
    tags: ["Formación", "Liderazgo", "Comunidades", "Aprendizajes"],
  },
]

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [searchTerm, setSearchTerm] = useState("")
  const [dbPosts, setDbPosts] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchPosts = async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false })

      if (data) setDbPosts(data)
      setIsLoading(false)
    }
    fetchPosts()
  }, [supabase])

  const allPosts = [
    ...posts,
    ...dbPosts.map((post) => ({
      id: post.id,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      image: post.image_url,
      category: post.category,
      author: "Equipo Griots",
      date: post.created_at,
      readTime: "5 min",
      tags: [],
    })),
  ]

  const filteredPosts = allPosts.filter((post) => {
    const matchesCategory = selectedCategory === "Todos" || post.category === selectedCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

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

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance">Historias</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Descubre los procesos, reflexiones y casos de éxito detrás de nuestros proyectos de comunicación social en
            el Caribe colombiano.
          </p>
          <div className="mt-6">
            <AdminOnly>
              <AddBlogPostDialog />
            </AdminOnly>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-background sticky top-16 z-40 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar historias..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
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
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-xl font-semibold mb-2">No se encontraron historias</h3>
              <p className="text-muted-foreground">Intenta con otros términos de búsqueda o categorías.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => {
                const CategoryIcon = getCategoryIcon(post.category)
                return (
                  <Card
                    key={post.id}
                    className="group hover:shadow-lg transition-all duration-300 overflow-hidden border-0"
                  >
                    <div className="relative overflow-hidden">
                      <Image
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary" className="bg-white/90 text-foreground">
                          <CategoryIcon className="h-3 w-3 mr-1" />
                          {post.category}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center gap-4 text-white text-sm">
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {post.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(post.date).toLocaleDateString("es-ES", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {post.readTime}
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-balance group-hover:text-primary transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground text-sm text-pretty line-clamp-3">{post.excerpt}</p>
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 3).map((tag, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <Button
                          asChild
                          variant="ghost"
                          size="sm"
                          className="text-primary hover:text-primary-foreground hover:bg-primary p-0 mt-4"
                        >
                          <Link href={`/blog/${post.slug}`}>
                            Leer más
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Mantente al día</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Recibe nuestras últimas historias y reflexiones sobre comunicación social directamente en tu correo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input placeholder="Tu correo electrónico" className="flex-1" />
              <Button>Suscribirse</Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Enviamos máximo un correo por semana. Puedes cancelar tu suscripción en cualquier momento.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
