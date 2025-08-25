"use client"

import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border py-8 mt-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Thagya Kavindi. All rights reserved.</p>
        
        <div className="flex gap-6">
          <a href="https://github.com/thagya" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition">
            <Github className="h-5 w-5" />
          </a>
          <a href="https://linkedin.com/in/thagya" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="mailto:kavindithagya21@gmail.com" className="text-muted-foreground hover:text-primary transition">
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
