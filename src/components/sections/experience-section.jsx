"use client"

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Badge } from "../ui/badge"
import { Briefcase, Calendar, MapPin } from "lucide-react"

const experiences = [
  {
    title: "Accountant",
    company: "Sathna Academy",
    location: "Habaraduwa, Galle",
    period: "Feb 2022 – Feb 2023",
    type: "Full-time",
    responsibilities: [
      "Maintained comprehensive financial records, including invoices, receipts, and payments",
      "Assisted in preparing monthly financial reports and budgeting processes",
      "Ensured accuracy and compliance in all financial documentation",
      "Supported administrative tasks related to financial management",
    ],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional experience that has shaped my understanding of business operations and attention to detail.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((experience, index) => (
            <Card key={index} className="card-3d">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-primary">
                      <Briefcase className="h-5 w-5" />
                      {experience.title}
                    </CardTitle>
                    <p className="text-lg font-semibold text-secondary mt-1">{experience.company}</p>
                  </div>
                  <div className="flex flex-col md:items-end gap-2">
                    <Badge variant="primary">{experience.type}</Badge>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {experience.period}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {experience.location}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground mb-3">Key Responsibilities:</h4>
                  <ul className="space-y-2">
                    {experience.responsibilities.map((responsibility, respIndex) => (
                      <li key={respIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
