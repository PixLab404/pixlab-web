"use client";

import { MessageCircle, Clock, ArrowUpRight } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { Reveal } from "@/components/animations/reveal";
import { WordsPullUp } from "@/components/animations/words-pull-up";
import { siteConfig } from "@/data/site";

export function Contact() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-ink px-4 py-24 sm:px-6 sm:py-32 md:py-40"
    >
      {/* Depth gradients */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-electric/20 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[320px] w-[320px] translate-x-1/3 translate-y-1/3 rounded-full bg-electric/10 blur-[120px]" />

      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-electric sm:text-xs">
            Contacto
          </span>
        </Reveal>

        <h2 className="mt-4 font-display font-semibold leading-[1.05] tracking-tight text-paper">
          <WordsPullUp
            text="¿Listo para digitalizar tu negocio?"
            className="justify-center text-3xl sm:text-5xl md:text-6xl lg:text-7xl"
          />
        </h2>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-mist sm:text-base md:text-lg">
            Conversemos sobre tu próximo proyecto.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-4 rounded-3xl border border-paper/10 bg-paper/[0.03] p-6 backdrop-blur-xl sm:grid-cols-2 sm:p-8">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-paper/10 bg-paper/[0.04] p-5 text-left transition-all duration-300 hover:border-electric/40 hover:bg-paper/[0.07]"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-electric/15 text-electric-soft">
                  <MessageCircle size={20} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-mist">
                    WhatsApp
                  </span>
                  <span className="block text-sm font-medium text-paper sm:text-base">
                    {siteConfig.whatsapp}
                  </span>
                </span>
              </div>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-mist transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-electric-soft"
              />
            </a>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-paper/10 bg-paper/[0.04] p-5 text-left transition-all duration-300 hover:border-electric/40 hover:bg-paper/[0.07]"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-electric/15 text-electric-soft">
                  <SiInstagram size={20} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-mist">
                    Instagram
                  </span>
                  <span className="block text-sm font-medium text-paper sm:text-base">
                    {siteConfig.instagram}
                  </span>
                </span>
              </div>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-mist transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-electric-soft"
              />
            </a>

            <div className="flex items-center gap-3 rounded-2xl border border-paper/10 bg-paper/[0.02] p-5 sm:col-span-2">
              <Clock size={18} className="shrink-0 text-electric-soft" />
              <span className="text-sm text-mist">{siteConfig.schedule}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
