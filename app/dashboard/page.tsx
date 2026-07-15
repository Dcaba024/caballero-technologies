import Image from 'next/image';
import Link from 'next/link';
import { currentUser } from '@clerk/nextjs/server';
import { UserButton } from '@clerk/nextjs';
import SiteHeader from '../components/SiteHeader';
import CircuitBackground from '../components/CircuitBackground';
import CornerBrackets from '../components/CornerBrackets';
import { isActiveStatus, isAdminEmail, type ClientWebsite } from '../lib/clientWebsites';

export const metadata = {
  title: 'Dashboard',
};

export default async function DashboardPage() {
  const user = await currentUser();
  const websites = (user?.publicMetadata?.websites as ClientWebsite[] | undefined) ?? [];
  const primaryEmail = user?.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress;
  const displayName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'there';
  const isAdmin = isAdminEmail(primaryEmail);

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
        <SiteHeader isAdmin={isAdmin} />

        <section className="py-12 sm:py-16">
          <p className="font-mono text-sm font-semibold uppercase tracking-wider text-sky-200">// Dashboard</p>
          <h1 className="mt-4 max-w-2xl text-2xl font-semibold text-white sm:text-4xl">
            Welcome back, {displayName}.
          </h1>
        </section>

        <section className="pb-12">
          <div className="group relative rounded-lg border border-sky-300/20 bg-[#050a14]/85 p-5 shadow-soft sm:p-8">
            <CornerBrackets />
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                {user?.imageUrl && (
                  <Image
                    src={user.imageUrl}
                    alt={displayName}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-lg border border-sky-300/20 object-cover"
                  />
                )}
                <div>
                  <p className="text-lg font-semibold text-white">{displayName}</p>
                  {primaryEmail && <p className="font-mono text-sm text-slate-400">{primaryEmail}</p>}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-widest text-slate-400">Manage account</span>
                <UserButton />
              </div>
            </div>
          </div>
        </section>

        <section className="pb-16">
          <p className="font-mono text-sm font-semibold uppercase tracking-wider text-sky-200">// Your websites</p>
          <h2 className="mt-4 max-w-2xl text-2xl font-semibold text-white sm:text-4xl">
            Domains built for you.
          </h2>

          {websites.length === 0 ? (
            <div className="mt-8 rounded-lg border border-dashed border-sky-300/20 bg-[#050a14]/60 p-8 text-center">
              <p className="text-sm leading-6 text-slate-400">
                No websites are linked to your account yet. Reach out and we&apos;ll get one connected here.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {websites.map((site) => (
                <a
                  key={site.url}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col gap-2 rounded-lg border border-sky-300/20 bg-[#050a14]/85 p-5 shadow-soft transition-all duration-200 ease-snap hover:-translate-y-0.5 hover:border-sky-300/40"
                >
                  <CornerBrackets />
                  <div className="flex items-center justify-between">
                    <p className="text-base font-semibold text-white">{site.name}</p>
                    {site.status && (
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest ${
                          isActiveStatus(site.status)
                            ? 'border-emerald-400/40 text-emerald-300'
                            : 'border-sky-300/30 text-sky-200'
                        }`}
                      >
                        {site.status}
                      </span>
                    )}
                  </div>
                  <span className="break-all font-mono text-sm text-slate-400 group-hover:text-sky-200">
                    {site.url.replace(/^https?:\/\//, '')}
                  </span>
                </a>
              ))}
            </div>
          )}
        </section>

        <div className="mt-auto pb-8">
          <Link href="/" className="font-mono text-xs text-slate-500 transition hover:text-sky-200">
            ← Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
