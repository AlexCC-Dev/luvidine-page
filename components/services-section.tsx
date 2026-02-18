import { Plane, Package, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  {
    icon: Plane,
    number: "01",
    title: "Agencia de Viajes",
    description: "Servicios profesionales de gestión de viajes corporativos y personales. Ofrecemos planificación integral, reservaciones y coordinación de experiencias de viaje nacionales e internacionales.",
    features: [
      "Viajes corporativos y de negocios",
      "Reservaciones de vuelos y hospedaje",
      "Paquetes turísticos personalizados",
      "Gestión de viáticos empresariales",
    ],
  },
  {
    icon: Package,
    number: "02",
    title: "Comercialización orientado a servicios turisticos.",
    description: "Facilitamos la comercialización de productos y servicios a través de esquemas de comisión y consignación, conectando proveedores con mercados estratégicos.",
    features: [
      "Intermediación comercial profesional",
      "Gestión de inventarios en consignación",
      "Administración de comisiones transparente",
    ],
  },
]

export function ServicesSection() {
  return (
    <section id="servicios" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-medium tracking-widest text-accent uppercase mb-4">
            Nuestros Servicios
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground text-balance">
            Soluciones diseñadas para tu éxito
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Nuestras actividades principales están enfocadas en brindar servicios 
            profesionales que generen valor para nuestros clientes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-card border border-border rounded-lg p-8 hover:border-accent/50 transition-all"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <service.icon className="h-7 w-7 text-accent" />
                </div>
                <div>
                  <span className="text-sm font-medium text-accent">{service.number}</span>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mt-1">
                    {service.title}
                  </h3>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {service.description}
              </p>
              <ul className="space-y-3 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button asChild variant="ghost" className="group/btn p-0 h-auto text-accent hover:text-accent hover:bg-transparent">
                <Link href="#contacto">
                  Solicitar información
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
