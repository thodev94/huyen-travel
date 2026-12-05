/** @type {import('next').NextConfig} */
const isCloudflarePagesBuild = process.env.CLOUDFLARE_PAGES === '1';

const nextConfig = {
  reactStrictMode: true,
  ...(isCloudflarePagesBuild ? { output: 'export' } : {}),
  experimental: {
    agentUpgrade: 'security'
  },
  images: {
    unoptimized: isCloudflarePagesBuild,
    qualities: [70, 75, 82],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' }
    ]
  }
};

module.exports = nextConfig;
