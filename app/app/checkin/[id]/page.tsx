"use client"

import { use, useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { events } from "@/lib/data"
import { Shield, CheckCircle, MapPin, Clock, AlertCircle } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default function CheckinPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const event = events.find((e) => e.id === id)
  const [isChecking, setIsChecking] = useState(true)
  const [checkedIn, setCheckedIn] = useState(false)

  useEffect(() => {
    // Simulate check-in validation
    const timer = setTimeout(() => {
      setIsChecking(false)
      setCheckedIn(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!event) {
    notFound()
  }

  if (isChecking) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
          <Card className="max-w-md w-full">
            <CardContent className="p-12 text-center space-y-6">
              <div className="flex justify-center">
                <div className="relative">
                  <div className="h-20 w-20 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                  <Shield className="h-10 w-10 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Validando ingresso...</h2>
                <p className="text-muted-foreground">Aguarde enquanto confirmamos sua entrada</p>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
        <Card className="max-w-2xl w-full">
          <CardContent className="p-8 md:p-12 space-y-6">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <CheckCircle className="h-20 w-20 text-primary animate-in zoom-in" />
              </div>

              <div className="space-y-2">
                <Badge className="text-lg px-4 py-2">Check-in validado</Badge>
                <h1 className="text-3xl md:text-4xl font-bold">{event.name}</h1>
                <p className="text-muted-foreground">Aproveite o evento!</p>
              </div>
            </div>

            <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-accent/10">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <Shield className="h-12 w-12 text-primary animate-pulse" />
                  <div className="flex-1">
                    <p className="font-bold text-xl text-primary">Cobertura ativa</p>
                    <p className="text-sm text-muted-foreground">Você está protegido pelo BB Rolê Seguro</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-background/60 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-xs font-medium">Localização</span>
                    </div>
                    <p className="text-sm">Confirmada</p>
                  </div>
                  <div className="p-3 bg-background/60 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="text-xs font-medium">Cobertura até</span>
                    </div>
                    <p className="text-sm">01:00 (Evento + 60min)</p>
                  </div>
                </div>

                <div className="p-4 bg-accent/20 rounded-lg border border-accent/30">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <div className="text-sm space-y-1">
                      <p className="font-medium">Em caso de incidente:</p>
                      <p className="text-muted-foreground">
                        Acesse imediatamente o Assistente Rolê Seguro para ser guiado passo a passo. Quanto mais rápido
                        agir, melhor!
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild variant="outline" className="flex-1 bg-transparent">
                <Link href="/role-seguro/como-usar">Ver como usar o Rolê Seguro</Link>
              </Button>
              <Button asChild className="flex-1">
                <Link href="/role-seguro/assistente">
                  <Shield className="h-4 w-4 mr-2" />
                  Abrir Assistente
                </Link>
              </Button>
            </div>

            <p className="text-center text-xs text-muted-foreground pt-4">
              Você pode acessar o assistente e todas as informações do seguro a qualquer momento através do menu.
            </p>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
