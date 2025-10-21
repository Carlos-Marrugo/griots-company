"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Play, Users, Briefcase, BookOpen, Phone, Radio } from "lucide-react"
import { UserMenu } from "@/components/auth/user-menu"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: "Inicio", href: "/", icon: null },
    { name: "Quiénes Somos", href: "/about", icon: Users },
    { name: "Servicios", href: "/services", icon: Briefcase },
    { name: "Portafolio", href: "/portfolio", icon: Play },
    { name: "Historias", href: "/blog", icon: BookOpen },
    { name: "Radio", href: "/radio", icon: Radio },
    { name: "Contacto", href: "/contact", icon: Phone },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">G</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-lg text-primary">Griots</span>
              <span className="text-sm text-muted-foreground ml-1">Comunicaciones</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Live Stream Button & User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
              asChild
            >
              <Link href="/live">
                <Play className="h-4 w-4 mr-2" />
                En Vivo
              </Link>
            </Button>
            {/* User Menu */}
            <UserMenu />
          </div>

          {/* Mobile menu button */}
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-background">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center">
                    {item.icon && <item.icon className="h-4 w-4 mr-3" />}
                    {item.name}
                  </div>
                </Link>
              ))}
              <div className="px-3 py-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                  asChild
                >
                  <Link href="/live">
                    <Play className="h-4 w-4 mr-2" />
                    Ver Transmisión en Vivo
                  </Link>
                </Button>
              </div>
              {/* User Menu for mobile */}
              <div className="px-3 py-2">
                <UserMenu />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
