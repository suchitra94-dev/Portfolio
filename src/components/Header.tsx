"use client";

import { motion, useScroll, useSpring } from "framer-motion";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Career", "#career"],
  ["Contact", "#contact"],
];

export function Header() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink/80 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <a href="#top" className="font-display text-lg font-bold whitespace-nowrap">
          Suchitra P.
        </a>
        <ul className="flex gap-4 text-[0.95rem] text-muted sm:gap-7">
          {links.map(([label, href]) => (
            <li key={href} className={label === "Skills" || label === "About" ? "hidden sm:block" : ""}>
              <a href={href} className="transition-colors hover:text-text">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {/* Reading progress: a glowing line that fills as you scroll. */}
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-violet to-pink shadow-[0_0_12px_var(--color-violet)]"
      />
    </header>
  );
}
