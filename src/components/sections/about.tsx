"use client";

import { Reveal } from "@/components/animations/reveal";
import { WordsPullUpMultiStyle } from "@/components/animations/words-pull-up";
import { AnimatedParagraph } from "@/components/animations/animated-text";

export function About() {
  return (
    <section
      id="nosotros"
      className="bg-ink px-4 py-24 sm:px-6 sm:py-32 md:py-40"
    >
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-electric sm:text-xs">
            Quiénes Somos
          </span>
        </Reveal>

        <h2 className="mx-auto mt-6 max-w-4xl font-display text-3xl leading-[1.1] tracking-tight text-paper sm:text-4xl md:text-6xl lg:text-7xl">
          <WordsPullUpMultiStyle
            segments={[
              { text: "Somos PixLab,", className: "font-semibold" },
              {
                text: "un equipo de jóvenes apasionados",
                className: "font-accent italic font-normal text-electric-soft",
              },
              {
                text: "por la tecnología, la innovación y la transformación digital.",
                className: "font-semibold",
              },
            ]}
          />
        </h2>

        <div className="mx-auto mt-12 max-w-3xl space-y-6 sm:mt-16">
          <AnimatedParagraph
            text="Impulsados por nuestro interés en ayudar a emprendedores y pequeñas empresas a crecer, creamos PixLab con el objetivo de acercar soluciones tecnológicas accesibles y eficientes a quienes buscan potenciar su negocio."
            className="text-sm leading-relaxed text-mist sm:text-base md:text-lg"
          />
          <AnimatedParagraph
            text="A través de herramientas digitales, sitios web y soluciones personalizadas, ayudamos a nuestros clientes a optimizar su trabajo, mejorar su productividad y enfocarse en lo que realmente importa: hacer crecer su negocio."
            className="text-sm leading-relaxed text-mist sm:text-base md:text-lg"
          />
        </div>
      </div>
    </section>
  );
}
