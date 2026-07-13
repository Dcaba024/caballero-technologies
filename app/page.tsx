import Image from 'next/image';
import cabatechLogo from './assets/cabatech.png';
import ContactForm from './components/ContactForm';
import SiteHeader from './components/SiteHeader';
import Reveal, { RevealGroup, RevealItem } from './components/Reveal';
import CircuitBackground from './components/CircuitBackground';
import CornerBrackets from './components/CornerBrackets';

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
        <CircuitBackground />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(2,5,13,0.1),rgba(14,165,233,0.13)_35%,rgba(15,23,42,0.2)_66%,rgba(245,158,11,0.08))]" />
        <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-sky-500/10 blur-[120px] animate-float-slow" />
        <div className="absolute -right-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-sky-400/10 blur-[140px] animate-float-slower" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#02050d] to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 sm:px-8 sm:py-6 lg:px-10">
        <SiteHeader />

        <section id="top" className="grid gap-8 py-10 sm:py-14 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-[0.95fr_0.85fr] lg:items-center lg:gap-10 lg:py-20">
          <Reveal className="relative mx-auto w-full max-w-[20rem] sm:max-w-[30rem] lg:order-last lg:max-w-none" delay={0.15} y={16}>
            <div className="absolute inset-8 rounded-full bg-sky-400/20 blur-3xl animate-pulse-glow" aria-hidden="true" />
            <div className="group relative z-10 animate-float">
              <div className="relative aspect-square w-full overflow-hidden rounded-[1.25rem] border border-sky-300/15 bg-black shadow-soft">
                <Image
                  src={cabatechLogo}
                  alt="Caballero Technologies logo"
                  priority
                  className="h-full w-full object-contain"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-sky-300/0 via-sky-300/25 to-sky-300/0 mix-blend-screen" aria-hidden="true" />
                <div className="pointer-events-none absolute inset-3 rounded-2xl border border-sky-300/0 transition-colors duration-500 group-hover:border-sky-300/30" aria-hidden="true" />
              </div>
              <span className="absolute -top-3 left-3 rounded border border-sky-300/30 bg-[#02050d]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-sky-300/80">
                Sys.CT-01
              </span>
              <span className="absolute -bottom-3 right-3 flex items-center gap-1.5 rounded border border-emerald-300/30 bg-[#02050d]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-emerald-300/80">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-blink" />
                Online
              </span>
            </div>
          </Reveal>

          <div className="relative z-10 max-w-3xl">
            <Reveal className="mb-6 flex flex-wrap items-center gap-3 font-mono text-xs font-semibold uppercase tracking-widest text-sky-200">
              <span className="h-px w-10 bg-sky-300" />
              Founder-led technology company
              <span className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-emerald-300/30 bg-emerald-300/5 px-2 py-1 text-[10px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-blink" />
                Systems Online
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
                <span className="text-metal animate-shimmer bg-[length:220%_100%]">
                  AI, automation, and software ventures
                </span>{' '}
                with a sharper signal.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
                Caballero Technologies builds practical digital products across AI systems, workflow automation, SaaS, and legal technology.
              </p>
            </Reveal>

            <Reveal delay={0.24} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#companies"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition-all duration-200 ease-snap hover:-translate-y-0.5 hover:bg-sky-100 hover:shadow-glow"
              >
                Explore companies
                <span aria-hidden="true" className="transition-transform duration-200 ease-snap group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-sky-200/30 bg-black/30 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 ease-snap hover:-translate-y-0.5 hover:border-sky-200/60 hover:bg-sky-300/10"
              >
                Contact the founder
              </a>
            </Reveal>

            <Reveal delay={0.32} className="mt-8 grid border-y border-white/10 bg-black/20 backdrop-blur-sm sm:mt-10 sm:grid-cols-3">
              {operatingSignals.map((signal) => (
                <div key={signal.label} className="border-b border-white/10 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:px-5 sm:py-5 sm:first:pl-0 sm:last:border-r-0">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">{signal.label}</p>
                  <p className="mt-2 text-base font-semibold text-white">{signal.value}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section id="about" className="border-t border-white/10 py-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <Reveal>
              <p className="font-mono text-sm font-semibold uppercase tracking-wider text-sky-200">// About</p>
              <h2 className="mt-4 text-2xl font-semibold text-white sm:text-4xl">
                A parent technology company built around strong identity and useful execution.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="space-y-5 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              <p>
                Caballero Technologies is a founder-led parent company building and launching software, AI, and automation ventures that solve real problems and create long-term value.
              </p>
              <p>
                Founded by Dylan Caballero, an engineer with enterprise experience building secure, scalable web applications and thoughtful technical systems.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="companies" className="border-t border-white/10 py-12 sm:py-16">
          <Reveal className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-sm font-semibold uppercase tracking-wider text-sky-200">// Companies &amp; Ventures</p>
              <h2 className="mt-4 max-w-3xl text-2xl font-semibold text-white sm:text-4xl">
                Focused ventures connected by one product engine.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-400">
              The portfolio reflects early-stage innovation across AI, automation, legal technology, and future SaaS products.
            </p>
          </Reveal>

          <RevealGroup className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {ventures.map((venture, index) => (
              <RevealItem key={venture.name}>
                <article
                  className={`group relative h-full rounded-lg border p-5 shadow-soft transition-all duration-300 ease-snap hover:-translate-y-1 sm:p-6 ${
                    index === 0
                      ? 'border-sky-300/35 bg-sky-300/10 hover:border-sky-300/60 hover:shadow-glow sm:col-span-2 lg:col-span-2'
                      : 'border-white/10 bg-[#050a14]/80 hover:border-sky-300/40 hover:bg-[#080f1e]/80'
                  }`}
                >
                  <CornerBrackets />
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-sm font-semibold text-sky-200">0{index + 1}</span>
                    <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-slate-300">
                      {venture.status}
                    </span>
                  </div>
                  <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-wide text-sky-100/70 sm:mt-8">{venture.signal}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white transition-colors group-hover:text-sky-100 sm:text-2xl">
                    {venture.name}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">{venture.description}</p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        <section id="focus" className="border-t border-white/10 py-12 sm:py-16">
          <Reveal className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-sm font-semibold uppercase tracking-wider text-sky-200">// Focus Areas</p>
              <h2 className="mt-4 max-w-3xl text-2xl font-semibold text-white sm:text-4xl">
                Core domains where the company is investing its energy.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-slate-400">
              Future-facing technology disciplines that support the portfolio's early-stage work.
            </p>
          </Reveal>

          <RevealGroup className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area, index) => (
              <RevealItem key={area.label}>
                <div className="group relative h-full rounded-lg border border-white/10 bg-[#050a14]/80 p-5 transition-all duration-300 ease-snap hover:-translate-y-1 hover:border-sky-300/40 hover:bg-[#080f1e]/80 sm:p-6">
                  <CornerBrackets />
                  <span className="font-mono text-sm font-semibold text-sky-200">0{index + 1}</span>
                  <h3 className="mt-4 text-lg font-semibold text-white transition-colors group-hover:text-sky-100">{area.label}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{area.detail}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>

        <section className="border-t border-white/10 py-12 sm:py-16">
          <Reveal className="grid gap-4 border-y border-white/10 py-8 sm:grid-cols-3">
            {studioPrinciples.map((principle) => (
              <p key={principle} className="text-lg font-semibold text-white">
                {principle}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-4xl text-xl leading-8 text-slate-100 sm:text-3xl sm:leading-10">
              Caballero Technologies was created to build technology that solves real problems and creates opportunities for people and businesses.
            </p>
          </Reveal>
        </section>

        <section id="contact" className="border-t border-white/10 py-12 sm:py-16">
          <Reveal className="rounded-lg border border-sky-300/20 bg-[#050a14]/85 p-5 text-slate-100 shadow-soft sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-sm font-semibold uppercase tracking-wider text-sky-200">// Contact</p>
                <h2 className="mt-4 max-w-2xl text-2xl font-semibold text-white sm:text-4xl">
                  For partnerships, product inquiries, or business opportunities.
                </h2>
              </div>
              <a
                href="mailto:contact@caballerotechnologies.com"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-sky-200/40 bg-sky-300 px-4 py-3 text-center text-sm font-semibold text-slate-950 transition-all duration-200 ease-snap hover:-translate-y-0.5 hover:bg-white hover:shadow-glow sm:w-auto sm:px-5"
              >
                <span className="break-all sm:break-normal">contact@caballerotechnologies.com</span>
              </a>
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-300">
              If you are interested in founder-led technology work, AI strategy, or digital product development, get in touch to explore how we can build the right solution.
            </p>
            <ContactForm />
          </Reveal>
        </section>

        <footer className="flex flex-col gap-3 border-t border-white/10 py-8 font-mono text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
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
