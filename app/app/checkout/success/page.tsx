"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, CheckCircle, Sparkles } from "lucide-react"
import Link from "next/link"
import Confetti from "react-confetti"
import { useWindowSize } from "@/hooks/use-window-size"

export default function CheckoutSuccessPage() {
  const [insuranceEnabled, setInsuranceEnabled] = useState(false)
  const [eventName, setEventName] = useState("")
  const { width, height } = useWindowSize()

  useEffect(() => {
    const insurance = sessionStorage.getItem("insuranceEnabled") === "true"
    const name = sessionStorage.getItem("eventName") || "seu evento"
    setInsuranceEnabled(insurance)
    setEventName(name)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Confetti width={width} height={height} recycle={false} numberOfPieces={500} gravity={0.3} />
      <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
        <Card className="max-w-2xl w-full">
          <CardContent className="p-8 md:p-12 text-center space-y-6">
            <div className="flex justify-center">
              <div className="relative">
                <CheckCircle className="h-20 w-20 text-primary animate-in zoom-in" />
                <Sparkles className="h-8 w-8 text-accent absolute -top-2 -right-2 animate-pulse" />
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold">Ingresso comprado!</h1>
              <p className="text-muted-foreground text-lg">Você receberá todos os detalhes por e-mail</p>
            </div>

            {insuranceEnabled && (
              <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-accent/10">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <Shield className="h-10 w-10 text-primary animate-pulse" />
                    <div className="text-left">
                      <p className="font-bold text-lg text-primary">Rolê Seguro ativado!</p>
                      <p className="text-sm text-muted-foreground">
                        Sua cobertura será ativada automaticamente no check-in
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-background/60 rounded-lg space-y-2 text-sm text-left">
                    <p className="font-medium">Sua proteção inclui:</p>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>✓ Cobertura contra roubo do celular</li>
                      <li>✓ Proteção contra transações sob coação</li>
                      <li>✓ Assistência digital completa</li>
                      <li>✓ Válida durante todo o evento + 60 min</li>
                    </ul>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Não esqueça de fazer check-in na entrada do evento para ativar sua cobertura!
                  </p>
                </CardContent>
              </Card>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button asChild variant="outline" className="flex-1 bg-transparent">
                <Link href="/app">Ver outros eventos</Link>
              </Button>
              {insuranceEnabled && (
                <Button asChild className="flex-1">
                  <Link href="/role-seguro/como-usar">
                    <Shield className="h-4 w-4 mr-2" />
                    Como usar o Rolê Seguro
                  </Link>
                </Button>
              )}
            </div>

            <p className="text-xs text-muted-foreground pt-4">
              Guarde bem o QR Code do seu ingresso. Você vai precisar dele no check-in!
            </p>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
