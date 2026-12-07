import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Подгружаем только те компоненты Mantine, которые реально используются.
  experimental: {
    optimizePackageImports: ['@mantine/core', '@mantine/hooks'],
  },
};

export default nextConfig;
