import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { StoreSection } from "@/components/store-section"
import { ProjectsSection } from "@/components/projects-section"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <StoreSection />
      <ProjectsSection />
      <Footer />
    </main>
  )
}
