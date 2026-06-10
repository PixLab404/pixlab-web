"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const wordVariants: Variants = {
  hidden: { y: "100%", opacity: 0 },
  visible: (i: number) => ({
    y: "0%",
    opacity: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

interface WordsPullUpProps {
  text: string;
  className?: string;
  /** Adds a small superscript asterisk after the final character */
  showAsterisk?: boolean;
  /** Override the stagger start delay */
  delayOffset?: number;
}

export function WordsPullUp({
  text,
  className,
  showAsterisk = false,
  delayOffset = 0,
}: WordsPullUpProps) {
  const words = text.split(" ");

  return (
    <span className={cn("inline-flex flex-wrap", className)}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="overflow-hidden pb-[0.1em] mr-[0.25em] last:mr-0">
          <motion.span
            className="relative inline-block"
            custom={i + delayOffset}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10% 0px" }}
            variants={wordVariants}
          >
            {word}
            {showAsterisk && i === words.length - 1 && (
              <span className="absolute top-[0.1em] -right-[0.5em] text-[0.35em] text-electric">
                *
              </span>
            )}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
}

export function WordsPullUpMultiStyle({
  segments,
  className,
}: WordsPullUpMultiStyleProps) {
  const words = segments.flatMap((segment, segIndex) =>
    segment.text
      .split(" ")
      .map((word, i) => ({ word, className: segment.className, key: `${segIndex}-${i}` }))
  );

  return (
    <span className={cn("inline-flex flex-wrap justify-center", className)}>
      {words.map(({ word, className: wordClassName, key }, currentIndex) => (
        <span
          key={key}
          className="overflow-hidden pb-[0.15em] mr-[0.25em]"
        >
          <motion.span
            className={cn("inline-block", wordClassName)}
            custom={currentIndex}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10% 0px" }}
            variants={wordVariants}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
