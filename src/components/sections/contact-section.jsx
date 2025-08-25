"use client"

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "kavindithagya21@gmail.com",
    href: "mailto:kavindithagya21@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+94 76 187 8664",
    href: "tel:+94761878664",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kelaniya, Gampaha, Sri Lanka",
    href: "#",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/thagya",
    href: "https://github.com/thagya",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/thagya",
    href: "https://linkedin.com/in/thagya",
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Let's Connect - Left Side */}
          <Card className="card-3d">
            <CardHeader>
              <CardTitle className="text-primary">Let's Connect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon
                return (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{info.label}</p>
                      {info.href !== "#" ? (
                        <a
                          href={info.href}
                          className="text-muted-foreground hover:text-primary transition-colors"
                          target={info.href.startsWith("http") ? "_blank" : undefined}
                          rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          {/* References - Right Side */}
          <Card className="card-3d">
            <CardHeader>
              <CardTitle className="text-primary">References</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-l-2 border-primary/30 pl-4">
                <h4 className="font-semibold">Dr. Nalin Warnajith</h4>
                <p className="text-sm text-muted-foreground">
                  Head / Senior Lecturer, Software Engineering Teaching Unit
                </p>
                <p className="text-sm text-muted-foreground">University of Kelaniya</p>
                <p className="text-sm">nwarnajith@kln.ac.lk | +94 717 570140</p>
              </div>

              <div className="border-l-2 border-secondary/30 pl-4">
                <h4 className="font-semibold">Dr. (Mrs.) I. U. Hewapathirana</h4>
                <p className="text-sm text-muted-foreground">Senior Lecturer, Software Engineering Teaching Unit</p>
                <p className="text-sm text-muted-foreground">University of Kelaniya</p>
                <p className="text-sm">ihewapathirana@kln.ac.lk | +94 777 329626</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}