import Link from "next/link"
import Image from "next/image"
import { Calendar, MapPin, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Event } from "@/lib/data"

export function EventCard({ event }: { event: Event }) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg flex flex-col h-full">
      <div className="relative h-48 w-full">
        <Image src={event.image || "/placeholder.svg"} alt={event.name} fill className="object-cover" />
        <Badge className="absolute top-3 right-3 bg-primary/90 backdrop-blur">{event.category}</Badge>
      </div>
      <CardContent className="p-6 flex-1 flex flex-col">
        <div className="flex items-start gap-2 mb-3">
          <Shield className="h-5 w-5 text-accent shrink-0 mt-1" />
          <Badge variant="secondary" className="text-xs">
            Rolê Seguro disponível
          </Badge>
        </div>
        <h3 className="font-bold text-lg mb-3 line-clamp-2 text-balance min-h-[3.5rem]">{event.name}</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t">
          <div className="flex items-baseline gap-2">
            {event.price > 0 ? (
              <>
                <span className="text-sm text-muted-foreground">A partir de</span>
                <span className="text-2xl font-bold text-primary">R$ {event.price.toFixed(2)}</span>
              </>
            ) : (
              <span className="text-2xl font-bold text-primary">Gratuito</span>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full" size="lg">
          <Link href={`/app/event/${event.id}`}>Ver evento</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
