import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, XCircle } from "lucide-react"

export default function ExclusoesPage() {
  const exclusions = [
    {
      title: "Fora do horário do evento",
      description:
        "A cobertura só vale durante o evento + 60 minutos após o término oficial. Incidentes fora desse período não são cobertos.",
      examples: [
        "Roubo no trajeto de ida para o evento",
        "Furto no dia seguinte ao evento",
        "Perda do aparelho em casa após o evento",
      ],
    },
    {
      title: "Fora do perímetro do evento",
      description: "A cobertura é válida apenas dentro da área oficial do evento e em um raio de até 500m da entrada.",
      examples: [
        "Roubo no estacionamento distante",
        "Furto em estabelecimento fora do perímetro",
        "Incidente em transporte público longe do local",
      ],
    },
    {
      title: "Perda acidental sem roubo",
      description:
        "Cobrimos apenas roubo ou furto qualificado. Perda por descuido, esquecimento ou extravio não estão cobertos.",
      examples: [
        "Celular esquecido no banheiro",
        "Aparelho que caiu do bolso",
        "Celular perdido sem testemunhas ou evidências de crime",
      ],
    },
    {
      title: "Danos por uso indevido",
      description: "Não cobrimos danos causados ao aparelho por mau uso, queda acidental ou problemas técnicos.",
      examples: [
        "Tela quebrada por queda",
        "Celular molhado por líquido derramado",
        "Defeito de fábrica ou bateria",
        "Danos por tentativa de conserto próprio",
      ],
    },
    {
      title: "Ausência de check-in",
      description:
        "Se você não fez check-in na entrada do evento, a cobertura não é ativada e nenhum sinistro será coberto.",
      examples: [
        "Comprou o ingresso mas não foi ao evento",
        "Entrou sem validar o QR Code",
        "Check-in feito após o incidente",
      ],
    },
    {
      title: "Documentação incompleta",
      description: "Sinistros sem as evidências obrigatórias não podem ser analisados e serão recusados.",
      examples: [
        "Sem Boletim de Ocorrência",
        "Sem print do bloqueio do aparelho",
        "Sem protocolo da operadora",
        "Relato inconsistente ou sem detalhes",
      ],
    },
    {
      title: "Fraude ou má-fé",
      description:
        "Qualquer tentativa de fraude, informação falsa ou simulação de sinistro resulta em negação e possível ação legal.",
      examples: [
        "Declaração falsa sobre o incidente",
        "Celular vendido e reportado como roubado",
        "Manipulação de evidências",
        "Roubo simulado",
      ],
    },
    {
      title: "Acessórios e conteúdo",
      description: "Cobrimos apenas o aparelho celular. Acessórios, conteúdo digital e apps pagos não estão incluídos.",
      examples: [
        "Capinha, fones de ouvido, carregador",
        "Apps, jogos ou assinaturas digitais",
        "Fotos e vídeos armazenados",
        "Cartões de memória",
      ],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-destructive/10 to-muted py-16">
          <div className="container mx-auto px-4 text-center">
            <Badge variant="destructive" className="mb-4">
              Exclusões de Cobertura
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">O que NÃO cobre</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              É importante conhecer as limitações do seguro para evitar surpresas
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <Card className="max-w-4xl mx-auto mb-12 border-l-4 border-l-destructive">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="h-6 w-6 text-destructive shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Leia com atenção</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    O BB Rolê Seguro foi criado para proteger você especificamente durante eventos. Por isso, existem
                    situações que não estão cobertas. Entender essas exclusões ajuda você a usar o seguro corretamente e
                    evitar decepções.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="max-w-4xl mx-auto space-y-6">
            {exclusions.map((exclusion, index) => (
              <Card key={index} className="border-l-4 border-l-muted">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                      <XCircle className="h-6 w-6 text-destructive" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">{exclusion.title}</h3>
                      <p className="text-sm text-muted-foreground">{exclusion.description}</p>
                    </div>
                  </div>
                  <div className="ml-14 bg-muted/50 rounded-lg p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-2">Exemplos do que NÃO é coberto:</p>
                    <ul className="space-y-1.5">
                      {exclusion.examples.map((example, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <span className="text-destructive mt-1">×</span>
                          <span>{example}</span>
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
            <Card className="max-w-3xl mx-auto border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
              <CardContent className="p-8 text-center space-y-4">
                <h3 className="text-xl font-bold">Dúvidas sobre cobertura?</h3>
                <p className="text-muted-foreground">
                  Se você não tem certeza se uma situação está coberta ou não, pergunte ao nosso Assistente IA. Ele pode
                  te ajudar a entender melhor as regras do seguro.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                  <a
                    href="/role-seguro/assistente"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                  >
                    Perguntar ao Assistente
                  </a>
                  <a
                    href="/role-seguro/cobertura"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-border bg-background font-medium hover:bg-muted transition-colors"
                  >
                    Ver o que está coberto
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
