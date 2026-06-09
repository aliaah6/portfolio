"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Lightbulb, Users, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Tech Enthusiast",
    description: "Passionate about exploring new technologies and frameworks",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinker",
    description: "Finding innovative solutions to complex problems",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Collaborating effectively in group projects and environments",
  },
  {
    icon: Sparkles,
    title: "Quick Learner",
    description: "Rapidly adapting to new concepts and technologies",
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            About Me
          </h2>
          <p className="text-3xl md:text-4xl font-bold">
            Get to know <span className="gradient-text">me better</span>
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-6 md:p-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I am a passionate{" "}
                <span className="text-foreground font-medium">
                  Third Year Diploma Computer Science student
                </span>{" "}
                with a strong interest in software development and modern
                technologies. I enjoy learning new programming concepts,
                building applications, and continuously improving my technical
                skills.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Alongside technology, I love playing{" "}
                <span className="text-foreground font-medium">badminton</span>{" "}
                and expressing creativity through{" "}
                <span className="text-foreground font-medium">painting</span>.
                My goal is to become a skilled software developer who creates
                impactful applications.
              </p>

              {/* Highlights grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-primary/10">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
