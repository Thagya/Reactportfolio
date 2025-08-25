import { HeroSection } from "./components/sections/hero-section"
import { AboutSection } from "./components/sections/about-section"
import { ProjectsSection } from "./components/sections/projects-section"
import { SkillsSection } from "./components/sections/skills-section"
import { ExperienceSection } from "./components/sections/experience-section"
import { ContactSection } from "./components/sections/contact-section"
import { Navigation } from "./components/navigation"
import { FloatingElements } from "./components/3d/floating-elements"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <Navigation />
      <FloatingElements />

      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </div>
    </main>
  )
}
