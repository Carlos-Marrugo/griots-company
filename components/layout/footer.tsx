import Link from "next/link"
import { SocialLinks } from "@/components/social-media/social-links"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">G</span>
              </div>
              <div>
                <span className="font-bold text-lg text-primary">Griots</span>
                <p className="text-sm text-muted-foreground">Comunicaciones & Producciones</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Contamos historias con sentido, narramos para transformar</p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Servicios</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services#comunicacion"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Estrategias de Comunicación
                </Link>
              </li>
              <li>
                <Link
                  href="/services#produccion"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Producción de Contenidos
                </Link>
              </li>
              <li>
                <Link href="/services#formacion" className="text-muted-foreground hover:text-primary transition-colors">
                  Formación en Comunicación
                </Link>
              </li>
              <li>
                <Link href="/services#campanas" className="text-muted-foreground hover:text-primary transition-colors">
                  Campañas Sociales
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Empresa</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  Quiénes Somos
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-muted-foreground hover:text-primary transition-colors">
                  Portafolio
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                  Historias
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/social" className="text-muted-foreground hover:text-primary transition-colors">
                  Redes Sociales
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-semibold mb-4">Conecta con Nosotros</h3>
            <div className="mb-4">
              <SocialLinks variant="footer" size="sm" />
            </div>
            <p className="text-sm text-muted-foreground">
              Caribe Colombiano
              <br />
              Comunicación con alma
            </p>
          </div>
        </div>

        <div className="border-t border-muted mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Griots Comunicaciones & Producciones. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
