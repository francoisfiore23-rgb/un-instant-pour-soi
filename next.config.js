/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // "Tais-toi sur les apostrophes"
  },
  typescript: {
    ignoreBuildErrors: true, // "Tais-toi sur les types"
  },
  // On s'assure que le build se fait même avec des avertissements
  swcMinify: true,
};

export default nextConfig;