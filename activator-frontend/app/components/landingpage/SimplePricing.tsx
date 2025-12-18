'use client';

import Link from 'next/link';

export function SimplePricing() {
  return (
    <section className="relative bg-zinc-50 py-20 px-4 sm:px-6 lg:px-8 dark:bg-black">
      <div className="mx-auto max-w-4xl lg:max-w-5xl">
        {/* Main Title */}
        <h2 className="mb-12 text-center text-4xl font-bold text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
          Our simple pricing
        </h2>

        {/* Pricing Card */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-zinc-200 bg-[#F1F5F9] p-8 dark:border-zinc-800 dark:bg-[#1F2937] sm:p-12">
          {/* Percentage */}
          <div className="mb-4 text-center text-5xl font-bold text-zinc-900 dark:text-white sm:text-6xl lg:text-7xl">
            10%
          </div>

          {/* Platform Fee Description */}
          <p className="mb-3 text-center text-lg text-zinc-700 dark:text-zinc-200 sm:text-xl">
            Platform fee on successful campaigns
          </p>

          {/* Subtitle */}
          <p className="mb-8 text-center text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
            Pay only when your campaigns deliver results
          </p>

          {/* Subscription Plans Button */}
          <div className="flex justify-center">
            <button className="rounded-lg border-2 border-zinc-900 bg-transparent px-6 py-3 text-base font-semibold text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-zinc-900">
              Subscription plans are coming soon!
            </button>
          </div>
        </div>

        {/* Start a Campaign Button */}
        <div className="flex justify-center">
          <Link
            href="/app"
            className="rounded-lg bg-white px-8 py-3 text-base font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
          >
            Start a campaign
          </Link>
        </div>
      </div>
    </section>
  );
}

