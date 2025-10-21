"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { createClient } from "@/lib/supabase/client"
import { AdminOnly } from "@/components/auth/admin-only"
import { AddTeamMemberDialog } from "@/components/admin/add-team-member-dialog"

const staticTeam = [
  {
    name: "María González",
    role: "Directora Creativa",
    bio: "Comunicadora social con 15 años de experiencia en producción audiovisual y estrategias de comunicación.",
    image: "/placeholder.svg?key=maria",
  },
  {
    name: "Carlos Mendoza",
    role: "Director de Producción",
    bio: "Realizador audiovisual especializado en documentales sociales y narrativas comunitarias.",
    image: "/placeholder.svg?key=carlos",
  },
  {
    name: "Ana Rodríguez",
    role: "Coordinadora de Formación",
    bio: "Pedagoga y comunicadora enfocada en el empoderamiento de líderes comunitarios.",
    image: "/placeholder.svg?key=ana",
  },
  {
    name: "Luis Herrera",
    role: "Estratega Digital",
    bio: "Especialista en comunicación digital y desarrollo de plataformas tecnológicas para el cambio social.",
    image: "/placeholder.svg?key=luis",
  },
]

export function TeamSection() {
  const [dbTeam, setDbTeam] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    const fetchTeam = async () => {
      const { data } = await supabase
        .from("team_members")
        .select("*")
        .eq("active", true)
        .order("order_index", { ascending: true })

      if (data) setDbTeam(data)
    }
    fetchTeam()
  }, [supabase])

  const allTeam = [
    ...staticTeam,
    ...dbTeam.map((member) => ({
      name: member.name,
      role: member.role,
      bio: member.bio,
      image: member.image_url,
    })),
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Nuestro Equipo</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Profesionales apasionados por la comunicación social y el cambio comunitario
          </p>
          <div className="mt-6">
            <AdminOnly>
              <AddTeamMemberDialog />
            </AdminOnly>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {allTeam.map((member, index) => (
            <Card key={index} className="text-center border-0 overflow-hidden">
              <div className="relative">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm text-pretty">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
