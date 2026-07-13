import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot field — real users never fill this in
};

const FIELD_LIMITS = {
  name: 120,
  email: 254,
  company: 160,
  subject: 200,
  message: 5000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

// Best-effort, per-instance rate limit. Good enough to blunt casual abuse on a
// low-traffic marketing site; not a substitute for edge/WAF-level protection.
const requestLog = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(key) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  timestamps.push(now);
  requestLog.set(key, timestamps);

  if (requestLog.size > 5000) {
    requestLog.forEach((v, k) => {
      if (v.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) requestLog.delete(k);
    });
  }

  return timestamps.length > RATE_LIMIT_MAX_REQUESTS;
}

function isNonEmptyString(value: unknown, maxLength: number): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength;
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) return forwardedFor.split(',')[0].trim();
  return request.headers.get('x-real-ip') ?? 'unknown';
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // same-origin requests from older browsers may omit this header
  try {
    const originHost = new URL(origin).host;
    const requestHost = request.headers.get('host');
    return originHost === requestHost;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: 'Request rejected.' }, { status: 403 });
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json({ error: 'Too many requests. Please try again shortly.' }, { status: 429 });
  }

  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: if this hidden field is filled, silently pretend success so bots move on.
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ success: true });
  }

  if (
    !isNonEmptyString(body.name, FIELD_LIMITS.name) ||
    !isNonEmptyString(body.email, FIELD_LIMITS.email) ||
    !isNonEmptyString(body.subject, FIELD_LIMITS.subject) ||
    !isNonEmptyString(body.message, FIELD_LIMITS.message)
  ) {
    return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
  }

  if (!EMAIL_PATTERN.test(body.email.trim())) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
  }

  const company = typeof body.company === 'string' ? body.company.trim().slice(0, FIELD_LIMITS.company) : '';

  const webhookUrl = process.env.N8N_CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('N8N_CONTACT_WEBHOOK_URL is not configured.');
    return NextResponse.json({ error: 'Unable to send your message right now.' }, { status: 503 });
  }

  const payload = {
    name: body.name.trim(),
    email: body.email.trim(),
    company,
    subject: body.subject.trim(),
    message: body.message.trim(),
    submittedAt: new Date().toISOString(),
    source: 'caballerotechnologies.com contact form',
  };

  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });

    if (!webhookResponse.ok) {
      console.error('n8n contact webhook failed', webhookResponse.status);
      return NextResponse.json({ error: 'Unable to send your message right now.' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('n8n contact webhook request failed', error);
    return NextResponse.json({ error: 'Unable to send your message right now.' }, { status: 502 });
  }
}
