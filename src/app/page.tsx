const projects = [
  {
    title: "Signal Studio",
    type: "Product design",
    description:
      "A focused dashboard concept for turning scattered research notes into launch-ready product decisions.",
    tags: ["UX systems", "Research", "SaaS"],
  },
  {
    title: "Quiet Cart",
    type: "Commerce",
    description:
      "A calm checkout experience built around fewer steps, clearer totals, and confident mobile conversion.",
    tags: ["Next.js", "Frontend", "Conversion"],
  },
  {
    title: "Field Notes",
    type: "Editorial",
    description:
      "A lightweight publishing surface for essays, process notes, and visual experiments.",
    tags: ["Content", "Brand", "Static"],
  },
];

const strengths = [
  "Designing sharp first impressions for early-stage products",
  "Turning Figma systems into responsive production interfaces",
  "Building fast, low-maintenance websites that are easy to evolve",
  "Shaping product stories with clear structure and polished detail",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f1e8] text-[#171717]">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Jazz Penguin home">
          <span className="grid size-10 place-items-center rounded-full bg-[#171717] text-lg font-semibold text-[#f6f1e8]">
            JP
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.18em]">
            jazzpenguin.com
          </span>
        </a>
        <div className="hidden items-center gap-6 text-sm font-medium text-[#3d3a34] sm:flex">
          <a href="#work" className="transition hover:text-[#171717]">
            Work
          </a>
          <a href="#about" className="transition hover:text-[#171717]">
            About
          </a>
          <a href="#contact" className="transition hover:text-[#171717]">
            Contact
          </a>
        </div>
      </nav>

      <section
        id="top"
        className="mx-auto grid min-h-[calc(100vh-80px)] w-full max-w-6xl items-center gap-10 px-5 pb-14 pt-4 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]"
      >
        <div>
          <p className="mb-5 max-w-fit border border-[#171717]/20 bg-white/45 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3d3a34]">
            Independent design and web portfolio
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] text-[#171717] sm:text-7xl">
            Digital work with a little rhythm and a lot of clarity.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4c473f] sm:text-xl">
            Jazz Penguin is a personal portfolio for product ideas, polished
            interfaces, and static websites built to be fast, readable, and easy
            to keep alive.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="inline-flex h-12 items-center justify-center bg-[#171717] px-6 text-sm font-semibold text-white transition hover:bg-[#2d2b27]"
            >
              View projects
            </a>
            <a
              href="mailto:hello@jazzpenguin.com"
              className="inline-flex h-12 items-center justify-center border border-[#171717]/25 bg-white/60 px-6 text-sm font-semibold text-[#171717] transition hover:border-[#171717]"
            >
              Start a conversation
            </a>
          </div>
        </div>

        <div className="min-h-[440px] overflow-hidden border border-[#171717]/15 bg-[#20201d] text-white shadow-[12px_12px_0_#d84f35]">
          <div className="flex min-h-[440px] flex-col">
            <div className="flex items-start justify-between bg-[#e7c04f] p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#171717]">
                  Portfolio system
                </p>
                <p className="mt-2 max-w-56 text-3xl font-semibold leading-tight text-[#171717]">
                  Static now. Ready to grow later.
                </p>
              </div>
              <div className="grid size-20 place-items-center rounded-full bg-[#f6f1e8] text-2xl font-black text-[#171717]">
                JP
              </div>
            </div>

            <div className="grid flex-1 content-end gap-4 p-5">
              <div className="grid grid-cols-[1fr_0.7fr] gap-4">
                <div className="min-h-32 bg-[#f6f1e8] p-4 text-[#171717]">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em]">
                    Build target
                  </p>
                  <p className="mt-6 text-4xl font-semibold">Vercel</p>
                </div>
                <div className="min-h-32 bg-[#46a6a0] p-4 text-[#082623]">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em]">
                    Stack
                  </p>
                  <p className="mt-6 text-2xl font-semibold">Next.js</p>
                </div>
              </div>
              <div className="grid grid-cols-[0.8fr_1fr] gap-4">
                <div className="min-h-28 bg-[#d84f35] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em]">
                    Mode
                  </p>
                  <p className="mt-5 text-2xl font-semibold">Static</p>
                </div>
                <div className="min-h-28 border border-white/20 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e7c04f]">
                    Domain
                  </p>
                  <p className="mt-5 text-2xl font-semibold">jazzpenguin.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="bg-[#171717] px-5 py-20 text-white sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#e7c04f]">
                Selected work
              </p>
              <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">
                A starter gallery for the work that matters.
              </h2>
            </div>
            <p className="max-w-md text-base leading-7 text-white/70">
              These are placeholder projects for the first release. Replace them
              with real case studies as your portfolio grows.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="min-h-80 border border-white/15 bg-white/[0.06] p-6"
              >
                <p className="text-sm font-semibold text-[#e7c04f]">
                  {project.type}
                </p>
                <h3 className="mt-6 text-3xl font-semibold">{project.title}</h3>
                <p className="mt-5 text-base leading-7 text-white/70">
                  {project.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/15 px-3 py-1 text-xs font-medium text-white/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9c3a28]">
              About
            </p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">
              Built for a personal brand that can stay lightweight.
            </h2>
          </div>
          <div>
            <p className="text-xl leading-9 text-[#3d3a34]">
              Jazz Penguin starts as a static portfolio: no accounts, no
              database, no maintenance burden. It can later grow into a blog,
              CMS-backed archive, or project database when the content deserves
              it.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {strengths.map((strength) => (
                <div
                  key={strength}
                  className="border border-[#171717]/15 bg-white/55 p-5 text-base font-medium leading-7 text-[#28251f]"
                >
                  {strength}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#46a6a0] px-5 py-20 text-[#082623] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em]">
              Contact
            </p>
            <p className="mt-3 text-base font-semibold">Name: Kaining</p>
            <h2 className="mt-3 max-w-3xl text-4xl font-semibold sm:text-6xl">
              Ready for Figma handoff, GitHub import, and Vercel preview.
            </h2>
          </div>
          <a
            href="mailto:hello@jazzpenguin.com"
            className="inline-flex h-12 shrink-0 items-center justify-center bg-[#082623] px-6 text-sm font-semibold text-white transition hover:bg-[#123d39]"
          >
            hello@jazzpenguin.com
          </a>
        </div>
      </section>
    </main>
  );
}
