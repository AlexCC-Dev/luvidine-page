import { MapPin, Building, Globe } from "lucide-react"

export function LocationSection() {
  return (
    <section id="ubicacion" className="py-28 bg-card">
      <div className="w-full px-8 md:px-20 lg:px-32 text-center">

        {/* Header */}
        <p className="text-sm tracking-[0.3em] text-accent uppercase mb-6">
          Cobertura y Ubicación
        </p>

        <h2 className="font-serif text-4xl md:text-6xl leading-tight text-foreground max-w-5xl mx-auto">
          Estratégicamente ubicados en el Caribe Mexicano
        </h2>

        <p className="mt-8 text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
          Nuestra oficina se encuentra en Cancún, Quintana Roo, posicionados
          estratégicamente para atender las necesidades de negocios locales,
          nacionales e internacionales.
        </p>

        {/* Horizontal Info Blocks */}
        <div className="mt-20 grid md:grid-cols-3 gap-16">

          {/* Dirección */}
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
              <MapPin className="h-6 w-6 text-accent" />
            </div>

            <h3 className="font-semibold text-lg text-foreground mb-3">
              Dirección
            </h3>

            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Avenida La Luna, SM 313 MZ-34 LT-16-01,<br />
              Local 6, Colonia Álamos I,<br />
              Cancún, Municipio de Benito Juárez,<br />
              Quintana Roo, C.P. 77533
            </p>
          </div>

          {/* Horario */}
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
              <Building className="h-6 w-6 text-accent" />
            </div>

            <h3 className="font-semibold text-lg text-foreground mb-3">
              Horario de Atención
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              Lunes a Viernes: 9:00 AM - 6:00 PM<br />
              Sábados: 9:00 AM - 2:00 PM
            </p>
          </div>

          {/* Cobertura */}
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
              <Globe className="h-6 w-6 text-accent" />
            </div>

            <h3 className="font-semibold text-lg text-foreground mb-3">
              Cobertura
            </h3>

            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Atendemos clientes en todo México con presencia física
              en la Riviera Maya y el Caribe Mexicano.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
