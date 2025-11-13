"use client"

import type React from "react"

import { useState, use } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { events } from "@/lib/data"
import { Shield, Check, Info, Calendar, MapPin, Smartphone, MessageCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { notFound } from "next/navigation"

export default function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const event = events.find((e) => e.id === id)
  const router = useRouter()

  const [insuranceEnabled, setInsuranceEnabled] = useState(false)
  const [phoneValue, setPhoneValue] = useState<string>("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  })

  if (!event) {
    notFound()
  }

  const calculateInsurancePrice = (value: string): number => {
    const numValue = Number.parseFloat(value)
    if (!numValue || numValue <= 0) return 0

    // Insurance is 1% of phone value with min R$3.20 and max R$15
    const calculated = numValue * 0.01
    return Math.max(3.2, Math.min(15, calculated))
  }

  const insurancePrice = phoneValue ? calculateInsurancePrice(phoneValue) : 0
  const total = event.price + (insuranceEnabled && phoneValue ? insurancePrice : 0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sessionStorage.setItem("insuranceEnabled", String(insuranceEnabled && phoneValue))
    sessionStorage.setItem("eventName", event.name)
    sessionStorage.setItem("phoneValue", phoneValue)
    router.push("/app/checkout/success")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-6 sm:py-8 lg:py-12">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Finalizar compra</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              <Card className="border-2">
                <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6 pt-4 sm:pt-6">
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Calendar className="h-5 w-5 text-primary" />
                    Resumo do evento
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 px-4 sm:px-6 pb-4 sm:pb-6">
                  <div>
                    <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3 text-balance">{event.name}</h3>
                    <div className="flex flex-col gap-2.5 text-sm">
                      <div className="flex items-center gap-2.5 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm text-muted-foreground">Valor do ingresso</span>
                      <span className="text-xl sm:text-2xl font-bold">R$ {event.price.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6">
                  <CardTitle className="text-lg sm:text-xl">Seus dados</CardTitle>
                </CardHeader>
                <CardContent className="px-4 sm:px-6 pb-4 sm:pb-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-sm sm:text-base">
                        Nome completo
                      </Label>
                      <Input
                        id="name"
                        placeholder="Seu nome"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="mt-1.5 h-11 sm:h-10 text-base"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-sm sm:text-base">
                        E-mail
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="mt-1.5 h-11 sm:h-10 text-base"
                      />
                    </div>
                  </form>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/40 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 shadow-lg">
                <CardHeader className="pb-3 px-4 sm:px-6 pt-4 sm:pt-6">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 bg-primary/10 rounded-xl">
                      <Shield className="h-7 w-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="mb-2 text-xl">Este evento aceita BB Rolê Seguro</CardTitle>
                      <p className="text-sm text-muted-foreground font-normal leading-relaxed">
                        Proteja seu celular contra roubo e transações fraudulentas durante todo o evento + 60 min após o
                        término.
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 sm:space-y-5 px-4 sm:px-6 pb-4 sm:pb-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                    <div className="flex items-center gap-2.5 p-3 sm:p-4 bg-background/80 rounded-lg border">
                      <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                      <span className="text-sm font-medium">Roubo do celular</span>
                    </div>
                    <div className="flex items-center gap-2.5 p-3 sm:p-4 bg-background/80 rounded-lg border">
                      <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                      <span className="text-sm font-medium">Transações sob coação</span>
                    </div>
                    <div className="flex items-center gap-2.5 p-3 sm:p-4 bg-background/80 rounded-lg border">
                      <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                      <span className="text-sm font-medium">Assistência digital</span>
                    </div>
                    <div className="flex items-center gap-2.5 p-3 sm:p-4 bg-background/80 rounded-lg border">
                      <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                      <span className="text-sm font-medium">Suporte especializado</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Button
                      type="button"
                      variant={insuranceEnabled ? "default" : "outline"}
                      size="lg"
                      className="w-full h-auto py-3.5 sm:py-4 text-base"
                      onClick={() => setInsuranceEnabled(!insuranceEnabled)}
                    >
                      <Shield className="h-5 w-5 mr-2" />
                      {insuranceEnabled ? "Seguro adicionado ✓" : "Adicionar proteção ao meu celular"}
                    </Button>

                    {insuranceEnabled && (
                      <div className="space-y-4 animate-in fade-in slide-in-from-top-3 duration-300">
                        <div className="p-3 sm:p-4 bg-primary/10 rounded-xl border border-primary/20">
                          <Label
                            htmlFor="phoneValue"
                            className="text-base font-semibold flex items-center gap-2 mb-2 sm:mb-3"
                          >
                            <Smartphone className="h-5 w-5 text-primary" />
                            Qual o valor do seu celular?
                          </Label>
                          <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                            O valor da proteção é calculado em 1% do valor do aparelho (mín. R$3,20 | máx. R$15,00)
                          </p>
                          <div className="flex gap-2 sm:gap-3">
                            <div className="flex-1">
                              <Input
                                id="phoneValue"
                                type="number"
                                placeholder="Ex: 2500"
                                value={phoneValue}
                                onChange={(e) => setPhoneValue(e.target.value)}
                                min="0"
                                step="100"
                                className="h-11 sm:h-12 text-base"
                                required={insuranceEnabled}
                              />
                            </div>
                            {phoneValue && Number.parseFloat(phoneValue) > 0 && (
                              <div className="flex items-center px-3 sm:px-4 bg-accent/20 rounded-lg border border-accent/30 animate-in fade-in slide-in-from-right-2">
                                <div className="text-center">
                                  <div className="text-xs text-muted-foreground">Proteção</div>
                                  <div className="text-base sm:text-lg font-bold text-accent whitespace-nowrap">
                                    R$ {insurancePrice.toFixed(2)}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {phoneValue && Number.parseFloat(phoneValue) > 0 && (
                          <div className="p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20 animate-in fade-in slide-in-from-top-2">
                            <div className="flex items-start gap-3">
                              <Check className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                              <div>
                                <p className="text-sm font-semibold mb-1">Proteção ativada! Fica tranquilo 😎</p>
                                <p className="text-xs text-muted-foreground">
                                  Sua cobertura começa no check-in e vai até 60 min após o evento acabar.
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button asChild variant="outline" size="sm" className="flex-1 bg-background/50 h-10 text-sm">
                      <Link href="/role-seguro">
                        <Info className="h-4 w-4 mr-2" />
                        Saiba mais sobre o seguro
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="flex-1 bg-background/50 h-10 text-sm">
                      <Link href="/role-seguro/assistente">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Falar com o assistente
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="lg:sticky lg:top-20 border-2 shadow-lg">
                <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6 pt-4 sm:pt-6">
                  <CardTitle className="text-lg sm:text-xl">Resumo do pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 sm:space-y-5 px-4 sm:px-6 pb-4 sm:pb-6">
                  <div className="space-y-3 pb-4 border-b">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Ingresso</span>
                      <span className="font-semibold">R$ {event.price.toFixed(2)}</span>
                    </div>
                    {insuranceEnabled && phoneValue && Number.parseFloat(phoneValue) > 0 && (
                      <div className="flex justify-between items-center text-accent animate-in fade-in slide-in-from-top-2">
                        <span className="text-sm flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          BB Rolê Seguro
                        </span>
                        <span className="font-semibold">R$ {insurancePrice.toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-base sm:text-lg">Total</span>
                    <span className="text-2xl sm:text-3xl font-bold text-primary">R$ {total.toFixed(2)}</span>
                  </div>
                  <Button
                    onClick={handleSubmit}
                    size="lg"
                    className="w-full h-12 sm:h-12 text-base"
                    disabled={!formData.name || !formData.email || (insuranceEnabled && !phoneValue)}
                  >
                    Finalizar compra
                  </Button>
                  {insuranceEnabled && phoneValue && Number.parseFloat(phoneValue) > 0 && (
                    <Badge className="w-full justify-center py-2.5 gap-2 animate-in fade-in" variant="secondary">
                      <Shield className="h-4 w-4" />
                      Protegido pelo BB Rolê Seguro
                    </Badge>
                  )}

                  <div className="pt-4 border-t">
                    <p className="text-xs text-muted-foreground text-center leading-relaxed">
                      Ao finalizar, você concorda com nossos termos e condições de uso
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
