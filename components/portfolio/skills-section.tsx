"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code,
  Database,
  Smartphone,
  Brain,
  Users,
  MessageSquare,
  Lightbulb,
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    color: "from-primary to-primary/50",
    skills: [
      { name: "C", level: 85 },
      { name: "C++", level: 80 },
    ],
  },
  {
    title: "Frontend Development",
    icon: Smartphone,
    color: "from-accent to-accent/50",
    skills: [{ name: "React Native", level: 75 }],
  },
  {
    title: "Backend & Database",
    icon: Database,
    color: "from-chart-3 to-chart-3/50",
    skills: [{ name: "Supabase", level: 70 }],
  },
];

const softSkills = [
  { name: "Problem Solving", icon: Brain, description: "Analytical thinking and creative solutions" },
  { name: "Team Collaboration", icon: Users, description: "Effective teamwork and communication" },
  { name: "Communication", icon: MessageSquare, description: "Clear and concise expression" },
  { name: "Creative Thinking", icon: Lightbulb, description: "Innovative approach to challenges" },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-sm text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            My Skills
          </h2>
          <p className="text-3xl md:text-4xl font-bold">
            Technical <span className="gradient-text">Expertise</span>
          </p>
        </motion.div>

        {/* Technical Skills */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.15 }}
              whileHover={{ y: -5 }}
              className="glass rounded-2xl p-6 hover:glow transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}
                >
                  <category.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground">{category.title}</h3>
              </div>

              {category.skills.map((skill, skillIndex) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={categoryIndex * 0.15 + skillIndex * 0.1 + 0.3}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mb-8"
        >
          <h3 className="text-2xl font-bold mb-2">Professional Skills</h3>
          <p className="text-muted-foreground">Beyond coding abilities</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {softSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass rounded-xl p-5 text-center group hover:glow-accent transition-all duration-300"
            >
              <motion.div
                className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center group-hover:from-accent/40 group-hover:to-primary/40 transition-colors"
                whileHover={{ rotate: 10 }}
              >
                <skill.icon className="w-7 h-7 text-accent" />
              </motion.div>
              <h4 className="font-semibold text-foreground mb-2">{skill.name}</h4>
              <p className="text-sm text-muted-foreground">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
