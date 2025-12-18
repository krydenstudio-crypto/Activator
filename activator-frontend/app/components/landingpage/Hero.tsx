'use client';

import Link from 'next/link';
import { BrowserFrame } from './BrowserFrame';
import { StatsAndPlatforms } from './StatsAndPlatforms';

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        {/* Main Headline */}
        <h1 className="text-4xl font-bold tracking-tight leading-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
          <span className="block">Activate Community.</span>
          <span className="block mt-2 whitespace-nowrap">Grow on X, Farcaster, and Base.</span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400 sm:text-xl">
          Build engaged communities with multi-channel campaigns that drive real growth across Web3 platforms.
        </p>

        {/* Call-to-Action Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-8 sm:flex-row">
          {/* Launch the app Button - Solid */}
          <Link
            href="/app"
            className="w-full rounded-lg bg-black px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-100 sm:w-auto"
          >
            Launch the app
          </Link>

          {/* Watch a demo Button - Outline */}
          <Link
            href="#demo"
            className="w-full rounded-lg border-2 border-zinc-900 bg-transparent px-6 py-3 text-base font-semibold text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black sm:w-auto"
          >
            Watch a demo
          </Link>
        </div>

        {/* Browser Frame Component */}
        <BrowserFrame />

        {/* Stats and Platforms Component */}
        <StatsAndPlatforms />
      </div>
    </section>
  );
}

