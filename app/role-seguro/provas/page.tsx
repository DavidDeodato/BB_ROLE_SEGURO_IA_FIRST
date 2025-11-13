import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertCircle } from "lucide-react"

export default function ProvasPage() {
  const evidences = [
    {
      title: "Print do bloqueio do aparelho",
      required: true,
      description:
        'Captura de tela mostrando que você bloqueou o celular através do "Buscar Meu Dispositivo" (Android) ou "Buscar" (iOS).',
      tips: [
        "Faça o bloqueio imediatamente após o roubo",
        "Tire print da tela de confirmação",
        "Deve mostrar data, hora e modelo do aparelho",
        "Pode ser acessado de outro celular ou computador",
      ],
    },
    {
      title: "Protocolo do Celular Seguro",
      required: true,
      description: "Número de protocolo gerado ao solicitar o bloqueio do IMEI junto à sua operadora de telefonia.",
      tips: [
        "Ligue para sua operadora imediatamente",
        "Solicite o bloqueio do chip e do IMEI",
        "Anote o número do protocolo",
        "Peça confirmação por e-mail",
      ],
    },
    {
      title: "Boletim de Ocorrência",
      required: true,
      description: "BO registrado na Delegacia Eletrônica ou presencial, relatando o roubo ou furto do aparelho.",
      tips: [
        "Pode ser feito online pela Delegacia Eletrônica",
        "Faça em até 24 horas após o incidente",
        "Inclua todos os detalhes: local, horário, como aconteceu",
        "Anote o número do BO",
      ],
    },
    {
      title: "Relato detalhado do ocorrido",
      required: true,
      description:
        "Descrição completa de como, quando e onde o incidente aconteceu, incluindo o máximo de detalhes possível.",
      tips: [
        "Seja específico sobre horário e local",
        "Descreva características dos envolvidos (se viu)",
        "Mencione se havia testemunhas",
        "Explique o que estava fazendo no momento",
        "Relate se houve ameaça ou violência",
      ],
    },
    {
      title: "Comprovante de propriedade",
      required: false,
      description:
        "Nota fiscal, fotos antigas com o aparelho, caixa do produto ou qualquer comprovação de que o celular era seu.",
      tips: [
        "Nota fiscal é ideal, mas não obrigatória",
        "Fotos suas com o celular também servem",
        "Prints de conversas mostrando o número",
        "Cadastro do aparelho em conta cloud",
      ],
    },
    {
      title: "Fotos ou vídeos do local",
      required: false,
      description: "Se possível, registros do local onde ocorreu o incidente, câmeras de segurança próximas, etc.",
      tips: [
        "Tire fotos do local logo após o ocorrido",
        "Identifique câmeras de segurança próximas",
        "Se houver vídeo do incidente, é ainda melhor",
        "Qualquer evidência visual ajuda",
      ],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-4">Checklist de Evidências</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Provas necessárias</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Documentos e evidências que você precisa reunir para abrir um sinistro
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <Card className="max-w-4xl mx-auto mb-12 border-l-4 border-l-primary">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="h-6 w-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Por que preciso de evidências?</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    As evidências são essenciais para comprovar que o incidente realmente aconteceu e que você seguiu os
                    procedimentos corretos. Quanto mais completa a documentação, mais rápida será a análise do seu
                    sinistro. Itens marcados como "obrigatórios" são essenciais - sem eles, o sinistro não pode ser
                    processado.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="max-w-4xl mx-auto space-y-6">
            {evidences.map((evidence, index) => (
              <Card
                key={index}
                className={evidence.required ? "border-l-4 border-l-primary" : "border-l-4 border-l-muted"}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${
                        evidence.required ? "bg-primary/10" : "bg-muted"
                      }`}
                    >
                      <CheckCircle
                        className={`h-6 w-6 ${evidence.required ? "text-primary" : "text-muted-foreground"}`}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-bold text-lg">{evidence.title}</h3>
                        <Badge variant={evidence.required ? "default" : "secondary"} className="text-xs">
                          {evidence.required ? "Obrigatório" : "Opcional"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{evidence.description}</p>
                    </div>
                  </div>
                  <div className="ml-14 bg-muted/50 rounded-lg p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-2">Dicas importantes:</p>
                    <ul className="space-y-1.5">
                      {evidence.tips.map((tip, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <Card className="max-w-3xl mx-auto border-2 border-accent/30 bg-gradient-to-br from-accent/10 to-background">
              <CardContent className="p-8 space-y-4">
                <h3 className="text-xl font-bold text-center">Prazo para envio</h3>
                <p className="text-muted-foreground text-center">
                  Todas as evidências devem ser enviadas em até <strong>48 horas</strong> após o incidente. Após esse
                  prazo, o sinistro pode não ser aceito para análise.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                  <a
                    href="/role-seguro/sinistro"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                  >
                    Abrir Sinistro Agora
                  </a>
                  <a
                    href="/role-seguro/assistente"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-border bg-background font-medium hover:bg-muted transition-colors"
                  >
                    Tirar Dúvidas no Assistente
                  </a>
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
