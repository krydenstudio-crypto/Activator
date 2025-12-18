'use client';

import Image from 'next/image';

export function ComprehensiveTools() {
  return (
    <section className="relative bg-zinc-50 py-20 px-4 sm:px-6 lg:px-8 dark:bg-black">
      <div className="mx-auto max-w-4xl lg:max-w-5xl">
        {/* Title */}
        <h2 className="mb-16 text-center text-4xl font-bold text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
          Comprehensive tools to grow across all platforms
        </h2>

        {/* Main Content Area with Background Image */}
        <div className="relative mx-auto aspect-square max-w-5xl overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/content.png"
              alt="Comprehensive tools diagram"
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 1280px"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

