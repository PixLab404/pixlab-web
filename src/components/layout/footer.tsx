"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { navLinks, siteConfig } from "@/data/site";

export function Footer() {
  const lenis = useLenis();

  const handleNavigate = (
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
    <footer className="border-t border-paper/10 bg-ink px-4 py-12 sm:px-6 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <a
          href="#hero"
          onClick={(e) => handleNavigate(e, "#hero")}
          className="flex items-center gap-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-paper p-1.5">
            <Image
              src="/images/logo-pixlab.png"
              alt="PixLab"
              width={28}
              height={28}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-display text-lg font-bold text-paper">
            Pix<span className="text-electric">Lab</span>
          </span>
        </a>

        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-end">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavigate(e, link.href)}
                className="text-xs text-mist transition-colors hover:text-paper sm:text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-paper/5 pt-8 text-center md:mt-12">
        <p className="text-xs text-mist">
          © 2026 {siteConfig.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
