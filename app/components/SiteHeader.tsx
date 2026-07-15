'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs';
import cabatechLogo from '../assets/cabatech.png';

const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/#companies', label: 'Companies' },
  { href: '/#focus', label: 'Focus' },
  { href: '/#contact', label: 'Contact' },
];

export default function SiteHeader({ isAdmin = false }: { isAdmin?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  function handleNavClick() {
    setMenuOpen(false);
  }

  return (
    <header
      className={`sticky top-3 z-30 rounded-lg border px-3 py-3 backdrop-blur-md transition-all duration-300 sm:top-4 sm:px-4 ${
        scrolled
          ? 'border-sky-300/25 bg-[#050a14]/95 shadow-soft'
          : 'border-sky-300/10 bg-[#050a14]/70 shadow-none'
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <a href="/" className="flex items-center gap-3 text-white" aria-label="Caballero Technologies home">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-sky-300/20 bg-black sm:h-12 sm:w-12">
            <Image src={cabatechLogo} alt="Caballero Technologies logo" className="h-full w-full object-contain" />
          </div>
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="text-sm font-semibold uppercase leading-snug tracking-wide">Caballero Technologies</span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-sky-100/70">AI venture studio</span>
          </div>
        </a>

        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          <nav aria-label="Primary" className="hidden items-center gap-5 font-mono text-sm text-slate-300 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="relative transition hover:text-sky-200 group">
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-sky-300 transition-all duration-300 ease-snap group-hover:w-full" />
              </a>
            ))}
          </nav>
          <a
            href="/#contact"
            className="hidden min-h-12 items-center justify-center rounded-lg border border-sky-200/40 bg-sky-300 px-4 py-2 text-sm font-semibold text-slate-950 transition-all duration-200 ease-snap hover:-translate-y-0.5 hover:bg-white hover:shadow-glow sm:inline-flex"
          >
            Get in touch
          </a>

          <SignedOut>
            <div className="hidden items-center gap-2 sm:flex">
              <SignInButton mode="modal">
                <button
                  type="button"
                  className="min-h-12 rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-sky-300/40"
                >
                  Sign in
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button
                  type="button"
                  className="min-h-12 rounded-lg border border-sky-200/40 bg-sky-300 px-4 py-2 text-sm font-semibold text-slate-950 transition-all duration-200 ease-snap hover:-translate-y-0.5 hover:bg-white hover:shadow-glow"
                >
                  Sign up
                </button>
              </SignUpButton>
            </div>
          </SignedOut>
          <SignedIn>
            <a
              href="/dashboard"
              className="hidden min-h-12 items-center justify-center rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-sky-300/40 sm:inline-flex"
            >
              Dashboard
            </a>
            {isAdmin && (
              <a
                href="/admin"
                className="hidden min-h-12 items-center justify-center rounded-lg border border-sky-200/40 px-4 py-2 text-sm font-semibold text-sky-200 transition hover:border-sky-300/70 hover:text-white sm:inline-flex"
              >
                Admin
              </a>
            )}
            <UserButton />
          </SignedIn>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition hover:border-sky-300/40 md:hidden"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                  menuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                  menuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden md:hidden"
          >
            <div className="mt-3 flex flex-col gap-1 border-t border-white/10 pt-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-sky-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
