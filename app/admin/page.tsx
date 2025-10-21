import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StreamingControl } from "@/components/admin/streaming-control"
import { RadioControl } from "@/components/admin/radio-control"
import { UserManagement } from "@/components/admin/user-management"
import { Radio, Video, Users } from "lucide-react"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Check if user is admin
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()

  if (!profile || profile.role !== "admin") {
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-terracota/5 via-background to-turquoise/5">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-terracota mb-2">Panel de Administración</h1>
          <p className="text-muted-foreground">Gestiona transmisiones en vivo, radio y usuarios</p>
        </div>

        <Tabs defaultValue="streaming" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="streaming" className="gap-2">
              <Video className="h-4 w-4" />
              <span className="hidden sm:inline">Transmisiones</span>
            </TabsTrigger>
            <TabsTrigger value="radio" className="gap-2">
              <Radio className="h-4 w-4" />
              <span className="hidden sm:inline">Radio</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Usuarios</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="streaming" className="space-y-6">
            <Card className="border-terracota/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-terracota" />
                  Control de Transmisiones en Vivo
                </CardTitle>
                <CardDescription>Inicia, detén y gestiona transmisiones en vivo conectadas con YouTube</CardDescription>
              </CardHeader>
              <CardContent>
                <StreamingControl />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="radio" className="space-y-6">
            <Card className="border-turquoise/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Radio className="h-5 w-5 text-turquoise" />
                  Control de Radio en Vivo
                </CardTitle>
                <CardDescription>Gestiona la emisora de radio y programación en vivo</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioControl />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card className="border-gold/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-gold" />
                  Gestión de Usuarios
                </CardTitle>
                <CardDescription>Administra roles y permisos de usuarios</CardDescription>
              </CardHeader>
              <CardContent>
                <UserManagement />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
