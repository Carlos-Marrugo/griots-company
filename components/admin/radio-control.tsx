"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Radio, Loader2, Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface RadioConfig {
  id: string
  stream_url: string
  is_live: boolean
  current_show: string | null
  current_host: string | null
  listeners_count: number
}

export function RadioControl() {
  const [config, setConfig] = useState<RadioConfig | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [streamUrl, setStreamUrl] = useState("")
  const [isLive, setIsLive] = useState(false)
  const [currentShow, setCurrentShow] = useState("")
  const [currentHost, setCurrentHost] = useState("")
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    loadConfig()
  }, [])

  const loadConfig = async () => {
    try {
      const { data, error } = await supabase.from("radio_config").select("*").single()

      if (error) throw error

      if (data) {
        setConfig(data)
        setStreamUrl(data.stream_url)
        setIsLive(data.is_live)
        setCurrentShow(data.current_show || "")
        setCurrentHost(data.current_host || "")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo cargar la configuración de radio",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const saveConfig = async () => {
    if (!config) return

    setIsSaving(true)
    try {
      const { error } = await supabase
        .from("radio_config")
        .update({
          stream_url: streamUrl,
          is_live: isLive,
          current_show: currentShow || null,
          current_host: currentHost || null,
        })
        .eq("id", config.id)

      if (error) throw error

      toast({
        title: "Configuración guardada",
        description: "La configuración de radio ha sido actualizada",
      })

      loadConfig()
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo guardar la configuración",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-turquoise" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-lg border border-turquoise/20 bg-turquoise/5 p-4">
        <div className="flex items-center gap-3">
          <Radio className="h-6 w-6 text-turquoise" />
          <div>
            <h4 className="font-semibold">Estado de la Radio</h4>
            <p className="text-sm text-muted-foreground">{isLive ? "Transmitiendo en vivo" : "Fuera del aire"}</p>
          </div>
        </div>
        {isLive && (
          <Badge variant="destructive" className="animate-pulse">
            EN VIVO
          </Badge>
        )}
      </div>

      <div className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="stream-url">URL del Stream de Radio</Label>
          <Input
            id="stream-url"
            placeholder="https://stream.griots.com/radio"
            value={streamUrl}
            onChange={(e) => setStreamUrl(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">URL del servidor de streaming (Icecast, Shoutcast, etc.)</p>
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-0.5">
            <Label htmlFor="is-live">Transmisión en Vivo</Label>
            <p className="text-sm text-muted-foreground">Activar/desactivar la transmisión de radio</p>
          </div>
          <Switch id="is-live" checked={isLive} onCheckedChange={setIsLive} />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="current-show">Programa Actual</Label>
          <Input
            id="current-show"
            placeholder="Ej: Voces del Caribe"
            value={currentShow}
            onChange={(e) => setCurrentShow(e.target.value)}
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="current-host">Presentador Actual</Label>
          <Input
            id="current-host"
            placeholder="Ej: María González"
            value={currentHost}
            onChange={(e) => setCurrentHost(e.target.value)}
          />
        </div>

        <Button onClick={saveConfig} disabled={isSaving} className="w-full bg-turquoise hover:bg-turquoise/90">
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Guardando...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Guardar Configuración
            </>
          )}
        </Button>
      </div>

      {config && (
        <div className="rounded-lg border border-muted p-4">
          <h4 className="font-semibold mb-2">Estadísticas</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Oyentes actuales</p>
              <p className="text-2xl font-bold text-turquoise">{config.listeners_count}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Estado</p>
              <p className="text-2xl font-bold">{config.is_live ? "🔴 En vivo" : "⚫ Offline"}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
