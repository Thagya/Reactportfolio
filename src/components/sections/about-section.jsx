"use client"

import { Card, CardContent } from "../ui/card"

import { Badge } from "../ui/badge"
import { GraduationCap, MapPin, Phone, Mail, Award } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A passionate developer with curiosity for emerging technologies and a drive to create meaningful solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Personal Info */}
          <div className="space-y-6">
            <Card className="card-3d">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-primary">Personal Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-secondary" />
                    <span>Kelaniya, Gampaha, Sri Lanka</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-secondary" />
                    <span>+94 76 187 8664</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-secondary" />
                    <span>kavindithagya21@gmail.com</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-3d">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-primary">Languages</h3>
                <div className="flex gap-2">
                  <Badge variant="secondary">Sinhala (Native)</Badge>
                  <Badge variant="secondary">English (Fluent)</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Education & Achievements */}
          <div className="space-y-6">
            <Card className="card-3d">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-primary flex items-center gap-2">
                  <GraduationCap className="h-5 w-5" />
                  Education
                </h3>
                <div className="space-y-4">
                  <div className="border-l-2 border-primary/30 pl-4">
                    <h4 className="font-semibold">BSc. (Hons) in Software Engineering</h4>
                    <p className="text-secondary">University of Kelaniya</p>
                    <p className="text-sm text-muted-foreground">2023 – Present | GPA: 3.22/4.00</p>
                    <div className="mt-2">
                      <p className="text-sm font-medium">Specializations:</p>
                      <ul className="text-sm text-muted-foreground list-disc list-inside">
                        <li>Data Science and Machine Learning</li>
                        <li>Net-Centric Web Application Development</li>
                        <li>Mobile Computing Applications</li>
                      </ul>
                    </div>
                  </div>

                  <div className="border-l-2 border-secondary/30 pl-4">
                    <h4 className="font-semibold">G.C.E. Advanced Level</h4>
                    <p className="text-secondary">Kathaluwa Central College, Galle</p>
                    <p className="text-sm text-muted-foreground">2018 – 2021</p>
                    <p className="text-sm">Physical Science Stream: A, B, B | Z-Score: 1.52</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-3d">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-primary flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Achievements & Activities
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium">Top 10 - Paramount 3.0 Mathematics Competition</p>
                      <p className="text-sm text-muted-foreground">Mathematics Department, University of Kelaniya</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium">Executive Board Member</p>
                      <p className="text-sm text-muted-foreground">
                        Software Engineering Student Association (2024 - Present)
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
