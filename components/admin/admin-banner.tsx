"use client"

import { useUser } from "@/hooks/use-user"
import { Shield, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function AdminBanner() {
  const { isAdmin, isLoading } = useUser()

  if (isLoading || !isAdmin) return null

  return (
    <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white py-2 px-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          <span className="font-medium">Modo Administrador</span>
        </div>
        <Button asChild variant="secondary" size="sm">
          <Link href="/admin">
            <Settings className="h-4 w-4 mr-2" />
            Panel de Control
          </Link>
        </Button>
      </div>
    </div>
  )
}
