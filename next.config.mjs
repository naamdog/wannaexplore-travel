/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "www.wannaexplore.com" },
      { protocol: "https", hostname: "wannaexplore.com" },
    ],
  },
};

export default nextConfig;
