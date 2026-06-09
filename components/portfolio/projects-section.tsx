"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Code2, Database, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Alimas Restaurant",
    description:
      "A beautiful and fully responsive restaurant website showcasing the restaurant's menu, services, and contact information. Built with pure HTML and CSS, featuring smooth scrolling, modern design, and an interactive contact form.",
    tech: "HTML & CSS",
    icon: Code2,
    color: "from-red-600 to-red-700",
    features: ["Responsive Design", "Smooth Animations", "Contact Form", "Menu Gallery"],
    demoLink: "/alimas-restaurant.html",
  },
];

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-secondary/10 to-background pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Projects
          </h2>
          <p className="text-3xl md:text-4xl font-bold">
            Featured <span className="gradient-text">Work</span>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-6 max-w-2xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="glass rounded-2xl overflow-hidden h-full flex flex-col hover:glow transition-all duration-300">
                {/* Project header/image area */}
                <div
                  className={`relative h-48 bg-gradient-to-br ${project.color} p-6 flex items-center justify-center`}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-20 h-20 rounded-2xl bg-background/20 backdrop-blur-sm flex items-center justify-center"
                  >
                    <project.icon className="w-10 h-10 text-primary-foreground" />
                  </motion.div>

                  {/* Tech badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-background/20 backdrop-blur-sm text-xs font-medium text-primary-foreground">
                    {project.tech}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 text-xs rounded-md bg-secondary text-muted-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-primary/30 hover:bg-primary/10"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90"
                      onClick={() => window.open(project.demoLink, "_blank")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
