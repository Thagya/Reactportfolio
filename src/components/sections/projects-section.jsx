"use client"

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"
import { Github, Calendar } from "lucide-react"

const projects = [
  {
    title: "Eco-Friendly-Product-Store Website",
    description:
      "A full-stack web application that helps users log, categorize, and select items and add  items to the cart and purchase them.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    github: "https://github.com/Thagya/Eco-Friendly-Product-Store.git",
    date: "Aug 2025 – Present",
    status: "In Development",
  },
  {
    title: "Expense Tracker Website",
    description:
      "A full-stack web application that helps users log, categorize, and visualize expenses to better manage personal finances.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    github: "https://github.com/Thagya/Expense-Tracker-.git",
    date: "May 2025 – Present",
    status: "In Development",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Designed and developed a modern, mobile-responsive website to showcase academic background, technical projects, and skills.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Thagya/portfolio.git",
    date: "May 2025",
    status: "Completed",
  },
  {
    title: "Habit Tracker App",
    description:
      "A productivity mobile app that allows users to set daily or weekly goals, monitor progress, and build consistent habits.",
    tech: ["React Native", "TypeScript"],
    github: "https://github.com/Thagya/my-habits.git",
    date: "May 2025",
    status: "Completed",
  },
  {
    title: "To-Do Mobile App",
    description:
      "A clean and functional mobile app for organizing daily tasks with the ability to add, mark complete, update, and delete items.",
    tech: ["React Native", "TypeScript"],
    github: "https://github.com/Thagya/Todo-App-SE-2021-062.git",
    date: "April 2025",
    status: "Completed",
  },
  {
    title: "Fuel Management System",
    description:
      "Collaborated on a cross-platform fuel tracking and quota management system with secure log-in, station dashboard, and notifications.",
    tech: ["React.js", "React Native", "Spring Boot", "JWT", "MySQL"],
    github: "https://github.com/lakshitha779988/Fuel-Management-System.git",
    date: "Dec 2024 – Feb 2025",
    status: "Completed",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of projects showcasing my skills in full-stack development, mobile applications, and modern web technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="card-3d group hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <Badge
                    variant={project.status === "Completed" ? "primary" : "secondary"}
                  >
                    {project.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <Calendar className="h-4 w-4" />
                  {project.date}
                </div>
              </CardHeader>

              <CardContent className="space-y-4 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Code button */}
                <div className="mt-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="flex items-center w-full justify-center">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
