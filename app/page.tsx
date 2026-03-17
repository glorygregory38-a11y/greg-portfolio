import { siteContent } from "./portfolio-data";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

const projectGridClass =
  siteContent.projects.length === 2
    ? "grid gap-5 md:grid-cols-2 xl:gap-6"
    : "grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6";

const heroHeadingClass =
  "font-display max-w-4xl text-[clamp(2.9rem,10vw,5.7rem)] leading-[0.95] font-semibold text-balance text-white";

const sectionHeadingClass =
  "font-display mt-4 text-[clamp(2.2rem,7vw,3.4rem)] leading-tight font-semibold text-white";

export default function Home() {
  return (
    <main className="relative isolate overflow-x-clip">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(45,212,191,0.22),_transparent_62%)] blur-3xl sm:h-[32rem] sm:w-[32rem] lg:h-[36rem] lg:w-[36rem]" />
        <div className="absolute right-[-10rem] top-[16rem] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,_rgba(245,158,11,0.18),_transparent_64%)] blur-3xl sm:right-[-8rem] sm:top-[18rem] sm:h-[26rem] sm:w-[26rem] lg:h-[30rem] lg:w-[30rem]" />
      </div>

      <section className="mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col px-4 pb-12 pt-4 sm:px-8 sm:pb-14 sm:pt-6 lg:px-10">
        <header className="panel mb-10 flex flex-col gap-4 px-4 py-4 sm:mb-14 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <a className="font-display text-base tracking-[0.18em] text-white uppercase sm:text-lg" href="#">
            {siteContent.name}
          </a>

          <nav className="hide-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 text-sm text-slate-300 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="shrink-0 rounded-full border border-white/10 px-4 py-2 transition hover:border-teal-300/40 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        <div className="grid flex-1 gap-8 md:gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)] lg:items-center lg:gap-12">
          <section id="about" className="animate-rise min-w-0 space-y-7 sm:space-y-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 sm:text-sm">
              <span className="inline-flex items-center rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 font-medium text-teal-100">
                {siteContent.availability}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400 sm:text-xs sm:tracking-[0.28em]">
                {siteContent.location}
              </span>
            </div>

            <div className="space-y-4 sm:space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200/80 sm:text-xs sm:tracking-[0.35em]">
                {siteContent.role}
              </p>
              <h1 className={heroHeadingClass}>
                {siteContent.headline}
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 lg:text-xl">
                {siteContent.subheadline}
              </p>
              <p className="max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8 lg:text-lg">
                {siteContent.intro}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-100 sm:w-auto"
              >
                Explore the work
              </a>
              <a
                href={`mailto:${siteContent.email}`}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-teal-300/40 hover:bg-white/5 sm:w-auto"
              >
                Start a conversation
              </a>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              {siteContent.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-amber-200/40 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </section>

          <aside className="animate-rise-delay min-w-0 grid gap-4 sm:gap-5">
            <div className="panel-strong floating-card overflow-hidden p-5 sm:p-6">
              <div className="mb-8 flex items-start justify-between gap-4 sm:mb-10 sm:gap-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-400">
                    Quick Snapshot
                  </p>
                  <h2 className="font-display mt-3 text-xl font-semibold text-white sm:text-2xl">
                    {siteContent.name}
                  </h2>
                </div>
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-teal-300/20 to-amber-200/15 font-display text-lg text-white sm:h-16 sm:w-16 sm:text-xl">
                  {siteContent.initials}
                </div>
              </div>

              <div className="space-y-4">
                {siteContent.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-slate-500">
                      {fact.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-200 sm:leading-7">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel px-5 py-5 sm:px-6">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-400">
                Reach Out
              </p>
              <a
                href={`mailto:${siteContent.email}`}
                className="font-display mt-3 block break-all text-lg font-semibold text-white transition hover:text-teal-100 sm:text-xl"
              >
                {siteContent.email}
              </a>
              <p className="mt-3 text-sm leading-6 text-slate-400 sm:leading-7">
                Available for freelance work, product collaborations, and teams that need
                clean, modern web experiences built with care.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-4 pb-16 sm:gap-20 sm:px-8 sm:pb-20 lg:gap-24 lg:px-10 lg:pb-24">
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {siteContent.capabilities.map((capability) => (
            <article key={capability.title} className="panel p-5 sm:p-6">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-teal-100/70">
                Capability
              </p>
              <h2 className="font-display mt-4 text-xl font-semibold text-white sm:text-2xl">
                {capability.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-slate-300 sm:leading-7">
                {capability.description}
              </p>

              <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-400 sm:leading-7">
                {capability.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-200" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section id="projects" className="space-y-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-slate-400">
              Featured Work
            </p>
            <h2 className={sectionHeadingClass}>
              Selected projects that show clean design and thoughtful execution.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 lg:text-lg">
              These projects reflect the kind of work I enjoy most: modern interfaces,
              strong presentation, and experiences that stay smooth and clear across
              devices.
            </p>
          </div>

          <div className={projectGridClass}>
            {siteContent.projects.map((project) => (
              <article key={project.title} className="panel group flex h-full min-w-0 flex-col overflow-hidden p-5 sm:p-6">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3 sm:mb-10 sm:gap-4">
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber-200/80">
                    {project.slot}
                  </p>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                    Live project
                  </span>
                </div>

                <div className="flex-1 space-y-4">
                  <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-6 text-slate-300 sm:leading-7">{project.summary}</p>
                  <p className="text-sm leading-6 text-slate-400 sm:leading-7">{project.outcome}</p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-amber-200/40 hover:bg-white/5 sm:w-auto"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr] xl:gap-6">
          <div className="panel-strong p-5 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-slate-400">
              Process
            </p>
            <h2 className={sectionHeadingClass}>
              How I like to move a product forward.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 lg:text-lg">
              Good work usually comes from clarity, momentum, and iteration. This section
              gives you a clean way to show how you think, not just what you built.
            </p>
          </div>

          <div className="grid gap-4">
            {siteContent.process.map((item) => (
              <article
                key={item.step}
                className="panel flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6"
              >
                <div className="font-display text-3xl font-semibold text-white/90 sm:text-4xl">
                  {item.step}
                </div>
                <div className="max-w-xl min-w-0">
                  <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300 sm:leading-7">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="grid gap-5 xl:grid-cols-[1fr_1.1fr] xl:gap-6">
          <div className="panel p-5 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-slate-400">
              Stack
            </p>
            <h2 className={sectionHeadingClass}>
              Tools I use to bring products to life.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 lg:text-lg">
              My workflow blends modern frontend tooling with practical backend skills,
              giving me the flexibility to build polished interfaces and support the logic
              behind them.
            </p>
          </div>

          <div className="grid gap-4">
            {siteContent.stackGroups.map((group) => (
              <article key={group.title} className="panel p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500">
                    {group.tools.length} items
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-teal-200/12 bg-teal-300/10 px-3 py-2 text-sm text-teal-50"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="panel-strong overflow-hidden p-5 sm:p-8 lg:p-10">
          <div className="grid gap-6 lg:gap-8 xl:grid-cols-[1.1fr_0.9fr] xl:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-slate-400">
                Contact
              </p>
              <h2 className={`${sectionHeadingClass} max-w-3xl`}>
                {siteContent.contactTitle}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 lg:text-lg">
                {siteContent.contactCopy}
              </p>
            </div>

            <div className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 sm:rounded-[2rem] sm:p-6">
              <a
                href={`mailto:${siteContent.email}`}
                className="font-display break-all text-xl font-semibold text-white transition hover:text-amber-100 sm:text-2xl"
              >
                {siteContent.email}
              </a>
              <p className="text-sm leading-6 text-slate-400 sm:leading-7">
                Whether you need a strong landing page, a business site, or a modern web
                interface, I bring a balance of visual polish and practical engineering to
                the work.
              </p>
              <div className="flex flex-wrap gap-3">
                {siteContent.socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-teal-300/40 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
