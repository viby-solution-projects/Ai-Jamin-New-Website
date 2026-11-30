/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "the-world.in",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/Non-Agricultural%201.jpg",
        destination: "/non-Agricultural%201.jpg",
      },
      {
        source: "/Non-Agricultural 1.jpg",
        destination: "/non-Agricultural%201.jpg",
      },
    ];
  },
};

export default nextConfig;
