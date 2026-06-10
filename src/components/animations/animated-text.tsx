"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedWord({ word, progress, range }: AnimatedWordProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{" "}
    </>
  );
}

interface AnimatedParagraphProps {
  text: string;
  className?: string;
}

/**
 * Reveals each word's opacity progressively as the element scrolls
 * through the viewport, creating a "spotlight reading" effect.
 */
export function AnimatedParagraph({ text, className }: AnimatedParagraphProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.4"],
  });

  const words = text.split(" ");
  const total = words.length;

  return (
    <p ref={ref} className={cn(className)}>
      {words.map((word, i) => {
        const wordProgress = i / total;
        const range: [number, number] = [
          Math.max(wordProgress - 0.1, 0),
          wordProgress + 0.1,
        ];
        return (
          <AnimatedWord
            key={i}
            word={word}
            progress={scrollYProgress}
            range={range}
          />
        );
      })}
    </p>
  );
}
