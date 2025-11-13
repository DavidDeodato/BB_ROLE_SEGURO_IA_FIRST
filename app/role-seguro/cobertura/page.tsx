import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Smartphone, CreditCard, Headphones, Heart, Clock, MapPin, DollarSign } from "lucide-react"

export default function CoberturaPage() {
  const coverages = [
    {
      icon: Smartphone,
      title: "Roubo ou furto do celular",
      description: "Cobertura para perda do aparelho por roubo ou furto qualificado durante o evento.",
      details: [
        "Válido apenas dentro do perímetro do evento",
        "Cobertura estendida por 60 minutos após o término",
        "É necessário apresentar Boletim de Ocorrência",
        "Indenização de até R$ 5.000 conforme avaliação",
      ],
    },
    {
      icon: CreditCard,
      title: "Transações financeiras sob coação",
      description: "Proteção contra PIX, transferências e compras realizadas sob ameaça.",
      details: [
        "Cobertura de até R$ 3.000 por incidente",
        "Válido para transações feitas durante o período de cobertura",
        "Necessário comprovar que foi sob coação (BO)",
        "Análise em conjunto com instituição financeira",
      ],
    },
    {
      icon: Headphones,
      title: "Assistência digital completa",
      description: "Suporte especializado para bloqueio de apps, contas e dispositivos.",
      details: [
        "Assistente IA disponível 24/7",
        "Guia passo a passo para bloqueios",
        "Orientação sobre procedimentos legais",
        "Suporte técnico para recuperação de acesso",
      ],
    },
    {
      icon: Heart,
      title: "Suporte psicológico",
      description: "Atendimento especializado para lidar com o trauma pós-incidente.",
      details: [
        "Até 3 sessões com psicólogo especializado",
        "Agendamento facilitado via plataforma",
        "Atendimento presencial ou online",
        "Sem custo adicional para o segurado",
      ],
    },
  ]

  const conditions = [
    {
      icon: Clock,
      title: "Período de cobertura",
      content:
        "A cobertura inicia no momento do check-in e termina 60 minutos após o horário oficial de encerramento do evento.",
    },
    {
      icon: MapPin,
      title: "Área de cobertura",
      content:
        "Válido apenas dentro do perímetro oficial do evento e em um raio de até 500 metros da entrada principal.",
    },
    {
      icon: DollarSign,
      title: "Limites de indenização",
      content:
        "Aparelho: até R$ 5.000 | Transações financeiras: até R$ 3.000 | Valores sujeitos a análise e comprovação.",
    },
    {
      icon: Shield,
      title: "Franquia",
      content:
        "Não há franquia. Em caso de sinistro aprovado, você recebe 100% do valor coberto, respeitando os limites da apólice.",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-4">Detalhes da Cobertura</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">O que está coberto</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Proteção completa para você curtir seu evento com tranquilidade
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Coberturas incluídas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              {coverages.map((coverage, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <coverage.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl mb-2">{coverage.title}</CardTitle>
                        <p className="text-sm text-muted-foreground font-normal">{coverage.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {coverage.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          <span className="text-muted-foreground">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            <h2 className="text-3xl font-bold mb-8 text-center">Condições e limites</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {conditions.map((condition, index) => (
                <Card key={index} className="border-2 border-muted">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
                        <condition.icon className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{condition.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{condition.content}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <Card className="max-w-3xl mx-auto border-l-4 border-l-accent">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Shield className="h-6 w-6 text-accent" />
                  Importante saber
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>✓ A cobertura é individual e intransferível, vinculada ao CPF do comprador do ingresso.</p>
                  <p>✓ Para acionar o seguro, é obrigatório ter feito o check-in no evento.</p>
                  <p>✓ Todas as evidências devem ser enviadas em até 48 horas após o incidente.</p>
                  <p>✓ A análise do sinistro leva até 48 horas úteis após o envio completo da documentação.</p>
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
