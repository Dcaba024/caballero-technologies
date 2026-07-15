import Image from 'next/image';
import { notFound } from 'next/navigation';
import { clerkClient, currentUser } from '@clerk/nextjs/server';
import SiteHeader from '../components/SiteHeader';
import CircuitBackground from '../components/CircuitBackground';
import CornerBrackets from '../components/CornerBrackets';
import ClientWebsitesEditor from './ClientWebsitesEditor';
import { isAdminEmail, type ClientWebsite } from '../lib/clientWebsites';

export const metadata = {
  title: 'Admin',
};

export default async function AdminPage() {
  const user = await currentUser();
  const email = user?.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress;

  if (!isAdminEmail(email)) {
    notFound();
  }

  const client = await clerkClient();
  const { data: users } = await client.users.getUserList({ limit: 100, orderBy: '-created_at' });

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
        <SiteHeader isAdmin />

        <section className="py-12 sm:py-16">
          <p className="font-mono text-sm font-semibold uppercase tracking-wider text-sky-200">// Admin</p>
          <h1 className="mt-4 max-w-2xl text-2xl font-semibold text-white sm:text-4xl">
            Assign websites to clients.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400">
            Add or edit the websites each signed-up client sees on their dashboard.
          </p>
        </section>

        <section className="flex flex-col gap-4 pb-16">
          {users.length === 0 && (
            <p className="text-sm text-slate-400">No users have signed up yet.</p>
          )}
          {users.map((clientUser) => {
            const clientEmail = clientUser.emailAddresses.find(
              (e) => e.id === clientUser.primaryEmailAddressId
            )?.emailAddress;
            const displayName =
              [clientUser.firstName, clientUser.lastName].filter(Boolean).join(' ') || clientEmail || clientUser.id;
            const websites = (clientUser.publicMetadata?.websites as ClientWebsite[] | undefined) ?? [];

            return (
              <div
                key={clientUser.id}
                className="relative rounded-lg border border-sky-300/20 bg-[#050a14]/85 p-5 shadow-soft sm:p-6"
              >
                <CornerBrackets />
                <div className="flex items-center gap-3">
                  {clientUser.imageUrl && (
                    <Image
                      src={clientUser.imageUrl}
                      alt={displayName}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-lg border border-sky-300/20 object-cover"
                    />
                  )}
                  <div>
                    <p className="font-semibold text-white">{displayName}</p>
                    {clientEmail && <p className="font-mono text-xs text-slate-400">{clientEmail}</p>}
                  </div>
                </div>
                <ClientWebsitesEditor userId={clientUser.id} initialWebsites={websites} />
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
