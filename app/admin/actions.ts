'use server';

import { revalidatePath } from 'next/cache';
import { auth, clerkClient, currentUser } from '@clerk/nextjs/server';
import { isAdminEmail, normalizeWebsiteUrl, type ClientWebsite } from '../lib/clientWebsites';

async function requireAdmin() {
  const { userId } = await auth();
  if (!userId) throw new Error('Not signed in');

  const user = await currentUser();
  const email = user?.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress;
  if (!isAdminEmail(email)) throw new Error('Not authorized');
}

export async function updateClientWebsites(targetUserId: string, websites: ClientWebsite[]) {
  await requireAdmin();

  const cleaned = websites
    .map((site) => ({
      name: site.name.trim(),
      url: normalizeWebsiteUrl(site.url),
      status: site.status?.trim() || undefined,
    }))
    .filter((site) => site.name && site.url);

  const client = await clerkClient();
  await client.users.updateUserMetadata(targetUserId, {
    publicMetadata: { websites: cleaned },
  });

  revalidatePath('/admin');
  revalidatePath('/dashboard');
}
