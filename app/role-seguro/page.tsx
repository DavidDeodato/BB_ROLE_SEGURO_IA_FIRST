import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, CheckCircle, Zap, Heart, MessageCircle, FileText } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function RoleSeguroPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block">
                  <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
                    <Shield className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Proteção Inteligente</span>
                  </div>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight">BB Rolê Seguro</h1>
                <p className="text-xl text-muted-foreground text-balance">
                  Proteção inteligente para o seu rolê. Cobertura por evento, ativada com 1 clique, integrada ao seu
                  ingresso.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="text-lg">
                    <Link href="/role-seguro/assistente">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Falar com o Assistente
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="text-lg bg-transparent">
                    <Link href="/app">Ver eventos</Link>
                  </Button>
                </div>
              </div>

              <div className="relative h-[400px] lg:h-[500px]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-64 h-64">
                    <Image
                      src="/images/role-seguro-logo.png"
                      alt="BB Rolê Seguro"
                      fill
                      className="object-contain animate-in zoom-in"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What is it */}
        <section className="py-20 container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">O que é o Rolê Seguro?</h2>
            <p className="text-lg text-muted-foreground text-balance">
              É um microseguro contextual que protege você e seu celular durante eventos. Diferente de um seguro
              tradicional, o Rolê Seguro é ativado por evento, tem preço acessível e cobertura específica para situações
              de shows, festas e festivais.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Como funciona?</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {[
                {
                  step: "1",
                  title: "Ative no checkout",
                  description: "Ao comprar seu ingresso, marque a opção Rolê Seguro por apenas alguns reais.",
                },
                {
                  step: "2",
                  title: "Faça check-in",
                  description: "Na entrada do evento, valide seu ingresso. A cobertura é ativada automaticamente.",
                },
                {
                  step: "3",
                  title: "Curta tranquilo",
                  description: "Aproveite o evento sabendo que está protegido contra roubo e fraudes.",
                },
                {
                  step: "4",
                  title: "Se precisar, acione",
                  description: "Em caso de incidente, use o Assistente IA para ser guiado no passo a passo.",
                },
              ].map((item) => (
                <Card key={item.step} className="relative overflow-hidden">
                  <div className="absolute top-0 right-0 text-8xl font-bold text-primary/5">{item.step}</div>
                  <CardContent className="p-6 relative z-10">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <span className="text-2xl font-bold text-primary">{item.step}</span>
                    </div>
                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Coverage */}
        <section className="py-20 container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">O que cobre?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Shield,
                title: "Roubo do celular",
                description: "Cobertura contra roubo ou furto qualificado durante o evento",
              },
              {
                icon: CheckCircle,
                title: "Transações sob coação",
                description: "Proteção contra PIX e transferências feitas sob ameaça",
              },
              {
                icon: Zap,
                title: "Assistência digital",
                description: "Guia passo a passo para bloquear apps, contas e serviços",
              },
              {
                icon: Heart,
                title: "Suporte psicológico",
                description: "Atendimento especializado pós-incidente",
              },
            ].map((item, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center space-y-4">
                  <div className="flex justify-center">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <item.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/role-seguro/cobertura">Ver detalhes da cobertura</Link>
            </Button>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container mx-auto px-4 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ficou com dúvidas?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nosso assistente IA está pronto para te ajudar com qualquer questão sobre o Rolê Seguro.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/role-seguro/assistente">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Falar com o Assistente
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/role-seguro/faq">
                  <FileText className="mr-2 h-5 w-5" />
                  Ver FAQ
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
