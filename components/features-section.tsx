import { Card, CardContent } from "@/components/ui/card"
import { Shield, MapPin, Zap, Users } from "lucide-react"
import Image from "next/image"

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Survival Comunitario
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            En un principio será Survival comunitario con protecciones, regiones, warps y tpas, y mucho más.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="bg-card border-border hover:border-primary transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-card-foreground">Protecciones</h3>
              <p className="text-muted-foreground">Sistema avanzado de protección para tu base</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:border-primary transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-card-foreground">Regiones & Warps</h3>
              <p className="text-muted-foreground">Viaja rápidamente por todo el mundo</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:border-primary transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-card-foreground">TPAs</h3>
              <p className="text-muted-foreground">Teletransporte entre jugadores</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:border-primary transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-card-foreground">Comunidad</h3>
              <p className="text-muted-foreground">Una comunidad activa y amigable</p>
            </CardContent>
          </Card>
        </div>

        {/* Gallery */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="relative h-64 rounded-xl overflow-hidden group">
            <Image
              src="/images/hytale-1.jpg"
              alt="Hytale Screenshot 1"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div className="relative h-64 rounded-xl overflow-hidden group">
            <Image
              src="/images/hytale-2.jpg"
              alt="Hytale Screenshot 2"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div className="relative h-64 rounded-xl overflow-hidden group">
            <Image
              src="/images/hytale-3.jpg"
              alt="Hytale Screenshot 3"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
