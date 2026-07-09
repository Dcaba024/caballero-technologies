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
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.18),_transparent_36%),linear-gradient(135deg,_#050816_0%,_#0b1120_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 sm:px-8 lg:px-12">
        <header className="sticky top-4 z-20 mb-10 rounded-full border border-white/10 bg-slate-950/70 px-5 py-3 shadow-soft backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <a href="#top" className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-white uppercase" aria-label="Caballero Technologies home">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[0.7rem] font-semibold tracking-[0.24em] text-slate-100">
                CT
              </span>
              <span>Caballero Technologies</span>
            </a>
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
              className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              Contact
            </a>
          </div>
        </header>

        <section id="top" className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[1.2fr_0.8fr] lg:py-16">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
              Software. AI. Automation.
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
              Building technology for the next generation of businesses.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Caballero Technologies creates software, artificial intelligence systems, and automation products designed to help people and companies work smarter.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#companies"
                className="rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Explore Our Work
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-soft backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
              Mission
            </p>
            <p className="mt-4 text-2xl leading-9 text-slate-100">
              Build modern digital products that solve real problems and create long-term value.
            </p>
            <div className="mt-8 space-y-3 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-medium text-white">Founder-led</p>
                <p className="mt-1">A focused approach to building thoughtful tools and systems.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-medium text-white">Enterprise-minded</p>
                <p className="mt-1">Security, reliability, and scalability from the start.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="grid gap-8 border-t border-white/10 py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">About</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              A parent technology company focused on modern products.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-slate-300">
            <p>
              Caballero Technologies is a parent technology company focused on building and launching modern digital products across software, AI, automation, and emerging platforms.
            </p>
            <p>
              The company is founded by Dylan Caballero, a software engineer with enterprise experience building secure, scalable web applications and thoughtful technical systems.
            </p>
          </div>
        </section>

        <section id="companies" className="border-t border-white/10 py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Companies & Ventures</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              Building a portfolio of focused technology ventures.
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {ventures.map((venture) => (
              <article key={venture.name} className="rounded-3xl border border-white/10 bg-slate-900/70 p-7 shadow-soft">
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
        </section>

        <section id="focus" className="border-t border-white/10 py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Focus Areas</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              Select areas where the work is taking shape.
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area) => (
              <div key={area} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-200">
                {area}
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-white/10 py-16">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Founder Note</p>
            <p className="mt-5 max-w-3xl text-2xl leading-10 text-slate-100 sm:text-3xl">
              Caballero Technologies was created with a simple mission: build technology that solves real problems and creates opportunities for people and businesses.
            </p>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 py-16">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-soft sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              For partnerships, product inquiries, or business opportunities.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              For partnerships, product inquiries, or business opportunities, contact Caballero Technologies.
            </p>
            <a
              href="mailto:contact@caballerotechnologies.com"
              className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              contact@caballerotechnologies.com
            </a>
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
