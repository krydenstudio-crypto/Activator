'use client';

import Image from 'next/image';
import { useTheme } from '../theme-provider';

export function BrowserFrame() {
  const { theme } = useTheme();

  return (
    <div className="relative mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative w-full aspect-video">
        <Image
          src={theme === 'dark' ? '/Browser Frame.png' : '/Browser Frame -White.png'}
          alt="Browser Frame"
          width={1200}
          height={800}
          className="w-full h-full object-contain transition-all duration-500"
          priority
          unoptimized
        />
      </div>
    </div>
  );
}

