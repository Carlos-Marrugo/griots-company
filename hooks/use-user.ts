"use client"

import { createClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"
import { useEffect, useState } from "react"

interface UserProfile {
  id: string
  email: string
  role: "admin" | "user"
}

export function useUser() {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      console.log("[v0] useUser: Iniciando obtención de datos de usuario")

      const {
        data: { user },
      } = await supabase.auth.getUser()

      console.log("[v0] useUser: Usuario obtenido:", user?.id, user?.email)
      setUser(user)

      if (user) {
        const { data: profileData, error } = await supabase
          .from("profiles")
          .select("id, email, role")
          .eq("id", user.id)
          .single()

        if (error) {
          console.error("[v0] useUser: ERROR al obtener perfil:", error)
          console.error("[v0] useUser: Código de error:", error.code)
          console.error("[v0] useUser: Mensaje:", error.message)
          console.error("[v0] useUser: Detalles:", error.details)
          console.error("[v0] useUser: Hint:", error.hint)

          // Si hay error, intentar crear el perfil automáticamente
          console.log("[v0] useUser: Intentando crear perfil automáticamente...")
          const { data: newProfile, error: insertError } = await supabase
            .from("profiles")
            .insert({
              id: user.id,
              email: user.email,
              role: "user",
            })
            .select()
            .single()

          if (insertError) {
            console.error("[v0] useUser: ERROR al crear perfil:", insertError)
          } else {
            console.log("[v0] useUser: Perfil creado exitosamente:", newProfile)
            setProfile(newProfile)
          }
        } else {
          console.log("[v0] useUser: Perfil obtenido exitosamente:", profileData)
          console.log("[v0] useUser: Rol del usuario:", profileData?.role)
          console.log("[v0] useUser: ¿Es admin?:", profileData?.role === "admin")
          setProfile(profileData)
        }
      }

      setIsLoading(false)
    }

    getUser()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      console.log("[v0] useUser: Cambio de estado de autenticación, evento:", _event)
      setUser(session?.user ?? null)
      if (session?.user) {
        supabase
          .from("profiles")
          .select("id, email, role")
          .eq("id", session.user.id)
          .single()
          .then(({ data, error }) => {
            if (error) {
              console.error("[v0] useUser: ERROR en actualización de perfil:", error)
            } else {
              console.log("[v0] useUser: Perfil actualizado:", data)
              setProfile(data)
            }
          })
      } else {
        setProfile(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  return {
    user,
    profile,
    isAdmin: profile?.role === "admin",
    isLoading,
  }
}
