import { Building2, Handshake, Target, TrendingUp } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Misión",
    description: "Ofrecer soluciones integrales que conecten a nuestros clientes con las mejores oportunidades de negocio y experiencias de viaje.",
  },
  {
    icon: TrendingUp,
    title: "Visión",
    description: "Ser la integradora líder en el sureste mexicano, reconocida por la excelencia y confiabilidad de nuestros servicios.",
  },
  {
    icon: Handshake,
    title: "Valores",
    description: "Integridad, profesionalismo, compromiso con el cliente y mejora continua en cada servicio que brindamos.",
  },
  {
    icon: Building2,
    title: "Experiencia",
    description: "Equipo profesional con amplio conocimiento del mercado local y nacional para garantizar resultados óptimos.",
  },
]

export function AboutSection() {
  return (
    <section id="nosotros" className="py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-medium tracking-widest text-accent uppercase mb-4">
            Quiénes Somos
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground text-balance">
            Integrando soluciones, generando confianza
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            LUVIDINE es una empresa mexicana comprometida con brindar servicios empresariales 
            de alta calidad. Nos especializamos en la integración de bienes y servicios, 
            ofreciendo soluciones personalizadas que impulsan el éxito de nuestros clientes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div
              key={value.title}
              className="group p-6 bg-background border border-border rounded-lg hover:border-accent/50 transition-colors"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <value.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                {value.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
