import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ShoppingCart, CheckCircle, Smartphone, FileText, Shield } from "lucide-react"
import Link from "next/link"

export default function ComoUsarPage() {
  const steps = [
    {
      number: 1,
      icon: ShoppingCart,
      title: "Ative no checkout",
      description:
        'Ao comprar seu ingresso em eventos parceiros, marque a opção "Ativar BB Rolê Seguro". O valor é bem acessível e vai direto na sua compra.',
      details: [
        "O preço varia de R$ 3,20 a R$ 6,00 dependendo do evento",
        "Não precisa cadastro extra, vai junto com o ingresso",
        "Pagamento único, sem mensalidade ou renovação automática",
      ],
    },
    {
      number: 2,
      icon: CheckCircle,
      title: "Faça check-in no evento",
      description:
        "Na entrada do evento, apresente o QR Code do seu ingresso. A cobertura é ativada automaticamente quando você entra.",
      details: [
        "Não esqueça de fazer check-in - sem ele, a cobertura não ativa",
        "O sistema confirma sua localização no perímetro do evento",
        "Você recebe uma notificação confirmando que está protegido",
      ],
    },
    {
      number: 3,
      icon: Smartphone,
      title: "Em caso de incidente, siga o guia",
      description:
        "Se algo acontecer, acesse imediatamente o Assistente Rolê Seguro. Ele vai te guiar em cada passo do processo.",
      details: [
        "Bloqueie o aparelho pelo Buscar Meu Dispositivo",
        "Entre em contato com seu banco para bloquear cartões",
        "Registre um BO digital pela Delegacia Eletrônica",
        "O assistente te ajuda com tudo isso em tempo real",
      ],
    },
    {
      number: 4,
      icon: FileText,
      title: "Envie as evidências e aguarde",
      description:
        "Depois de seguir o passo a passo, envie todas as evidências através do formulário de sinistro. Nossa equipe analisa em até 48h.",
      details: [
        "Print do bloqueio do aparelho",
        "Protocolo do Celular Seguro (operadora)",
        "Número do Boletim de Ocorrência",
        "Relato detalhado do que aconteceu",
        "Fotos ou vídeos que ajudem (se tiver)",
      ],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-4">Guia Passo a Passo</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Como usar o Rolê Seguro</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              É simples e rápido. Veja como funciona do início ao fim.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto space-y-12">
            {steps.map((step, index) => (
              <Card key={step.number} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                    <div className="md:col-span-3 bg-gradient-to-br from-primary/10 to-accent/10 p-8 flex flex-col items-center justify-center text-center">
                      <div className="h-20 w-20 rounded-full bg-primary flex items-center justify-center mb-4">
                        <step.icon className="h-10 w-10 text-primary-foreground" />
                      </div>
                      <div className="text-6xl font-bold text-primary/20">{step.number}</div>
                    </div>
                    <div className="md:col-span-9 p-8">
                      <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">{step.description}</p>
                      <ul className="space-y-2">
                        {step.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                              <CheckCircle className="h-4 w-4 text-accent" />
                            </div>
                            <span className="text-sm">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <Card className="max-w-3xl mx-auto border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
              <CardContent className="p-8 text-center space-y-6">
                <Shield className="h-16 w-16 text-primary mx-auto" />
                <h2 className="text-2xl font-bold">Dica importante</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Quanto mais rápido você agir após o incidente, maiores as chances de recuperar suas informações e
                  evitar prejuízos. O Assistente Rolê Seguro está disponível 24/7 para te guiar em cada passo.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg">
                    <Link href="/role-seguro/assistente">Acessar Assistente IA</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/role-seguro/sinistro">Abrir Sinistro</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
