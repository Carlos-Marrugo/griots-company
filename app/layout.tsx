import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { AdminBanner } from "@/components/admin/admin-banner"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://griots.com"),
  title: {
    default: "Griots Comunicaciones & Producciones | Storytelling con Propósito Social",
    template: "%s | Griots Comunicaciones",
  },
  description:
    "Contamos historias con sentido, narramos para transformar. Producción audiovisual, comunicación social, formación y campañas con impacto desde el Caribe colombiano. Transmisiones en vivo y radio comunitaria.",
  keywords: [
    "producción audiovisual",
    "comunicación social",
    "Caribe colombiano",
    "storytelling",
    "formación comunicación",
    "campañas sociales",
    "video producción",
    "documentales",
    "transmisiones en vivo",
    "streaming",
    "radio comunitaria",
    "radio en vivo",
    "comunicación comunitaria",
    "impacto social",
    "narrativas caribeñas",
    "griots",
    "Colombia",
    "Barranquilla",
    "Cartagena",
    "Santa Marta",
  ],
  authors: [{ name: "Griots Comunicaciones & Producciones" }],
  creator: "Griots Comunicaciones",
  publisher: "Griots Comunicaciones",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://griots.com",
    siteName: "Griots Comunicaciones & Producciones",
    title: "Griots Comunicaciones | Storytelling con Propósito Social",
    description:
      "Producción audiovisual, comunicación social y formación con impacto desde el Caribe colombiano. Transmisiones en vivo y radio comunitaria.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Griots Comunicaciones & Producciones",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Griots Comunicaciones | Storytelling con Propósito Social",
    description: "Producción audiovisual, comunicación social y formación con impacto desde el Caribe colombiano.",
    images: ["/og-image.jpg"],
    creator: "@GriotsComunica",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://griots.com",
    languages: {
      "es-CO": "https://griots.com",
    },
  },
  category: "Media & Communication",
  generator: "v0.app",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#D4745E" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="min-h-screen bg-background font-sans">
        <AdminBanner />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
