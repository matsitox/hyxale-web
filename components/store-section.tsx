import { Card, CardContent } from "@/components/ui/card"
import { ShoppingBag } from "lucide-react"

export function StoreSection() {
  return (
    <section id="store" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-card-foreground">Tienda</h2>
              <p className="text-xl text-muted-foreground mb-6">Próximamente disponible en la web</p>
              <div className="inline-block bg-primary/10 text-primary px-6 py-2 rounded-full font-semibold">
                Próximamente
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
