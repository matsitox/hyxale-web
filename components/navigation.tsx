"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Image
              src="/images/letras-photoroom.png"
              alt="Hyxale Logo"
              width={160}
              height={50}
              className="object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("features")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Características
            </button>
            <button
              onClick={() => scrollToSection("store")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Tienda
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Proyectos
            </button>
            <Button asChild className="bg-primary hover:bg-primary/90">
              <a href="https://discord.gg/qSTeGtJuGq" target="_blank" rel="noopener noreferrer">
                Discord
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-4">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("features")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors"
            >
              Características
            </button>
            <button
              onClick={() => scrollToSection("store")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors"
            >
              Tienda
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors"
            >
              Proyectos
            </button>
            <Button asChild className="w-full bg-primary hover:bg-primary/90">
              <a href="https://discord.gg/qSTeGtJuGq" target="_blank" rel="noopener noreferrer">
                Discord
              </a>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
