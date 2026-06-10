"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLenis } from "lenis/react";
import { Navbar } from "@/components/layout/navbar";
import { WordsPullUp } from "@/components/animations/words-pull-up";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target instanceof HTMLElement) {
      lenis?.scrollTo(target, { offset: -20, duration: 1.4 });
    }
  };

  return (
    <section id="hero" ref={ref} className="h-screen p-3 sm:p-4 md:p-6">
      <div className="relative h-full w-full overflow-hidden rounded-2xl md:rounded-[2rem]">
        <motion.div
          style={{ y, scale }}
          className="absolute inset-0 h-[120%] w-full"
        >
          <Image
            src="/images/hero-bg.jpg"
            alt="Espacio de trabajo tecnológico de PixLab"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>

        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.5] mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />

        <Navbar />

        <div className="absolute inset-x-0 bottom-0 grid grid-cols-1 gap-6 p-5 sm:p-8 md:grid-cols-12 md:gap-4 md:p-12 lg:p-16">
          <div className="md:col-span-8">
            <h1 className="font-display leading-[0.85] tracking-[-0.04em] text-paper">
              <WordsPullUp
                text="PIXLAB"
                className="text-[18vw] sm:text-[16vw] md:text-[13vw] lg:text-[12vw] font-bold"
              />
            </h1>
          </div>

          <div className="flex flex-col justify-end gap-5 md:col-span-4 md:gap-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
              className="max-w-md text-sm leading-relaxed text-paper/70 sm:text-base"
            >
              Transformamos ideas en soluciones digitales.
              <br className="hidden sm:block" />
              <span className="text-paper/50">
                {" "}
                Empresa dedicada a brindar soluciones tecnológicas para
                emprendedores, profesionales y pequeñas empresas que buscan
                fortalecer su presencia digital.
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
              className="flex flex-wrap gap-3"
            >
              <a
                href="#contacto"
                onClick={(e) => handleScrollTo(e, "#contacto")}
                className="group inline-flex items-center gap-2 rounded-full bg-electric py-2.5 pl-5 pr-2.5 text-sm font-medium text-ink transition-all duration-300 hover:gap-4 sm:text-base"
              >
                Contacto
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink transition-transform duration-300 group-hover:scale-110 sm:h-9 sm:w-9">
                  <ArrowRight size={16} className="text-paper" />
                </span>
              </a>

              <a
                href="#servicios"
                onClick={(e) => handleScrollTo(e, "#servicios")}
                className="group inline-flex items-center gap-2 rounded-full border border-paper/25 py-2.5 px-5 text-sm font-medium text-paper backdrop-blur-sm transition-all duration-300 hover:border-paper/60 hover:bg-paper/5 sm:text-base"
              >
                Ver Servicios
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
