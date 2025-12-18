'use client';

import Image from 'next/image';

export function SecurityTransparency() {
  const features = [
    {
      id: 1,
      title: 'Advanced Verification',
      description: 'Multi-layer verification system to ensure authentic participation',
      icon: '/verification.png',
    },
    {
      id: 2,
      title: 'Anti-Bot Protection',
      description: 'AI-powered detection to prevent bot manipulation',
      icon: '/Protection.png',
    },
    {
      id: 3,
      title: 'Transparent Pools',
      description: 'All reward distributions are verifiable on-chain',
      icon: '/Pool.png',
    },
  ];

  return (
    <section className="relative bg-zinc-50 py-20 px-4 sm:px-6 lg:px-8 dark:bg-black">
      <div className="mx-auto max-w-3xl">
        {/* Main Title */}
        <h2 className="mb-12 text-center text-4xl font-bold text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
          We are built with security and transparency at our core
        </h2>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Advanced Verification */}
          <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-[#F1F5F9] p-6 transition-all hover:shadow-xl dark:border-zinc-800 dark:bg-[#1F2937]">
            {/* Icon - Top Center */}
            <div className="flex justify-center">
              <div className="h-32 w-32">
                <Image
                  src={features[0].icon}
                  alt={features[0].title}
                  width={128}
                  height={128}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            {/* Title - Left Aligned */}
            <h3 className="mb-3 text-2xl font-bold text-zinc-900 dark:text-white">
              {features[0].title}
            </h3>
            {/* Description - Left Aligned */}
            <p className="text-zinc-600 dark:text-zinc-400">
              {features[0].description}
            </p>
          </div>

          {/* Card 2: Anti-Bot Protection */}
          <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-[#F1F5F9] p-6 transition-all hover:shadow-xl dark:border-zinc-800 dark:bg-[#1F2937]">
            {/* Icon - Top Center */}
            <div className="flex justify-center">
              <div className="h-32 w-32">
                <Image
                  src={features[1].icon}
                  alt={features[1].title}
                  width={128}
                  height={128}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            {/* Title - Left Aligned */}
            <h3 className="mb-3 text-2xl font-bold text-zinc-900 dark:text-white">
              {features[1].title}
            </h3>
            {/* Description - Left Aligned */}
            <p className="text-zinc-600 dark:text-zinc-400">
              {features[1].description}
            </p>
          </div>

          {/* Card 3: Transparent Pools - Centered Below */}
          <div className="group relative col-span-1 mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-[#F1F5F9] p-6 transition-all hover:shadow-xl dark:border-zinc-800 dark:bg-[#1F2937] md:col-span-2">
            {/* Icon - Top Center */}
            <div className="flex justify-center">
              <div className="h-32 w-32">
                <Image
                  src={features[2].icon}
                  alt={features[2].title}
                  width={128}
                  height={128}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            {/* Title - Centered */}
            <h3 className="mb-3 text-center text-2xl font-bold text-zinc-900 dark:text-white">
              {features[2].title}
            </h3>
            {/* Description - Centered */}
            <p className="text-center text-zinc-600 dark:text-zinc-400">
              {features[2].description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

