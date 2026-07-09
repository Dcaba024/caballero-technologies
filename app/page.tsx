import Image from 'next/image';
import cabatechLogo from './assets/cabatech.png';

const ventures = [
  {
    name: 'NovaRose AI',
    description:
      'NovaRose AI helps businesses implement artificial intelligence, automation, and AI-powered workflows to save time, capture leads, and operate more efficiently.',
    status: 'Active Venture',
    signal: 'AI revenue systems',
  },
  {
    name: 'Rose',
    description:
      'Rose is an AI assistant and platform concept being developed to help businesses interact with their data, automate tasks, and support customers intelligently.',
    status: 'In Development',
    signal: 'Assistant layer',
  },
  {
    name: 'BabbyDaddy',
    description:
      'BabbyDaddy is a legal technology platform focused on helping fathers better understand custody, support, and family law processes through accessible software tools.',
    status: 'Concept',
    signal: 'Legal access',
  },
  {
    name: 'Future Products',
    description: 'Software, automation, and SaaS ventures built with care.',
    status: 'Emerging',
    signal: 'New ventures',
  },
];

const focusAreas = [
  {
    label: 'Artificial Intelligence',
    detail: 'AI agents, assistants, and decision-support systems for practical business outcomes.',
  },
  {
    label: 'SaaS Products',
    detail: 'Focused software platforms with clean user flows, durable architecture, and clear market intent.',
  },
  {
    label: 'Workflow Automation',
    detail: 'Systems that remove manual steps, connect tools, and keep teams operating with less friction.',
  },
  {
    label: 'Enterprise Software',
    detail: 'Secure, scalable web applications built around real operational needs.',
  },
  {
    label: 'Legal Technology',
    detail: 'Accessible software concepts that help people understand complex processes with more confidence.',
  },
  {
    label: 'Cybersecurity & Robotics',
    detail: 'Future-facing technical domains that inform the company roadmap.',
  },
];

const operatingSignals = [
  { label: 'Active venture', value: 'NovaRose AI' },
  { label: 'Studio focus', value: 'AI systems and automation' },
  { label: 'Base', value: 'Florida / Remote' },
];

const studioPrinciples = ['Design systems', 'Product engineering', 'Launch discipline'];

