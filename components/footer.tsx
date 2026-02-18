import Image from "next/image"
import Link from "next/link"

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Quiénes Somos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#contacto", label: "Contacto" },
]

const legalLinks = [
  { href: "#aviso-privacidad", label: "Aviso de Privacidad" },
  { href: "#terminos", label: "Términos y Condiciones" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="aviso-privacidad" className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="/images/integradora-20de-20bienes-20y-20servicios-20luvidine.png"
                alt="LUVIDINE Logo"
                width={50}
                height={50}
                className="object-contain invert"
              />
              <div>
                <span className="font-serif text-xl font-semibold">LUVIDINE</span>
                <p className="text-xs text-primary-foreground/70">Integradora de Bienes y Servicios</p>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed max-w-md">
              Empresa mexicana dedicada a la integración de bienes y servicios, 
              ofreciendo soluciones profesionales en agencia de viajes y 
              comercialización por comisión y consignación.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navegación</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="font-semibold mb-2 text-sm">Contacto</h4>
              <p className="text-sm text-primary-foreground/70">
                contacto@luvidine.com<br />
                +52 (998) 123 4567
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              © {currentYear} LUVIDINE. Todos los derechos reservados.
            </p>
            <p className="text-xs text-primary-foreground/50">
              Cancún, Quintana Roo, México
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
