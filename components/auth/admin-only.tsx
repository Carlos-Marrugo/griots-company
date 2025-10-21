"use client"

import { useUser } from "@/hooks/use-user"
import type React from "react"

interface AdminOnlyProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function AdminOnly({ children, fallback = null }: AdminOnlyProps) {
  const { isAdmin, isLoading } = useUser()

  console.log("[v0] AdminOnly: isLoading:", isLoading, "isAdmin:", isAdmin)

  if (isLoading) return null
  if (!isAdmin) return <>{fallback}</>

  return <>{children}</>
}
