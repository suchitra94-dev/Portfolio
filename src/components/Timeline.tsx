"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { career } from "@/data/site";

// The line draws itself as the section scrolls into view, so scroll position shows how far along the career is.
export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });

  return (
    <ol ref={ref} className="relative ml-2 space-y-12 pl-10">
      <span aria-hidden className="absolute top-2 bottom-2 left-0 w-px bg-line" />
      <motion.span
        aria-hidden
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
        className="absolute top-2 bottom-2 left-0 w-px origin-top bg-gradient-to-b from-violet to-pink shadow-[0_0_10px_var(--color-violet)]"
      />
      {career.map((c) => (
        <li key={c.role + c.period} className="relative">
          <span
            aria-hidden
            className="absolute top-2 -left-[2.7rem] h-3 w-3 rounded-full bg-violet shadow-[0_0_14px_var(--color-violet)]"
          />
          <h3 className="text-2xl font-bold">
            {c.role}, {c.org}
          </h3>
          <p className="mt-1 text-muted">{c.period}</p>
          <p className="mt-3 max-w-xl">{c.note}</p>
        </li>
      ))}
    </ol>
  );
}
