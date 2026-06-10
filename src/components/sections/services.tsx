"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { WordsPullUp } from "@/components/animations/words-pull-up";
import { services, type Service } from "@/data/site";
import { cn } from "@/lib/utils";

function ServiceImage({ service }: { service: Service }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-paper/10 bg-charcoal sm:aspect-[16/10] md:aspect-[4/5]"
    >
      <motion.div style={{ y }} className="absolute inset-0 h-[120%] w-full">
        <Image
          src={service.image}
          alt={service.name}
          fill
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
    </div>
  );
}

function ServiceRow({ service, index }: { service: Service; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-6 lg:gap-12">
      <div
        className={cn(
          "md:col-span-5",
          reversed ? "md:order-2" : "md:order-1"
        )}
      >
        <Reveal>
          <span className="font-display text-sm text-electric">
            {service.number}
          </span>
          <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-paper sm:text-3xl md:text-4xl lg:text-5xl">
            {service.name}
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-mist sm:text-base">
            {service.description}
          </p>
          <a
            href="#contacto"
            className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-paper transition-colors hover:text-electric-soft"
          >
            Solicitar este servicio
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </Reveal>
      </div>

      <div
        className={cn(
          "md:col-span-7",
          reversed ? "md:order-1" : "md:order-2"
        )}
      >
        <Reveal delay={0.1}>
          <ServiceImage service={service} />
        </Reveal>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="servicios" className="bg-ink px-4 py-24 sm:px-6 sm:py-32 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 md:mb-24">
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-electric sm:text-xs">
            Lo que hacemos
          </span>
          <h2 className="mt-4 font-display font-semibold leading-[0.95] tracking-tight text-paper">
            <WordsPullUp
              text="Nuestros Servicios"
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl"
            />
          </h2>
        </div>

        {/* Desktop / tablet: editorial alternating rows */}
        <div className="hidden flex-col gap-24 md:flex md:gap-32 lg:gap-40">
          {services.map((service, index) => (
            <ServiceRow key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Mobile: touch slider */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex w-[85vw] shrink-0 snap-center flex-col gap-4"
            >
              <ServiceImage service={service} />
              <span className="font-display text-sm text-electric">
                {service.number}
              </span>
              <h3 className="font-display text-2xl font-semibold leading-tight text-paper">
                {service.name}
              </h3>
              <p className="text-sm leading-relaxed text-mist">
                {service.description}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-mist md:hidden">
          Desliza para ver más servicios →
        </p>
      </div>
    </section>
  );
}