export default function HomePage() {
  const currentYear = new Date().getFullYear();

  return (
    <main className="min-h-screen overflow-hidden bg-[#02050d] text-slate-100">
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(125,211,252,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(2,5,13,0.1),rgba(14,165,233,0.13)_35%,rgba(15,23,42,0.2)_66%,rgba(245,158,11,0.08))]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#02050d] to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 sm:px-8 sm:py-6 lg:px-10">
        <header className="sticky top-3 z-20 rounded-lg border border-sky-300/20 bg-[#050a14]/85 px-3 py-3 shadow-soft backdrop-blur-md sm:top-4 sm:px-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <a href="#top" className="flex items-center gap-3 text-white" aria-label="Caballero Technologies home">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-sky-300/20 bg-black sm:h-12 sm:w-12">
                <Image src={cabatechLogo} alt="Caballero Technologies logo" className="h-full w-full object-contain" />
              </div>
              <div className="flex min-w-0 flex-col leading-tight">
                <span className="text-sm font-semibold uppercase leading-snug">Caballero Technologies</span>
                <span className="text-xs text-sky-100/70">AI venture studio</span>
              </div>
            </a>

            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <nav aria-label="Primary" className="hidden items-center gap-5 text-sm text-slate-300 md:flex">
                <a href="#about" className="transition hover:text-sky-200">
                  About
                </a>
                <a href="#companies" className="transition hover:text-sky-200">
                  Companies
                </a>
                <a href="#focus" className="transition hover:text-sky-200">
                  Focus
                </a>
                <a href="#contact" className="transition hover:text-sky-200">
                  Contact
                </a>
              </nav>
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center rounded-lg border border-sky-200/40 bg-sky-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-white sm:w-auto"
              >
                Get in touch
              </a>
            </div>
          </div>
        </header>

        <section id="top" className="grid gap-8 py-10 sm:py-14 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-[0.95fr_0.85fr] lg:items-center lg:gap-10 lg:py-20">
          <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-[30rem] lg:order-last lg:max-w-none">
            <div className="absolute inset-8 rounded-full bg-sky-400/20 blur-3xl" aria-hidden="true" />
            <Image
              src={cabatechLogo}
              alt="Caballero Technologies logo"
              priority
              className="relative z-10 aspect-square w-full rounded-[1.25rem] border border-sky-300/15 bg-black object-contain shadow-soft"
            />
          </div>

          <div className="relative z-10 max-w-3xl">
            <div className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase text-sky-200">
              <span className="h-px w-10 bg-sky-300" />
              Founder-led technology company
            </div>

            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
              AI, automation, and software ventures with a sharper signal.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
              Caballero Technologies builds practical digital products across AI systems, workflow automation, SaaS, and legal technology.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#companies"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-100"
              >
                Explore companies
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-sky-200/30 bg-black/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-sky-200/60 hover:bg-sky-300/10"
              >
                Contact the founder
              </a>
            </div>

            <div className="mt-8 grid border-y border-white/10 bg-black/20 backdrop-blur-sm sm:mt-10 sm:grid-cols-3">
              {operatingSignals.map((signal) => (
                <div key={signal.label} className="border-b border-white/10 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:px-5 sm:py-5 sm:first:pl-0 sm:last:border-r-0">
                  <p className="text-xs font-semibold uppercase text-slate-500">{signal.label}</p>
                  <p className="mt-2 text-base font-semibold text-white">{signal.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-white/10 py-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase text-sky-200">About</p>
              <h2 className="mt-4 text-2xl font-semibold text-white sm:text-4xl">
                A parent technology company built around strong identity and useful execution.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              <p>
                Caballero Technologies is a founder-led parent company building and launching software, AI, and automation ventures that solve real problems and create long-term value.
              </p>
              <p>
                Founded by Dylan Caballero, an engineer with enterprise experience building secure, scalable web applications and thoughtful technical systems.
              </p>
            </div>
          </div>
        </section>

        <section id="companies" className="border-t border-white/10 py-12 sm:py-16">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase text-sky-200">Companies & Ventures</p>
              <h2 className="mt-4 max-w-3xl text-2xl font-semibold text-white sm:text-4xl">
                Focused ventures connected by one product engine.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-400">
              The portfolio reflects early-stage innovation across AI, automation, legal technology, and future SaaS products.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {ventures.map((venture, index) => (
              <article
                key={venture.name}
                className={`rounded-lg border p-5 shadow-soft transition sm:p-6 ${
                  index === 0
                    ? 'border-sky-300/35 bg-sky-300/10 sm:col-span-2 lg:col-span-2'
                    : 'border-white/10 bg-[#050a14]/80 hover:border-sky-300/40'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-sm font-semibold text-sky-200">0{index + 1}</span>
                  <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase text-slate-300">
                    {venture.status}
                  </span>
                </div>
                <p className="mt-6 text-xs font-semibold uppercase text-sky-100/70 sm:mt-8">{venture.signal}</p>
                <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">{venture.name}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">{venture.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="focus" className="border-t border-white/10 py-12 sm:py-16">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase text-sky-200">Focus Areas</p>
              <h2 className="mt-4 max-w-3xl text-2xl font-semibold text-white sm:text-4xl">
                Core domains where the company is investing its energy.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-slate-400">
              Future-facing technology disciplines that support the portfolio's early-stage work.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area, index) => (
              <div key={area.label} className="rounded-lg border border-white/10 bg-[#050a14]/80 p-5 transition hover:border-sky-300/40 sm:p-6">
                <span className="text-sm font-semibold text-sky-200">0{index + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-white">{area.label}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{area.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-white/10 py-12 sm:py-16">
          <div className="grid gap-4 border-y border-white/10 py-8 sm:grid-cols-3">
            {studioPrinciples.map((principle) => (
              <p key={principle} className="text-lg font-semibold text-white">
                {principle}
              </p>
            ))}
          </div>
          <p className="mt-8 max-w-4xl text-xl leading-8 text-slate-100 sm:text-3xl sm:leading-10">
            Caballero Technologies was created to build technology that solves real problems and creates opportunities for people and businesses.
          </p>
        </section>

        <section id="contact" className="border-t border-white/10 py-12 sm:py-16">
          <div className="rounded-lg border border-sky-300/20 bg-[#050a14]/85 p-5 text-slate-100 shadow-soft sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase text-sky-200">Contact</p>
                <h2 className="mt-4 max-w-2xl text-2xl font-semibold text-white sm:text-4xl">
                  For partnerships, product inquiries, or business opportunities.
                </h2>
              </div>
              <a
                href="mailto:contact@caballerotechnologies.com"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-sky-200/40 bg-sky-300 px-4 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-white sm:w-auto sm:px-5"
              >
                <span className="break-all sm:break-normal">contact@caballerotechnologies.com</span>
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
            <a href="#companies" className="transition hover:text-sky-200">
              NovaRose AI
            </a>
            <a href="#contact" className="transition hover:text-sky-200">
              Contact
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
