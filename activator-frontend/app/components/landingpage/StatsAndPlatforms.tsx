'use client';

import Link from 'next/link';

export function StatsAndPlatforms() {
  const stats = [
    { value: '2,500', label: 'Campaign run' },
    { value: '$1.2M', label: 'Rewards distributed' },
    { value: '150K+', label: 'Active users' },
  ];

  const platforms = [
    {
      name: 'X (Twitter)',
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      href: '#',
    },
    {
      name: 'Farcaster',
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
        </svg>
      ),
      href: '#',
    },
    {
      name: 'Telegram',
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161l-1.87 8.8c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.12l-6.87 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z" />
        </svg>
      ),
      href: '#',
    },
    {
      name: 'Base',
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <rect width="18" height="18" x="3" y="3" rx="2" />
        </svg>
      ),
      href: '#',
    },
  ];

  return (
    <div className="relative mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Statistics Section */}
      <div className="mb-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-5xl font-bold text-zinc-900 dark:text-white sm:text-6xl">
              {stat.value}
            </div>
            <div className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Platform Links Section */}
      <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
        {platforms.map((platform, index) => (
          <Link
            key={index}
            href={platform.href}
            className="flex items-center gap-2 text-lg font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            <span className="shrink-0">{platform.icon}</span>
            <span>{platform.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

