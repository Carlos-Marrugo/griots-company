import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Mail } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10 bg-gradient-to-br from-terracota/10 via-background to-turquoise/10">
      <div className="w-full max-w-md">
        <Card className="border-terracota/20">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-turquoise/10">
              <Mail className="h-8 w-8 text-turquoise" />
            </div>
            <CardTitle className="text-2xl text-terracota">Verifica tu Email</CardTitle>
            <CardDescription>Hemos enviado un enlace de confirmación a tu correo electrónico</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground text-center">
              Por favor revisa tu bandeja de entrada y haz clic en el enlace de confirmación para activar tu cuenta.
            </p>
            <Button asChild className="w-full bg-terracota hover:bg-terracota/90">
              <Link href="/auth/login">Ir al Login</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
