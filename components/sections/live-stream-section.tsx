"use client"

import { useState, useEffect } from "react"
import { AdminOnly } from "@/components/auth/admin-only"
import { AddStreamDialog } from "@/components/admin/add-stream-dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Users, MessageCircle, Share2, Volume2, VolumeX, Maximize, Eye, Plus, RadioIcon } from "lucide-react"

interface StreamData {
  isLive: boolean
  title: string
  description: string
  viewerCount: number
  startTime?: string
  thumbnailUrl: string
  youtubeId?: string
}

export function LiveStreamSection() {
  const [streamData, setStreamData] = useState<StreamData>({
    isLive: false,
    title: "Próxima transmisión: Taller de Storytelling Comunitario",
    description: "Únete a nosotros para aprender técnicas de narrativa que transforman comunidades",
    viewerCount: 0,
    thumbnailUrl: "/placeholder.svg?key=stream-thumb",
  })

  const [isMuted, setIsMuted] = useState(true)
  const [showChat, setShowChat] = useState(false)

  // Simulate checking for live stream status
  useEffect(() => {
    const checkStreamStatus = () => {
      // In a real implementation, this would check YouTube API
      // For demo purposes, we'll simulate a live stream occasionally
      const isCurrentlyLive = Math.random() > 0.7 // 30% chance of being live

      if (isCurrentlyLive && !streamData.isLive) {
        setStreamData({
          isLive: true,
          title: "EN VIVO: Taller de Comunicación Visual",
          description: "Explorando el poder de las imágenes para contar historias que transforman",
          viewerCount: Math.floor(Math.random() * 150) + 25,
          startTime: new Date().toISOString(),
          thumbnailUrl: "/placeholder.svg?key=live-stream",
          youtubeId: "dQw4w9WgXcQ", // Demo YouTube ID
        })
      }
    }

    checkStreamStatus()
    const interval = setInterval(checkStreamStatus, 30000) // Check every 30 seconds

    return () => clearInterval(interval)
  }, [streamData.isLive])

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: streamData.title,
        text: streamData.description,
        url: window.location.href,
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className={`h-3 w-3 rounded-full ${streamData.isLive ? "bg-red-500 animate-pulse" : "bg-gray-400"}`} />
            <Badge variant={streamData.isLive ? "destructive" : "secondary"} className="text-sm">
              {streamData.isLive ? "EN VIVO" : "PRÓXIMAMENTE"}
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-balance">Transmisiones en Vivo</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Conecta con nosotros en tiempo real y participa en nuestros talleres y eventos
          </p>
          <AdminOnly>
            <div className="mt-6 flex gap-3 justify-center">
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <RadioIcon className="h-4 w-4 mr-2" />
                Iniciar Transmisión
              </Button>
              <AddStreamDialog>
                <Button className="bg-amber-500 hover:bg-amber-600 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Programar Transmisión
                </Button>
              </AddStreamDialog>
            </div>
          </AdminOnly>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Stream Player */}
            <div className="lg:col-span-2">
              <Card className="overflow-hidden">
                <div className="relative aspect-video bg-black">
                  {streamData.isLive && streamData.youtubeId ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${streamData.youtubeId}?autoplay=1&mute=${isMuted ? 1 : 0}`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img
                        src={streamData.thumbnailUrl || "/placeholder.svg"}
                        alt="Stream thumbnail"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="text-center text-white">
                          <Play className="h-16 w-16 mx-auto mb-4 opacity-80" />
                          <p className="text-lg font-medium">
                            {streamData.isLive ? "Cargando transmisión..." : "Transmisión no disponible"}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Stream Controls */}
                  {streamData.isLive && (
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="destructive" className="bg-red-600">
                          <div className="h-2 w-2 bg-white rounded-full mr-2 animate-pulse" />
                          EN VIVO
                        </Badge>
                        <div className="flex items-center gap-1 text-white text-sm bg-black/50 px-2 py-1 rounded">
                          <Eye className="h-4 w-4" />
                          {streamData.viewerCount}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-white hover:bg-white/20"
                          onClick={() => setIsMuted(!isMuted)}
                        >
                          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                          <Maximize className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2 text-balance">{streamData.title}</h3>
                      <p className="text-muted-foreground text-pretty">{streamData.description}</p>
                      {streamData.startTime && (
                        <p className="text-sm text-muted-foreground mt-2">
                          Iniciado: {new Date(streamData.startTime).toLocaleTimeString()}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleShare}
                      className="flex items-center gap-2 bg-transparent"
                    >
                      <Share2 className="h-4 w-4" />
                      Compartir
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowChat(!showChat)}
                      className="lg:hidden flex items-center gap-2"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Chat and Info Sidebar */}
            <div className={`space-y-6 ${showChat ? "block" : "hidden lg:block"}`}>
              {/* Live Chat */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <MessageCircle className="h-5 w-5" />
                    Chat en Vivo
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {streamData.isLive ? (
                    <div className="space-y-3">
                      <div className="h-64 bg-muted/30 rounded-lg p-3 overflow-y-auto">
                        <div className="space-y-2 text-sm">
                          <div className="flex gap-2">
                            <span className="font-medium text-primary">María:</span>
                            <span>¡Excelente contenido!</span>
                          </div>
                          <div className="flex gap-2">
                            <span className="font-medium text-primary">Carlos:</span>
                            <span>¿Cuándo será el próximo taller?</span>
                          </div>
                          <div className="flex gap-2">
                            <span className="font-medium text-primary">Ana:</span>
                            <span>Muy inspirador, gracias por compartir</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Escribe un mensaje..."
                          className="flex-1 px-3 py-2 border rounded-md text-sm"
                        />
                        <Button size="sm">Enviar</Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <MessageCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>El chat estará disponible durante la transmisión en vivo</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Upcoming Streams */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Próximas Transmisiones</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-medium text-sm">Taller de Podcast Comunitario</h4>
                      <p className="text-xs text-muted-foreground">Mañana, 3:00 PM</p>
                    </div>
                    <div className="border-l-4 border-secondary pl-4">
                      <h4 className="font-medium text-sm">Presentación de Proyecto Social</h4>
                      <p className="text-xs text-muted-foreground">Viernes, 5:00 PM</p>
                    </div>
                    <div className="border-l-4 border-muted pl-4">
                      <h4 className="font-medium text-sm">Mesa Redonda: Comunicación Digital</h4>
                      <p className="text-xs text-muted-foreground">Próxima semana</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Links */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Síguenos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                      <a href="https://youtube.com/@griots" target="_blank" rel="noopener noreferrer">
                        <Play className="h-4 w-4 mr-2" />
                        YouTube
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                      <a href="https://instagram.com/griots" target="_blank" rel="noopener noreferrer">
                        <Users className="h-4 w-4 mr-2" />
                        Instagram
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                      <a href="https://facebook.com/griots" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Facebook
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
