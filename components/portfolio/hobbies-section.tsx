"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const hobbies = [
  {
    title: "Badminton",
    emoji: "🏸",
    description:
      "Passionate about sports and maintaining an active lifestyle through badminton. It helps me stay focused and energetic.",
    color: "from-chart-3 to-chart-3/30",
    bgPattern: "badminton",
    facts: ["Great stress reliever", "Improves reflexes", "Team & solo play"],
  },
  {
    title: "Painting",
    emoji: "🎨",
    description:
      "Enjoy creating artwork and expressing creativity through colors and design. Art helps me think differently and approach problems creatively.",
    color: "from-accent to-accent/30",
    bgPattern: "art",
    facts: ["Boosts creativity", "Relaxing activity", "Self-expression"],
  },
];

export function HobbiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="hobbies" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/4 w-1/3 h-1/2 bg-gradient-to-l from-accent/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Beyond Coding
          </h2>
          <p className="text-3xl md:text-4xl font-bold">
            My <span className="gradient-text">Hobbies</span>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className="glass rounded-2xl overflow-hidden hover:glow-accent transition-all duration-500">
                {/* Header with gradient */}
                <div
                  className={`relative h-40 bg-gradient-to-br ${hobby.color} p-6 overflow-hidden`}
                >
                  {/* Floating shapes */}
                  <motion.div
                    className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-background/10"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-background/10"
                    animate={{ scale: [1.2, 1, 1.2] }}
                    transition={{ duration: 5, repeat: Infinity }}
                  />

                  {/* Main emoji */}
                  <motion.div
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-7xl opacity-80"
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    {hobby.emoji}
                  </motion.div>

                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-primary-foreground mb-2">
                      {hobby.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {hobby.description}
                  </p>

                  {/* Facts */}
                  <div className="flex flex-wrap gap-2">
                    {hobby.facts.map((fact, fIndex) => (
                      <motion.span
                        key={fact}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: index * 0.2 + fIndex * 0.1 + 0.4 }}
                        className="px-3 py-1 text-sm rounded-full bg-secondary/50 text-muted-foreground"
                      >
                        {fact}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fun fact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground italic">
            {"\"Hobbies help me maintain a healthy work-life balance and bring fresh perspectives to problem-solving.\""}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
