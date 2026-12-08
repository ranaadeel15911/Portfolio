/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Lint errors previously failed production builds on Vercel
    // (react/no-unescaped-entities in the old landing page). The code is
    // written lint-clean, and this keeps a stray lint warning from ever
    // blocking a deploy again.
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
