import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import Image from "next/image"

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
            <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              Otros Proyectos
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Descubre nuestros otros servidores en desarrollo
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-card border-border overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-64 md:h-auto">
                <Image src="/images/exilon-2.png" alt="Exilon MC" fill className="object-cover" />
              </div>
              <CardContent className="p-8 flex flex-col justify-center">
                <div className="mb-4">
                  <div className="inline-block bg-secondary/10 text-secondary px-4 py-1 rounded-full text-sm font-semibold mb-4">
                    En Desarrollo
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-card-foreground">Exilon MC</h3>
                <p className="text-lg text-muted-foreground mb-2">Minecraft RPG Server</p>
                <p className="text-muted-foreground mb-6">
                  Un servidor RPG único con misiones, dungeons y un sistema de progresión personalizado.
                </p>
                <Button
                  asChild
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground w-full sm:w-auto"
                >
                  <a href="https://discord.gg/gfjZ38Ya" target="_blank" rel="noopener noreferrer">
                    Ver Más Información
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </CardContent>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
