import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Timeline } from "@/components/Timeline";
import { about, learning, projects, site, skills } from "@/data/site";

const statusText = { live: "Live", building: "In progress", planned: "Coming soon" } as const;

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="max-w-3xl text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] font-bold tracking-[-0.02em]">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-violet focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />

        <section id="about" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-28">
          <Heading>Six years of building interfaces that hold up at scale.</Heading>
          <div className="mt-10 max-w-2xl space-y-5 text-lg text-muted">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-28">
          <Heading>What I work with</Heading>
          <dl className="mt-12 grid gap-x-16 gap-y-12 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="text-xl font-bold text-text">{s.group}</dt>
                <dd className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <span key={i} className="rounded-full border border-line px-3.5 py-1.5 text-[0.95rem] text-muted">
                      {i}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="projects" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-28">
          <Heading>Projects I&apos;m building in public</Heading>
          <ul className="mt-12 border-t border-line">
            {projects.map((p) => {
              const inner = (
                <div className="grid gap-3 px-2 py-8 transition-colors group-hover:bg-surface sm:grid-cols-[1.2fr_2fr_auto] sm:items-baseline sm:gap-10 sm:px-5">
                  <h3 className="text-2xl font-bold transition-colors group-hover:text-violet">{p.name}</h3>
                  <div>
                    <p className="text-muted">{p.summary}</p>
                    <p className="mt-3 text-[0.95rem] text-text/80">{p.stack.join(", ")}</p>
                  </div>
                  <p className={p.status === "live" ? "font-semibold text-pink" : "text-muted"}>
                    {statusText[p.status]}
                  </p>
                </div>
              );
              return (
                <li key={p.name} className="group border-b border-line">
                  {p.url ? (
                    <a href={p.url} className="block">
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section id="career" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-28">
          <Heading>Where I&apos;ve worked</Heading>
          <div className="mt-14">
            <Timeline />
          </div>
          <ul className="mt-16 max-w-2xl space-y-2 text-muted">
            {learning.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>

        <section id="contact" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-28">
          <Heading>Open to senior frontend roles at product companies.</Heading>
          <p className="mt-6 max-w-xl text-lg text-muted">
            The quickest way to reach me is email.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={`mailto:${site.email}`}
              className="rounded-full bg-violet px-6 py-3 font-semibold text-ink shadow-[0_0_28px_rgba(143,123,255,0.55)] transition hover:bg-[#a597ff]"
            >
              Email {site.email}
            </a>
            <a href={site.linkedin} className="underline decoration-line decoration-2 underline-offset-8 hover:decoration-violet">
              LinkedIn
            </a>
            <a href={site.github} className="underline decoration-line decoration-2 underline-offset-8 hover:decoration-violet">
              GitHub
            </a>
          </div>
        </section>
      </main>
      <footer className="mx-auto max-w-6xl px-6 pt-8 pb-16 text-sm text-muted">
        Built with Next.js, TypeScript, Tailwind CSS and Framer Motion. {site.location}.
      </footer>
    </>
  );
}
