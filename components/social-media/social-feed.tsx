"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Instagram, Youtube, Facebook, Twitter, ExternalLink, Heart, MessageCircle, Share2 } from "lucide-react"

interface SocialPost {
  id: string
  platform: "instagram" | "youtube" | "facebook" | "twitter"
  content: string
  image?: string
  video?: string
  likes: number
  comments: number
  shares: number
  date: string
  link: string
}

const mockPosts: SocialPost[] = [
  {
    id: "1",
    platform: "instagram",
    content: "Detrás de cámaras de nuestro último documental sobre las tradiciones del Caribe colombiano. 🎬✨",
    image: "/behind-the-scenes-documentary-caribbean.jpg",
    likes: 342,
    comments: 28,
    shares: 15,
    date: "2024-01-20",
    link: "https://instagram.com/griots",
  },
  {
    id: "2",
    platform: "youtube",
    content: "Nuevo video: Cómo contar historias que transforman comunidades",
    video: "dQw4w9WgXcQ",
    likes: 892,
    comments: 67,
    shares: 43,
    date: "2024-01-18",
    link: "https://youtube.com/@griots",
  },
  {
    id: "3",
    platform: "facebook",
    content:
      "Orgullosos de anunciar nuestra colaboración con FUNSAREP para el nuevo proyecto de comunicación comunitaria.",
    image: "/community-communication-project.jpg",
    likes: 567,
    comments: 89,
    shares: 124,
    date: "2024-01-15",
    link: "https://facebook.com/griots",
  },
  {
    id: "4",
    platform: "twitter",
    content:
      "El storytelling no es solo contar historias, es dar voz a quienes no la tienen. Ese es nuestro compromiso. 🎥📢",
    likes: 234,
    comments: 45,
    shares: 78,
    date: "2024-01-12",
    link: "https://twitter.com/griots",
  },
]

const platformIcons = {
  instagram: Instagram,
  youtube: Youtube,
  facebook: Facebook,
  twitter: Twitter,
}

const platformColors = {
  instagram: "text-pink-500",
  youtube: "text-red-500",
  facebook: "text-blue-600",
  twitter: "text-sky-500",
}

export function SocialFeed() {
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all")

  const filteredPosts =
    selectedPlatform === "all" ? mockPosts : mockPosts.filter((post) => post.platform === selectedPlatform)

  return (
    <div className="w-full">
      <Tabs defaultValue="all" className="w-full" onValueChange={setSelectedPlatform}>
        <TabsList className="grid w-full grid-cols-5 mb-8">
          <TabsTrigger value="all">Todos</TabsTrigger>
          <TabsTrigger value="instagram">
            <Instagram className="h-4 w-4" />
          </TabsTrigger>
          <TabsTrigger value="youtube">
            <Youtube className="h-4 w-4" />
          </TabsTrigger>
          <TabsTrigger value="facebook">
            <Facebook className="h-4 w-4" />
          </TabsTrigger>
          <TabsTrigger value="twitter">
            <Twitter className="h-4 w-4" />
          </TabsTrigger>
        </TabsList>

        <TabsContent value={selectedPlatform} className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => {
              const Icon = platformIcons[post.platform]
              const colorClass = platformColors[post.platform]

              return (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Platform Header */}
                  <div className="p-4 flex items-center justify-between border-b">
                    <div className="flex items-center gap-2">
                      <Icon className={`h-5 w-5 ${colorClass}`} />
                      <span className="font-semibold text-sm capitalize">{post.platform}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(post.date).toLocaleDateString("es-ES", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>

                  {/* Media Content */}
                  {post.image && (
                    <div className="relative aspect-square">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.content}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {post.video && (
                    <div className="relative aspect-video bg-black">
                      <iframe
                        src={`https://www.youtube.com/embed/${post.video}`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-4">
                    <p className="text-sm text-foreground mb-4 line-clamp-3">{post.content}</p>

                    {/* Engagement Stats */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{post.comments}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Share2 className="h-4 w-4" />
                        <span>{post.shares}</span>
                      </div>
                    </div>

                    {/* View Post Button */}
                    <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                      <a href={post.link} target="_blank" rel="noopener noreferrer">
                        Ver en {post.platform}
                        <ExternalLink className="ml-2 h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
