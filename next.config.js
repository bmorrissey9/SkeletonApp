/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fix OneDrive file locking issues
  outputFileTracingRoot: __dirname,
  
  // Optimize for faster builds
  experimental: {
    // Reduce build overhead
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
}

module.exports = nextConfig


