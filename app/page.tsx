import { HeroSection } from "@/components/sections/hero-section"
import { ServicesOverview } from "@/components/sections/services-overview"
import { PartnersSection } from "@/components/sections/partners-section"
import { LatestStories } from "@/components/sections/latest-stories"
import { LiveStreamSection } from "@/components/sections/live-stream-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Inicio | Griots Comunicaciones & Producciones",
  description:
    "Griots Comunicaciones: Producción audiovisual, comunicación social, formación y campañas con impacto desde el Caribe colombiano. Transmisiones en vivo, radio comunitaria y storytelling con propósito.",
  keywords: [
    "griots comunicaciones",
    "producción audiovisual colombia",
    "comunicación social caribe",
    "video producción barranquilla",
    "documentales colombia",
    "transmisiones en vivo",
    "radio comunitaria",
    "storytelling caribe",
    "campañas sociales",
    "formación comunicación",
  ],
  openGraph: {
    title: "Griots Comunicaciones | Storytelling con Propósito Social",
    description:
      "Contamos historias con sentido desde el Caribe colombiano. Producción audiovisual, comunicación social, transmisiones en vivo y radio comunitaria.",
    url: "https://griots.com",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Griots Comunicaciones & Producciones",
      },
    ],
  },
  alternates: {
    canonical: "https://griots.com",
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <LiveStreamSection />
      <ServicesOverview />
      <PartnersSection />
      <LatestStories />
    </div>
  )
}
