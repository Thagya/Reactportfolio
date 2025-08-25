"use client"

import { Suspense } from "react"
import { Button } from "../ui/button"
import { Github, Linkedin, Mail, Download } from "lucide-react"

function AnimatedText() {
  return (
    <div className="relative">
      <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent animate-pulse">
        Software Engineer Undergraduate
      </h2>
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-400/20 via-pink-500/20 to-blue-500/20 blur-sm rounded-lg animate-pulse"></div>
    </div>
  )
}

export function HeroSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-center lg:text-left space-y-8 animate-slide-in-up">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold">
              Hi, I'm <span className="gradient-text">Thagya Kavindi</span>
            </h1>
            <div className="h-20 md:h-24 flex items-center justify-center lg:justify-start">
              <AnimatedText />
            </div>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              Passionate Software Engineering undergraduate specializing in MERN Stack development. I turn ideas into
              code and build meaningful solutions that make a difference.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button onClick={scrollToContact} className="animate-glow px-6 py-3 text-lg">
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
            <Button variant="outline" className="px-6 py-3 text-lg">
              <a
                href="/files/Thagya_Kavindi_Cv.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="animate-glow px-6 py-3 text-lg"
              >
                <Download className="mr-2 h-5 w-5" />
                Download CV
              </a>
            </Button>
          </div>

          <div className="flex gap-6 justify-center lg:justify-start">
            <Button variant="outline" className="p-3">
              <a href="https://github.com/thagya" target="_blank" rel="noopener noreferrer">
                <Github className="h-6 w-6" />
              </a>
            </Button>
            <Button variant="outline" className="p-3">
              <a href="https://linkedin.com/in/thagya" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-6 w-6" />
              </a>
            </Button>
            <Button variant="outline" className="p-3">
              <a href="mailto:kavindithagya21@gmail.com">
                <Mail className="h-6 w-6" />
              </a>
            </Button>
          </div>
        </div>

        {/* Right Content - Profile Image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/20 animate-float">
              <img
                src="/images/my-img.jpg"
                alt="Thagya Kavindi"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}