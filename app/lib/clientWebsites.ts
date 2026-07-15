export type ClientWebsite = {
  name: string;
  url: string;
  status?: string;
};

export const WEBSITE_STATUS_OPTIONS = ['Active', 'In Progress', 'Maintenance', 'Inactive'] as const;

export function isActiveStatus(status: string | null | undefined): boolean {
  return status?.toLowerCase() === 'active';
}

export function normalizeWebsiteUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed || /^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const adminEmails = (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return adminEmails.includes(email.toLowerCase());
}
