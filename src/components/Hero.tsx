"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();

  // Moves the spotlight. Writes CSS variables directly so React never re-renders on mouse move.
  useEffect(() => {
    const s = section.current;
    const n = name.current;
    if (!s || !n) return;

    const place = (x: number, y: number) => {
      const sb = s.getBoundingClientRect();
      const nb = n.getBoundingClientRect();
      s.style.setProperty("--sx", `${x - sb.left}px`);
      s.style.setProperty("--sy", `${y - sb.top}px`);
      n.style.setProperty("--mx", `${x - nb.left}px`);
      n.style.setProperty("--my", `${y - nb.top}px`);
    };

    const nb = n.getBoundingClientRect();
    place(nb.left + nb.width * 0.3, nb.top + nb.height * 0.45);
    if (reduce) return;

    // Until the pointer moves, the light drifts across the name on its own (also covers touch screens).
    let raf = 0;
    let t = 0;
    let pointerSeen = false;
    const drift = () => {
      if (pointerSeen) return;
      t += 0.012;
      const b = n.getBoundingClientRect();
      place(
        b.left + b.width * (0.4 + 0.35 * Math.sin(t)),
        b.top + b.height * (0.5 + 0.25 * Math.cos(t * 1.3)),
      );
      raf = requestAnimationFrame(drift);
    };
    raf = requestAnimationFrame(drift);

    const onMove = (e: PointerEvent) => {
      pointerSeen = true;
      cancelAnimationFrame(raf);
      place(e.clientX, e.clientY);
    };
    s.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      s.removeEventListener("pointermove", onMove);
    };
  }, [reduce]);

  return (
    <section
      id="top"
      ref={section}
      className="hero-glow relative flex min-h-svh items-center overflow-hidden px-6 pt-24 pb-16"
    >
      <motion.div
        className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.5fr_1fr]"
        initial={reduce ? false : "hidden"}
        animate="show"
        transition={{ staggerChildren: 0.14 }}
      >
        <div>
          <motion.h1
            ref={name}
            variants={item}
            className="relative text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.92] font-extrabold tracking-[-0.035em]"
          >
            <span className="name-base block">
              <span className="block">Suchitra</span>
              <span className="block">Pattanayak</span>
            </span>
            <span aria-hidden className="name-lit pointer-events-none absolute inset-0 block">
              <span className="block">Suchitra</span>
              <span className="block">Pattanayak</span>
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-8 max-w-xl text-xl leading-relaxed text-muted">
            {site.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#projects"
              className="rounded-full bg-violet px-6 py-3 font-semibold text-ink shadow-[0_0_28px_rgba(143,123,255,0.55)] transition hover:bg-[#a597ff] hover:shadow-[0_0_40px_rgba(143,123,255,0.8)]"
            >
              See my projects
            </a>
            <a href={`mailto:${site.email}`} className="text-text underline decoration-line decoration-2 underline-offset-8 hover:decoration-violet">
              Email me
            </a>
            <a href={site.linkedin} className="text-text underline decoration-line decoration-2 underline-offset-8 hover:decoration-violet">
              LinkedIn
            </a>
            <a href={site.github} className="text-text underline decoration-line decoration-2 underline-offset-8 hover:decoration-violet">
              GitHub
            </a>
          </motion.div>
        </div>

        <motion.div variants={item} className="justify-self-center md:justify-self-end">
          <Image
            src="/suchitra.webp"
            alt="Portrait of Suchitra Pattanayak"
            width={900}
            height={1079}
            priority
            sizes="(min-width: 768px) 380px, 70vw"
            className="photo-glow w-[min(70vw,380px)] rounded-[2rem] object-cover"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
