import Link from "next/link"
import { Shield, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">BB Rolê Seguro</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Proteção inteligente para o seu rolê. Microseguro contextual integrado aos seus eventos favoritos.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Produto</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/role-seguro" className="text-muted-foreground hover:text-foreground transition-colors">
                  Como funciona
                </Link>
              </li>
              <li>
                <Link
                  href="/role-seguro/cobertura"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Cobertura
                </Link>
              </li>
              <li>
                <Link
                  href="/role-seguro/exclusoes"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Exclusões
                </Link>
              </li>
              <li>
                <Link
                  href="/role-seguro/politica"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Ajuda</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/role-seguro/faq" className="text-muted-foreground hover:text-foreground transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/role-seguro/assistente"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Assistente IA
                </Link>
              </li>
              <li>
                <Link
                  href="/role-seguro/sinistro"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Abrir Sinistro
                </Link>
              </li>
              <li>
                <Link
                  href="/role-seguro/como-usar"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Guia de Uso
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                contato@roleseguro.com.br
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                0800 123 4567
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                São Paulo, SP
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2025 BB Rolê Seguro. Todos os direitos reservados.</p>
          <p className="mt-2">Um produto Banco do Brasil em parceria com seguradoras licenciadas SUSEP.</p>
        </div>
      </div>
    </footer>
  )
}
