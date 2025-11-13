import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { events, getInsurancePrice } from "@/lib/data"
import { Calendar, MapPin, Shield, Clock, Users, Info } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = events.find((e) => e.id === id)

  if (!event) {
    notFound()
  }

  const insurancePrice = getInsurancePrice(event.riskLevel)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="relative h-[250px] sm:h-[350px] lg:h-[400px] w-full">
          <Image src={event.image || "/placeholder.svg"} alt={event.name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="container mx-auto px-4 -mt-12 sm:-mt-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2">
              <Card className="p-4 sm:p-6 md:p-8">
                <Badge className="mb-3 sm:mb-4">{event.category}</Badge>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-balance leading-tight">
                  {event.name}
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>Abertura: 18h</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Users className="h-5 w-5 text-primary" />
                    <span>Todos os públicos</span>
                  </div>
                </div>

                <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Sobre o evento</h2>
                <p className="text-muted-foreground leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                  {event.description}
                </p>

                <div className="prose prose-sm max-w-none">
                  <h3 className="text-base sm:text-lg font-semibold mb-2">Informações importantes</h3>
                  <ul className="text-muted-foreground space-y-1 text-sm">
                    <li>Entrada permitida apenas com ingresso válido</li>
                    <li>Menores de 18 anos devem estar acompanhados</li>
                    <li>Não é permitido entrar com alimentos e bebidas</li>
                    <li>O evento pode ser cancelado em caso de força maior</li>
                  </ul>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="p-4 sm:p-6 lg:sticky lg:top-20 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/10">
                <div className="flex items-center gap-2 sm:gap-3 mb-4 p-2.5 sm:p-3 bg-primary/10 rounded-lg">
                  <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-primary shrink-0" />
                  <div>
                    <p className="text-xs sm:text-sm font-medium">Este evento aceita</p>
                    <p className="text-sm sm:text-base font-bold text-primary">BB Rolê Seguro</p>
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6 p-3 sm:p-4 bg-background/50 rounded-lg">
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-accent" />
                    <span>Roubo do celular</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-accent" />
                    <span>Transações sob coação</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-accent" />
                    <span>Assistência digital</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-accent" />
                    <span>Suporte especializado</span>
                  </div>
                </div>

                <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-accent/20 rounded-lg border border-accent/30">
                  <p className="text-xs text-muted-foreground mb-1 sm:mb-2">Proteção por apenas</p>
                  <p className="text-xl sm:text-2xl font-bold text-accent">R$ {insurancePrice.toFixed(2)}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-baseline gap-2 justify-between">
                    <span className="text-sm text-muted-foreground">Ingresso</span>
                    <span className="text-lg sm:text-xl font-bold">
                      {event.price > 0 ? `R$ ${event.price.toFixed(2)}` : "Gratuito"}
                    </span>
                  </div>

                  <Button asChild size="lg" className="w-full h-12 sm:h-auto text-base">
                    <Link href={`/app/checkout/${event.id}`}>Comprar ingresso</Link>
                  </Button>

                  <Button asChild variant="outline" size="sm" className="w-full bg-transparent h-10 sm:h-auto text-sm">
                    <Link href="/role-seguro">
                      <Info className="h-4 w-4 mr-2" />
                      Saiba mais sobre o Rolê Seguro
                    </Link>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
