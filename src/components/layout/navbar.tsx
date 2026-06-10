"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { navLinks } from "@/data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  const handleNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setOpen(false);
    const target = document.querySelector(href);
    if (target instanceof HTMLElement) {
      lenis?.scrollTo(target, { offset: -20, duration: 1.4 });
    }
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="absolute top-0 left-1/2 z-50 -translate-x-1/2"
    >
      <nav className="flex items-center gap-3 sm:gap-6 md:gap-10 rounded-b-2xl md:rounded-b-3xl bg-ink/80 px-4 py-2 backdrop-blur-md sm:px-8 md:py-3">
        <a
          href="#hero"
          onClick={(e) => handleNavigate(e, "#hero")}
          className="font-display text-sm font-bold tracking-tight text-paper sm:text-base"
        >
          Pix<span className="text-electric">Lab</span>
        </a>

        <ul className="hidden items-center gap-6 md:flex md:gap-10 lg:gap-12">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavigate(e, link.href)}
                className="text-xs text-mist transition-colors duration-300 hover:text-paper md:text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
          className="text-paper md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-b-2xl bg-ink/90 px-4 backdrop-blur-md md:hidden"
          >
            {navLinks.map((link) => (
              <li key={link.href} className="border-t border-paper/10">
                <a
                  href={link.href}
                  onClick={(e) => handleNavigate(e, link.href)}
                  className="block py-3 text-center text-sm text-mist transition-colors hover:text-paper"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
