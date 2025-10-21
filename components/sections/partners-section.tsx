import Image from "next/image"

const partners = [
  { name: "Funsarep", logo: "/funsarep-logo.jpg" },
  { name: "IPCC", logo: "/ipcc-logo-representation.png" },
  { name: "Fundación Santo Domingo", logo: "/fundaci-n-santo-domingo-logo.jpg" },
  { name: "GIZ", logo: "/generic-global-partnership-logo.png" },
  { name: "USAID", logo: "/generic-aid-logo.png" },
  { name: "Ministerio de Cultura", logo: "/ministerio-de-cultura-logo.jpg" },
]

export function PartnersSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">Nuestros Aliados</h2>
          <p className="text-muted-foreground">
            Trabajamos junto a organizaciones que comparten nuestra visión de transformación social
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex justify-center items-center grayscale hover:grayscale-0 transition-all duration-300"
            >
              <Image
                src={partner.logo || "/placeholder.svg"}
                alt={`Logo de ${partner.name}`}
                width={120}
                height={60}
                className="max-h-12 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
