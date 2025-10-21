"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  Send,
  CheckCircle,
  Facebook,
  Instagram,
  Youtube,
  Users,
  Video,
  GraduationCap,
  Megaphone,
} from "lucide-react"

const services = [
  { icon: Users, name: "Estrategias de Comunicación", id: "comunicacion" },
  { icon: Video, name: "Producción de Contenidos", id: "produccion" },
  { icon: GraduationCap, name: "Formación en Comunicación", id: "formacion" },
  { icon: Megaphone, name: "Campañas y Proyectos Sociales", id: "campanas" },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    service: "",
    message: "",
    file: null as File | null,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setFormData((prev) => ({ ...prev, file }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center border-0 shadow-lg">
            <CardContent className="p-12">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h1 className="text-3xl font-serif font-bold mb-4">¡Mensaje enviado!</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Gracias por contactarnos. Hemos recibido tu mensaje y nos pondremos en contacto contigo en las próximas
                24 horas.
              </p>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Mientras tanto, puedes seguirnos en nuestras redes sociales para estar al día con nuestros proyectos.
                </p>
                <div className="flex justify-center gap-4">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Facebook className="h-4 w-4 mr-2" />
                    Facebook
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Instagram className="h-4 w-4 mr-2" />
                    Instagram
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Youtube className="h-4 w-4 mr-2" />
                    YouTube
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance">Contacto</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            ¿Tienes un proyecto en mente? Conversemos sobre cómo podemos ayudarte a contar tu historia y generar el
            impacto que buscas.
          </p>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif">Cuéntanos sobre tu proyecto</CardTitle>
                  <p className="text-muted-foreground">
                    Completa el formulario y nos pondremos en contacto contigo en las próximas 24 horas.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nombre completo *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="Tu nombre"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Correo electrónico *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="tu@correo.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Teléfono</Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+57 300 123 4567"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="organization">Organización</Label>
                        <Input
                          id="organization"
                          name="organization"
                          value={formData.organization}
                          onChange={handleInputChange}
                          placeholder="Nombre de tu organización"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="service">Servicio de interés</Label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      >
                        <option value="">Selecciona un servicio</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Mensaje *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        placeholder="Cuéntanos sobre tu proyecto, objetivos, audiencia y cualquier detalle que consideres importante..."
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="file">Adjuntar archivo (opcional)</Label>
                      <Input id="file" name="file" type="file" onChange={handleFileChange} accept=".pdf,.doc,.docx" />
                      <p className="text-sm text-muted-foreground">
                        Puedes adjuntar un brief, propuesta o cualquier documento relevante (máx. 10MB)
                      </p>
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Enviar mensaje
                        </>
                      )}
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                      Al enviar este formulario, aceptas que procesemos tus datos para responder a tu consulta.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Contact Details */}
              <Card className="border-0 bg-muted/30">
                <CardHeader>
                  <CardTitle className="text-lg">Información de contacto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Ubicación</p>
                      <p className="text-sm text-muted-foreground">Caribe Colombiano</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Correo electrónico</p>
                      <p className="text-sm text-muted-foreground">hola@griots.com.co</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Teléfono</p>
                      <p className="text-sm text-muted-foreground">+57 300 123 4567</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MessageCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">WhatsApp</p>
                      <p className="text-sm text-muted-foreground">+57 300 123 4567</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Office Hours */}
              <Card className="border-0 bg-muted/30">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Horarios de atención
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Lunes - Viernes</span>
                    <span className="text-sm font-medium">8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Sábados</span>
                    <span className="text-sm font-medium">9:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Domingos</span>
                    <span className="text-sm font-medium">Cerrado</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">
                    Respondemos correos y WhatsApp dentro de 24 horas en días hábiles.
                  </p>
                </CardContent>
              </Card>

              {/* Services Quick Links */}
              <Card className="border-0 bg-muted/30">
                <CardHeader>
                  <CardTitle className="text-lg">Nuestros servicios</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {services.map((service) => (
                    <div key={service.id} className="flex items-center gap-3">
                      <service.icon className="h-4 w-4 text-primary" />
                      <span className="text-sm">{service.name}</span>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent" asChild>
                    <a href="/services">Ver todos los servicios</a>
                  </Button>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="border-0 bg-muted/30">
                <CardHeader>
                  <CardTitle className="text-lg">Síguenos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-3">
                    <Button variant="outline" size="sm" className="bg-transparent">
                      <Facebook className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="bg-transparent">
                      <Instagram className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="bg-transparent">
                      <Youtube className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="bg-transparent">
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">
                    Mantente al día con nuestros proyectos y transmisiones en vivo.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Preguntas frecuentes</h2>
              <p className="text-xl text-muted-foreground">Respuestas a las consultas más comunes</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-0">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">¿Cuánto tiempo toma un proyecto?</h3>
                  <p className="text-sm text-muted-foreground">
                    Los tiempos varían según la complejidad. Un video institucional puede tomar 2-4 semanas, mientras
                    que un documental puede requerir 3-6 meses.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">¿Trabajan con organizaciones pequeñas?</h3>
                  <p className="text-sm text-muted-foreground">
                    Sí, trabajamos con organizaciones de todos los tamaños. Adaptamos nuestros servicios y presupuestos
                    a las necesidades específicas de cada cliente.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">¿Ofrecen servicios virtuales?</h3>
                  <p className="text-sm text-muted-foreground">
                    Sí, ofrecemos talleres virtuales, asesorías online y acompañamiento remoto para proyectos de
                    comunicación digital.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">¿Cómo definen los presupuestos?</h3>
                  <p className="text-sm text-muted-foreground">
                    Los presupuestos se definen según el alcance, complejidad y recursos necesarios. Siempre
                    proporcionamos cotizaciones detalladas y transparentes.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
