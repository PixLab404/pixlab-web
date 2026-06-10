"use client";

import { motion } from "framer-motion";
import { WordsPullUp } from "@/components/animations/words-pull-up";
import { technologies } from "@/data/site";
import { techIconMap } from "@/components/icons/tech-icons";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Technologies() {
  return (
    <section
      id="tecnologias"
      className="bg-ink px-4 py-24 sm:px-6 sm:py-32 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-3xl md:mb-24">
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-electric sm:text-xs">
            Stack
          </span>
          <h2 className="mt-4 font-display font-semibold leading-[1.05] tracking-tight text-paper">
            <WordsPullUp
              text="Tecnología moderna, resultados excepcionales"
              className="text-3xl sm:text-4xl md:text-6xl"
            />
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
          {technologies.map((tech, i) => {
            const Icon = techIconMap[tech.icon];
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.5,
                  delay: (i % 6) * 0.06,
                  ease: EASE,
                }}
                className="group relative flex aspect-square flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-paper/10 bg-charcoal/60 transition-colors duration-300 hover:border-electric/40"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(120px_circle_at_center,_rgba(59,130,246,0.25),_transparent_70%)]" />
                {Icon && (
                  <Icon
                    size={36}
                    className="relative text-mist transition-all duration-300 group-hover:scale-110 group-hover:text-electric-soft sm:size-10"
                  />
                )}
                <span className="relative text-[10px] font-medium text-mist transition-colors duration-300 group-hover:text-paper sm:text-xs">
                  {tech.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
