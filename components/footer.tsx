import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Image
              src="/images/letras-photoroom.png"
              alt="Hyxale Logo"
              width={140}
              height={44}
              className="object-contain"
            />
            <p className="text-sm text-muted-foreground">Un proyecto de Exilon</p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-muted-foreground">© 2026 Hyxale. Todos los derechos reservados.</p>
            <p className="text-sm text-muted-foreground mt-1">
              IP: <code className="text-primary font-mono">hyxale.com</code>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
