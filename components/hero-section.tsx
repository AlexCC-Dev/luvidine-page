import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="absolute inset-0 bg-secondary/50" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
              Integradora de Bienes y Servicios
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-tight text-balance">
              Soluciones integrales para tu negocio
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
              En LUVIDINE conectamos oportunidades con resultados. Servicios profesionales 
              de agencia de viajes y comercialización que impulsan tu crecimiento.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="group">
                <Link href="#servicios">
                  Conoce nuestros servicios
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#contacto">Contáctanos</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/10 rounded-full blur-3xl" />
              <Image
                src="/images/integradora-20de-20bienes-20y-20servicios-20luvidine.png"
                alt="LUVIDINE Logo"
                width={400}
                height={400}
                className="relative object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
