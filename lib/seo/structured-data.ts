export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Griots Comunicaciones & Producciones",
    alternateName: "Griots Comunicaciones",
    url: "https://griots.com",
    logo: "https://griots.com/logo.png",
    description: "Producción audiovisual, comunicación social y formación con impacto desde el Caribe colombiano",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Barranquilla",
      addressRegion: "Atlántico",
      addressCountry: "CO",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+57-300-123-4567",
      contactType: "customer service",
      email: "info@griots.com",
      availableLanguage: ["Spanish"],
    },
    sameAs: [
      "https://facebook.com/griotscomunicaciones",
      "https://instagram.com/griotscomunicaciones",
      "https://twitter.com/GriotsComunica",
      "https://youtube.com/@griotscomunicaciones",
      "https://linkedin.com/company/griots-comunicaciones",
    ],
    foundingDate: "2015",
    founders: [
      {
        "@type": "Person",
        name: "Carlos Marrugo",
      },
    ],
    areaServed: {
      "@type": "Place",
      name: "Colombia",
    },
    knowsAbout: [
      "Producción Audiovisual",
      "Comunicación Social",
      "Storytelling",
      "Documentales",
      "Campañas Sociales",
      "Formación en Comunicación",
    ],
  }
}

export function getBroadcastServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BroadcastService",
    name: "Radio Griots",
    description: "Emisora comunitaria del Caribe colombiano con programación cultural y social",
    broadcastDisplayName: "Radio Griots",
    broadcaster: {
      "@type": "Organization",
      name: "Griots Comunicaciones & Producciones",
    },
    parentService: {
      "@type": "RadioStation",
      name: "Radio Griots",
    },
    potentialAction: {
      "@type": "ListenAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://griots.com/radio",
        actionPlatform: ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"],
      },
    },
  }
}

export function getVideoObjectSchema(video: {
  title: string
  description: string
  thumbnailUrl: string
  uploadDate: string
  duration?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: video.thumbnailUrl,
    uploadDate: video.uploadDate,
    duration: video.duration,
    publisher: {
      "@type": "Organization",
      name: "Griots Comunicaciones & Producciones",
      logo: {
        "@type": "ImageObject",
        url: "https://griots.com/logo.png",
      },
    },
  }
}

export function getBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
