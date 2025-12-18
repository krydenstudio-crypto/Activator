'use client';

import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  const companyLinks = [
    { label: 'Web app', href: '/app' },
    { label: 'About us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Terms of use', href: '/terms' },
    { label: 'Privacy policy', href: '/privacy' },
  ];

  const resourcesLinks = [
    { label: 'Github', href: 'https://github.com' },
    { label: 'Documentation', href: '/docs' },
    { label: 'Blog', href: '/blog' },
    { label: 'Brand assets', href: '/brand' },
  ];

  return (
    <footer className="relative bg-zinc-50 px-4 sm:px-6 lg:px-8 dark:bg-black pt-0">
      <div className="relative mx-auto max-w-7xl">
        {/* Footer Image - Absolutely positioned to overlap FAQ */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl z-10">
          <div className="relative h-96 w-full lg:h-[500px]">
            <Image
              src="/footer.png"
              alt="Footer"
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 1536px"
            />
          </div>
        </div>

        {/* Spacer for the overlapping image */}
        <div className="h-40 lg:h-52" />

        {/* Footer Content */}
        <div className="relative z-10 flex flex-col gap-8 pt-0 pb-12 lg:flex-row lg:justify-between">
          {/* Left Side - Logo and Info */}
          <div>
            {/* Logo and Brand */}
            <div className="mb-4 flex items-center gap-3">
              <div className="relative h-10 w-10">
                <Image
                  src="/Activator-logo.png"
                  alt="Activator Logo"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="text-2xl font-bold text-zinc-900 dark:text-white">
                Activators.io
              </span>
            </div>

            {/* Description */}
            <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
              Activate communities across Web3 platforms with powerful campaign tools.
            </p>

            {/* Social Media Icons */}
            <div className="flex gap-4">
              {/* X/Twitter Icon */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                aria-label="X (Twitter)"
              >
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* Telegram Icon */}
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                aria-label="Telegram"
              >
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.193l-1.87 8.81c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.053 5.56-5.022c.24-.213-.054-.334-.373-.12l-6.87 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Side - Links at the edge */}
          <div className="grid grid-cols-2 gap-8 lg:ml-auto">
            {/* Company Column */}
            <div>
              <h3 className="mb-4 text-sm font-semibold text-zinc-900 dark:text-white">
                Company
              </h3>
              <ul className="space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Column */}
            <div>
              <h3 className="mb-4 text-sm font-semibold text-zinc-900 dark:text-white">
                Resources
              </h3>
              <ul className="space-y-3">
                {resourcesLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

