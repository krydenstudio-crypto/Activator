'use client';

import { useState } from 'react';
import Image from 'next/image';

export function BuiltForEveryone() {
  const [activeTab, setActiveTab] = useState<'projects' | 'users'>('projects');

  const projectsContent = {
    title: 'Launch & Scale Communities',
    features: [
      'Multi-platform campaign management',
      'Automated verification and rewards',
      'Real-time analytics and insights',
      'Anti-bot protection and fraud detection',
    ],
  };

  const usersContent = {
    title: 'Join & Earn Rewards',
    features: [
      'Participate in exciting campaigns',
      'Earn tokens and rewards',
      'Track your progress',
      'Connect with communities',
    ],
  };

  const content = activeTab === 'projects' ? projectsContent : usersContent;

  return (
    <section className="relative bg-zinc-50 py-20 px-4 sm:px-6 lg:px-8 dark:bg-black">
      <div className="mx-auto max-w-4xl lg:max-w-5xl">
        {/* Main Title */}
        <h2 className="mb-8 text-center text-4xl font-bold text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
          Built for everyone
        </h2>

        {/* Tabs */}
        <div className="mb-12 flex justify-center gap-4">
          <button
            onClick={() => setActiveTab('projects')}
            className={`rounded-lg px-6 py-3 text-base font-semibold transition-all ${
              activeTab === 'projects'
                ? 'border-2 border-zinc-900 bg-white text-zinc-900 dark:border-white dark:bg-white dark:text-zinc-900'
                : 'border-2 border-transparent bg-transparent text-zinc-900 dark:text-white'
            }`}
          >
            For projects
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`rounded-lg px-6 py-3 text-base font-semibold transition-all ${
              activeTab === 'users'
                ? 'border-2 border-zinc-900 bg-white text-zinc-900 dark:border-white dark:bg-white dark:text-zinc-900'
                : 'border-2 border-transparent bg-transparent text-zinc-900 dark:text-white'
            }`}
          >
            For users
          </button>
        </div>

        {/* Main Content Card */}
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-[#F1F5F9] dark:border-zinc-600 dark:bg-[#1F2937]">
          <div className="flex flex-col lg:flex-row">
            {/* Left Side - Text Content */}
            <div className="flex-1 p-8 lg:p-12">
              <h3 className="mb-6 text-3xl font-bold text-zinc-900 dark:text-white sm:text-4xl lg:text-5xl">
                {content.title}
              </h3>
              <ul className="space-y-4">
                {content.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-3 mt-1 text-zinc-900 dark:text-white">•</span>
                    <span className="text-lg text-zinc-700 dark:text-zinc-200">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Side - Chart Image */}
            <div className="relative h-64 w-full shrink-0 bg-transparent lg:h-auto lg:w-1/2">
              <Image
                src="/Chart.png"
                alt="Analytics chart"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

