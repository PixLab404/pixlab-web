"use client";

import { Reveal } from "@/components/animations/reveal";
import { WordsPullUp } from "@/components/animations/words-pull-up";

const COLS = 12;
const ROWS = 5;
const CELLS = Array.from({ length: COLS * ROWS });

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-charcoal px-4 py-24 sm:px-6 sm:py-32 md:py-40"
    >
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.12]" />

      {/* Animated tech grid */}
      <div
        className="pointer-events-none absolute inset-0 grid opacity-40"
        style={{
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
        }}
      >
        {CELLS.map((_, i) => (
          <div
            key={i}
            className="animate-grid-pulse border border-electric/[0.06]"
            style={{
              animationDuration: `${3 + ((i * 7) % 5)}s`,
              animationDelay: `${(i % COLS) * 0.15 + (i % 3) * 0.4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-electric sm:text-xs">
            Portfolio
          </span>
        </Reveal>

        <h2 className="mt-4 font-display font-semibold leading-[0.95] tracking-tight text-paper">
          <WordsPullUp
            text="Proyectos"
            className="justify-center text-5xl sm:text-6xl md:text-8xl"
          />
        </h2>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-4">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-electric" />
            </span>
            <p className="text-base font-medium text-paper sm:text-lg">
              Estamos construyendo nuestro portfolio.
            </p>
            <p className="text-sm leading-relaxed text-mist sm:text-base">
              Próximamente compartiremos algunos de los proyectos que
              ayudaron a transformar negocios mediante soluciones digitales.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
