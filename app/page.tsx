import Image from 'next/image';
import cabatechLogo from './assets/cabatech.png';

const ventures = [
  {
    name: 'NovaRose AI',
    description:
      'NovaRose AI helps businesses implement artificial intelligence, automation, and AI-powered workflows to save time, capture leads, and operate more efficiently.',
    status: 'Active Venture',
  },
  {
    name: 'Rose',
    description:
      'Rose is an AI assistant and platform concept being developed to help businesses interact with their data, automate tasks, and support customers intelligently.',
    status: 'In Development',
  },
  {
    name: 'BabyDaddy',
    description:
      'BabyDaddy is a legal technology concept focused on helping fathers better understand custody, support, and family law processes through accessible software tools.',
    status: 'Concept',
  },
  {
    name: 'Future Products',
    description: 'Software, automation, and SaaS ventures built with care.',
    status: 'Emerging',
  },
];

const focusAreas = [
  'Artificial Intelligence',
  'SaaS Products',
  'Workflow Automation',
  'Enterprise Software',
  'Legal Technology',
  'Cybersecurity & Robotics',
];

export default function HomePage() {
  const currentYear = new Date().getFullYear();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.12),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(148,163,184,0.08),_transparent_28%),linear-gradient(135deg,_#050816_0%,_#0b1120_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-12">
        <header className="sticky top-4 z-20 rounded-full border border-white/10 bg-slate-950/85 px-5 py-4 shadow-soft backdrop-blur-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <a href="#top" className="flex items-center gap-4 text-white" aria-label="Caballero Technologies home">
              <div className="relative h-12 w-12 overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-2">
                <Image src={cabatechLogo} alt="Caballero Technologies logo" className="h-full w-full object-contain" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-base font-semibold uppercase tracking-[0.22em]">Caballero Technologies</span>
                <span className="text-xs uppercase tracking-[0.35em] text-slate-400">Founder-led studio</span>
              </div>
            </a>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
                <a href="#about" className="transition hover:text-white">
                  About
                </a>
                <a href="#companies" className="transition hover:text-white">
                  Companies
                </a>
                <a href="#focus" className="transition hover:text-white">
                  Focus
                </a>
                <a href="#contact" className="transition hover:text-white">
                  Contact
                </a>
              </nav>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Get in touch
              </a>
            </div>
          </div>
        </header>

        <section id="top" className="grid gap-8 py-14 lg:grid-cols-[1.35fr_0.85fr] lg:gap-10 lg:py-20">
          <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-slate-950/95 p-8 shadow-soft backdrop-blur sm:p-10">
            <div className="absolute -right-10 top-8 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-8 left-4 h-28 w-28 rounded-full bg-violet-500/5 blur-3xl" aria-hidden="true" />

            <div className="grid gap-8">
              <div className="grid gap-4 rounded-[2.5rem] border border-white/10 bg-slate-900/80 p-8 shadow-soft sm:grid-cols-[1.4fr_0.9fr] sm:items-center">
                <div className="flex items-center gap-5">
                  <div className="relative h-20 w-20 overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-4">
                    <Image src={cabatechLogo} alt="Caballero Technologies logo" className="h-full w-full object-contain" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-sky-300">Caballero Technologies</p>
                    <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                      Founder-led AI, automation, and SaaS ventures.
                    </h2>
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-5 text-slate-300">
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Brand strip</p>
                  <p className="mt-4 text-base leading-7">
                    A sharper identity, strong design, and meaningful product execution for emerging enterprise technology.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Software. AI. Automation.</p>
                  <h1 className="text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
                    Build bold, intelligent products for a faster, clearer future.
                  </h1>
                  <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                    We launch and scale AI-driven software, automation, and legal technology ventures that help companies operate more efficiently and make decisions with confidence.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <a
                    href="#companies"
                    className="inline-flex h-full items-center justify-center rounded-3xl bg-slate-100 px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                  >
                    Explore companies
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex h-full items-center justify-center rounded-3xl border border-white/15 bg-slate-900/80 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Contact the founder
                  </a>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 text-slate-200">
                    <p className="text-sm uppercase tracking-[0.32em] text-slate-500">Active venture</p>
                    <p className="mt-3 text-lg font-semibold text-white">NovaRose AI</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 text-slate-200">
                    <p className="text-sm uppercase tracking-[0.32em] text-slate-500">Studio focus</p>
                    <p className="mt-3 text-lg font-semibold text-white">AI systems & workflow automation</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 text-slate-200">
                    <p className="text-sm uppercase tracking-[0.32em] text-slate-500">Location</p>
                    <p className="mt-3 text-lg font-semibold text-white">Florida / Remote</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-700 bg-slate-900/80 p-8 shadow-soft transition hover:border-slate-500">
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-2">
                  <Image src={cabatechLogo} alt="Caballero Technologies logo" className="h-full w-full object-contain" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Caballero Technologies</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">A modern parent brand with a strong product engine.</h2>
                </div>
              </div>
              <p className="mt-6 text-sm leading-7 text-slate-300">
                Founder-led venture development, AI consulting, and creative product engineering for companies that need more than a generic software partner.
              </p>
            </div>

            <div className="rounded-[2rem] border border-slate-700 bg-slate-950/90 p-8 shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Studio highlights</p>
              <div className="mt-6 space-y-4">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="font-semibold text-white">Product-first SaaS and AI</p>
                  <p className="mt-2 text-sm text-slate-400">We build with a focus on clarity, reliability, and launch readiness.</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="font-semibold text-white">Automation & workflow design</p>
                  <p className="mt-2 text-sm text-slate-400">Systems that reduce manual work and keep businesses moving.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-5xl space-y-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">About</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              A parent technology company focused on thoughtful digital products.
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-300">
              Caballero Technologies is a founder-led parent company building and launching software, AI, and automation ventures that solve real problems and create long-term value.
            </p>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-300">
              Founded by Dylan Caballero, an engineer with enterprise experience building secure, scalable web applications and thoughtful technical systems.
            </p>
          </div>
        </section>

        <section id="companies" className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Companies & Ventures</p>
                <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                  Focused ventures shaping the company’s growth.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-slate-400">
                The portfolio reflects early-stage innovation across AI, automation, legal technology, and future SaaS products.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
              <article className="rounded-[2rem] border border-slate-700 bg-slate-950/80 p-10 shadow-soft transition hover:border-slate-500">
                <span className="inline-flex rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-300">
                  Active venture
                </span>
                <h3 className="mt-6 text-3xl font-semibold text-white">NovaRose AI</h3>
                <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">
                  NovaRose AI helps businesses implement artificial intelligence, automation, and AI-powered workflows to save time, capture leads, and operate more efficiently.
                </p>
              </article>

              <div className="grid gap-6">
                {ventures.slice(1).map((venture) => (
                  <article key={venture.name} className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-7 shadow-soft transition hover:border-slate-500">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-xl font-semibold text-white">{venture.name}</h3>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
                        {venture.status}
                      </span>
                    </div>
                    <p className="mt-3 text-base leading-7 text-slate-300">{venture.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="focus" className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Focus Areas</p>
                <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                  Core domains where the company is investing its energy.
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-6 text-slate-400">
                Practical, future-focused technology disciplines that support the portfolio’s early-stage work.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {focusAreas.map((area) => (
                <div key={area} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 text-slate-200 transition hover:border-slate-500">
                  <p className="font-semibold text-white">{area}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Founder Note</p>
            <p className="mt-5 text-2xl leading-10 text-slate-100 sm:text-3xl">
              Caballero Technologies was created with a simple mission: build technology that solves real problems and creates opportunities for people and businesses.
            </p>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/5 p-10 text-slate-100 shadow-soft">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Contact</p>
                <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                  For partnerships, product inquiries, or business opportunities.
                </h2>
              </div>
              <a
                href="mailto:contact@caballerotechnologies.com"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-8 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                contact@caballerotechnologies.com
              </a>
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-300">
              If you are interested in founder-led technology work, AI strategy, or digital product development, get in touch to explore how we can build the right solution.
            </p>
          </div>
        </section>

        <footer className="flex flex-col gap-3 border-t border-white/10 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>Caballero Technologies © {currentYear}</p>
          <div className="flex flex-wrap gap-4">
            <span>Built in Florida</span>
            <a href="#companies" className="transition hover:text-white">
              NovaRose AI
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
