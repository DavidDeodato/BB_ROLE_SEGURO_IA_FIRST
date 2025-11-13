"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, FileText, Clock, Mail } from "lucide-react"
import Link from "next/link"

export default function SinistroSuccessPage() {
  const [protocolNumber] = useState(() => {
    const timestamp = Date.now()
    return `RS${timestamp.toString().slice(-8)}`
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
        <Card className="max-w-2xl w-full">
          <CardContent className="p-8 md:p-12 text-center space-y-6">
            <div className="flex justify-center">
              <CheckCircle className="h-20 w-20 text-primary animate-in zoom-in" />
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold">Sinistro enviado com sucesso!</h1>
              <p className="text-muted-foreground text-lg">Sua solicitação foi recebida e está em análise</p>
            </div>

            <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-accent/10">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <FileText className="h-8 w-8 text-primary" />
                  <div className="text-left">
                    <p className="text-sm text-muted-foreground">Número do protocolo</p>
                    <p className="text-2xl font-bold text-primary">{protocolNumber}</p>
                  </div>
                </div>

                <div className="p-4 bg-background/60 rounded-lg space-y-3 text-sm text-left">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Prazo de análise</p>
                      <p className="text-muted-foreground">Até 48 horas úteis</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Acompanhamento</p>
                      <p className="text-muted-foreground">Você receberá atualizações por e-mail</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3 pt-4">
              <p className="text-sm text-muted-foreground">
                Guarde o número do protocolo. Nossa equipe entrará em contato caso precise de mais informações.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild variant="outline" className="flex-1 bg-transparent">
                  <Link href="/app">Ver eventos</Link>
                </Button>
                <Button asChild className="flex-1">
                  <Link href="/role-seguro/assistente">Falar com o Assistente</Link>
                </Button>
              </div>
            </div>

            <div className="pt-6 border-t">
              <h3 className="font-semibold mb-3">Próximos passos</h3>
              <ul className="text-sm text-muted-foreground space-y-2 text-left max-w-md mx-auto">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">1.</span>
                  <span>Aguarde a análise do nosso time (até 48h úteis)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">2.</span>
                  <span>Se precisarmos de mais informações, entraremos em contato</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">3.</span>
                  <span>Você receberá o resultado da análise por e-mail</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">4.</span>
                  <span>Se aprovado, o valor será depositado em até 5 dias úteis</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
