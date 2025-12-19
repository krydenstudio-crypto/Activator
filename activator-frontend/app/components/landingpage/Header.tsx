'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ThemeToggle } from '../theme-toggle';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <Image
              src="/Activator-logo.png"
              alt="Activator Logo"
              width={160}
              height={56}
              className="h-12 w-auto font-bold drop-shadow-md dark:invert-0 sm:h-14 lg:h-16"
              priority
              style={{ filter: 'contrast(1.15) brightness(0.9)' }}
            />
          </Link>
        </div>

        {/* Navigation Links - Centered (Desktop) */}
        <div className="hidden items-center space-x-8 md:flex">
          <Link
            href="#how-it-works"
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            How it works
          </Link>
          <Link
            href="#campaigns"
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            Campaigns
          </Link>
          <Link
            href="#integrations"
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            Integrations
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            Pricing
          </Link>
        </div>

        {/* Right side: Theme Toggle + Launch Button */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button */}
          <ThemeToggle variant="header" />

          {/* Launch the app Button */}
          <Link
            href="/app"
            className="hidden rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-200 dark:bg-white dark:text-black dark:hover:bg-zinc-700 sm:block"
          >
            Launch the app
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden rounded-lg p-2 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-zinc-200 dark:border-zinc-800 md:hidden">
          <div className="space-y-1 px-4 pb-4 pt-2">
            <Link
              href="#how-it-works"
              className="block rounded-lg px-3 py-2 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              How it works
            </Link>
            <Link
              href="#campaigns"
              className="block rounded-lg px-3 py-2 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              Campaigns
            </Link>
            <Link
              href="#integrations"
              className="block rounded-lg px-3 py-2 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              Integrations
            </Link>
            <Link
              href="#pricing"
              className="block rounded-lg px-3 py-2 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/app"
              className="block rounded-lg bg-zinc-100 px-3 py-2 text-base font-medium text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700 mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Launch the app
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

