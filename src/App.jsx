"use client"

import { ThemeProvider } from "./components/ui/theme-provider"
import { Navigation } from "./components/navigation"
import { HeroSection } from "./components/sections/hero-section"
import { AboutSection } from "./components/sections/about-section"
import { ProjectsSection } from "./components/sections/projects-section"
import { SkillsSection } from "./components/sections/skills-section"
import { ExperienceSection } from "./components/sections/experience-section"
import { ContactSection } from "./components/sections/contact-section"
import { Footer } from "./components/footer"
import { FloatingElements } from "./components/3d/floating-elements"

export default function App() {
  return (
    <ThemeProvider>
      <div className="bg-background text-foreground min-h-screen">
        <Navigation />
        <FloatingElements />
        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
