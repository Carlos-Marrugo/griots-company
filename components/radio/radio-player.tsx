"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, Volume2, VolumeX, Radio } from "lucide-react"

interface RadioConfig {
  id: string
  stream_url: string
  is_live: boolean
  current_show: string | null
  current_host: string | null
  listeners_count: number
}

interface RadioPlayerProps {
  config: RadioConfig | null
}

export function RadioPlayer({ config }: RadioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState([70])
  const [isMuted, setIsMuted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create audio element
    audioRef.current = new Audio()
    audioRef.current.volume = volume[0] / 100

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume[0] / 100
    }
  }, [volume, isMuted])

  const togglePlay = async () => {
    if (!audioRef.current || !config?.stream_url) return

    setIsLoading(true)

    try {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.src = config.stream_url
        await audioRef.current.play()
        setIsPlaying(true)
      }
    } catch (error) {
      console.error("[v0] Error playing radio stream:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  if (!config) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No se pudo cargar la configuración de radio</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Live Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center ${
                config.is_live ? "bg-turquoise/10 animate-pulse" : "bg-muted"
              }`}
            >
              <Radio className={`h-6 w-6 ${config.is_live ? "text-turquoise" : "text-muted-foreground"}`} />
            </div>
            {config.is_live && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
            )}
          </div>
          <div>
            <h3 className="font-semibold">{config.current_show || "Radio Griots"}</h3>
            <p className="text-sm text-muted-foreground">{config.current_host || "Programación Regular"}</p>
          </div>
        </div>
        {config.is_live && (
          <Badge variant="destructive" className="animate-pulse">
            EN VIVO
          </Badge>
        )}
      </div>

      {/* Player Controls */}
      <div className="space-y-4">
        <div className="flex items-center justify-center">
          <Button
            size="lg"
            onClick={togglePlay}
            disabled={!config.is_live || isLoading}
            className="h-16 w-16 rounded-full bg-turquoise hover:bg-turquoise/90"
          >
            {isLoading ? (
              <div className="h-6 w-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-6 w-6" />
            ) : (
              <Play className="h-6 w-6 ml-1" />
            )}
          </Button>
        </div>

        {/* Volume Control */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={toggleMute}>
            {isMuted || volume[0] === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </Button>
          <Slider
            value={volume}
            onValueChange={setVolume}
            max={100}
            step={1}
            className="flex-1"
            disabled={!isPlaying}
          />
          <span className="text-sm text-muted-foreground w-12 text-right">{volume[0]}%</span>
        </div>
      </div>

      {/* Info */}
      {!config.is_live && (
        <div className="text-center p-4 rounded-lg bg-muted/50">
          <p className="text-sm text-muted-foreground">
            La radio está actualmente fuera del aire. Vuelve pronto para escuchar nuestra programación.
          </p>
        </div>
      )}

      {config.is_live && isPlaying && (
        <div className="text-center p-4 rounded-lg bg-turquoise/5 border border-turquoise/20">
          <p className="text-sm font-medium text-turquoise">Escuchando Radio Griots</p>
          <p className="text-xs text-muted-foreground mt-1">{config.listeners_count} oyentes conectados</p>
        </div>
      )}
    </div>
  )
}
