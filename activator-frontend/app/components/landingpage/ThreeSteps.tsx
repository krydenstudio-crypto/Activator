'use client';

import Link from 'next/link';
import Image from 'next/image';

export function ThreeSteps() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl lg:max-w-5xl">
        {/* Main Title */}
        <h2 className="mb-16 text-center text-4xl font-bold text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
          Activate your community in just 3 easy steps
        </h2>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Step 1 */}
          <div className="group relative w-full overflow-hidden rounded-2xl border border-zinc-200 bg-[#F1F5F9] p-5 transition-all hover:shadow-xl dark:border-zinc-800 dark:bg-[#1F2937]">
            {/* Step Label */}
            <div className="mb-3 inline-block rounded-lg bg-zinc-200 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              Step 1
            </div>

            {/* Title */}
            <h3 className="mb-2 text-xl font-bold text-zinc-900 dark:text-white">
              Launch and Set up
            </h3>

            {/* Description */}
            <p className="mb-4 text-zinc-600 dark:text-zinc-400">
              Create your campaign with custom rules, <br /> rewards, and target communities across <br /> multiple platforms.
            </p>

            {/* Graphic */}
            <div className="relative h-40 w-full">
              <Image
                src="/Step1.png"
                alt="Launch and Set up"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Step 2 */}
          <div className="group relative w-full overflow-hidden rounded-2xl border border-zinc-200 bg-[#F1F5F9] p-5 transition-all hover:shadow-xl dark:border-zinc-800 dark:bg-[#1F2937]">
            {/* Step Label */}
            <div className="mb-3 inline-block rounded-lg bg-zinc-200 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              Step 2
            </div>

            {/* Title */}
            <h3 className="mb-2 text-xl font-bold text-zinc-900 dark:text-white">
              Time for Engagements
            </h3>

            {/* Description */}
            <p className="mb-4 text-zinc-600 dark:text-zinc-400">
              Users participate through various <br /> activities like posting, joining <br />communities, and completing challenges.
            </p>

            {/* Graphic */}
            <div className="relative h-40 w-full">
              <Image
                src="/Step2.png"
                alt="Time for Engagements"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Step 3 - Full Width */}
          <div className="group relative col-span-1 w-full overflow-hidden rounded-2xl border border-zinc-200 bg-[#F1F5F9] p-5 transition-all hover:shadow-xl dark:border-zinc-800 dark:bg-[#1F2937] lg:col-span-2">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
              {/* Left Side - Text Content */}
              <div className="flex-1">
                {/* Step Label */}
                <div className="mb-3 inline-block rounded-lg bg-zinc-200 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  Step 3
                </div>

                {/* Title */}
                <h3 className="mb-2 text-xl font-bold text-zinc-900 dark:text-white">
                  Verify and Gain Rewards
                </h3>

                {/* Description */}
                <p className="mb-4 text-zinc-600 dark:text-zinc-400">
                  Automatically verify actions and distribute <br /> rewards transparently through smart <br />contracts.
                </p>

                {/* Button */}
                <Link
                  href="/app"
                  className="inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700"
                >
                  Get Started
                </Link>
              </div>

              {/* Right Side - Graphic */}
              <div className="relative h-40 w-full flex-shrink-0 lg:h-56 lg:w-1/3">
                <Image
                  src="/Step3.png"
                  alt="Verify and Gain Rewards"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

