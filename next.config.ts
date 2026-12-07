import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.MBCT_STATIC_EXPORT === '1' ? { output: 'export' as const } : {}),
  turbopack: {
    root: __dirname,
  },
  images: {
    // Existing local images are resized/compressed ahead of deployment.
    unoptimized: true,
  },
  webpack(config, { isServer }) {
    if (!isServer && config.optimization?.splitChunks) {
      const sc = config.optimization.splitChunks;
      sc.maxInitialRequests = 4;
      sc.minSize = 50000;
      if (sc.cacheGroups && typeof sc.cacheGroups === 'object') {
        const groups = sc.cacheGroups as Record<string, unknown>;
        if (groups.lib && typeof groups.lib === 'object') {
          (groups.lib as Record<string, unknown>).minSize = 60000;
        }
        if (groups.commons && typeof groups.commons === 'object') {
          (groups.commons as Record<string, unknown>).minSize = 50000;
        }
      }
    }
    return config;
  },
  async redirects() {
    const httpsUpgrade = {
      has: [{ type: 'header' as const, key: 'x-forwarded-proto', value: 'http' }],
      permanent: true,
    }
    return [
      { source: '/', ...httpsUpgrade, destination: 'https://www.marvelbros.com/' },
      { source: '/:path*', ...httpsUpgrade, destination: 'https://www.marvelbros.com/:path*' },
      { source: '/hangye', destination: '/zh/knowledge', permanent: true },
      { source: '/:lang(zh|en)/hangye', destination: '/:lang/knowledge', permanent: true },
      { source: '/gxjzd', destination: '/zh/lean', permanent: true },
      { source: '/:lang(zh|en)/gxjzd', destination: '/:lang/lean', permanent: true },
      { source: '/lean', destination: '/zh/lean', permanent: true },
      { source: '/:lang(zh|en)/knowledge/hotel-ramp-up-sequence-2026-05-23', destination: '/:lang/lean/article/new-hotel-ramp-up-sequence-2026-05-23', permanent: true },
      { source: '/solutions', destination: '/zh/services', permanent: true },
      { source: '/:lang(zh|en)/solutions', destination: '/:lang/services', permanent: true },
      {
        source: '/:lang/services',
        has: [{ type: 'query', key: 'category' }],
        destination: '/:lang/services',
        permanent: true,
      },
      {
        source: '/:lang/contact-us',
        destination: '/:lang/contact',
        permanent: true,
      },
      {
        source: '/:lang/get-plan',
        destination: '/:lang/contact?type=plan',
        permanent: true,
      },
      {
        source: '/:lang/insights',
        destination: '/:lang/knowledge',
        permanent: true,
      },
      {
        source: '/:lang/industry',
        destination: '/:lang/knowledge',
        permanent: true,
      },
      {
        source: '/:lang/case-studies',
        destination: '/:lang/cases',
        permanent: true,
      },
      {
        source: '/articles/hotel-renovation',
        destination: '/zh/hotel-renovation',
        statusCode: 301,
      },
      {
        source: '/:lang(zh|en)/hotel-revenue',
        destination: '/:lang/hotel-operation-improvement',
        statusCode: 301,
      },
      {
        source: '/:lang(zh|en)/hotel-preopening',
        destination: '/:lang/hotel-opening',
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
