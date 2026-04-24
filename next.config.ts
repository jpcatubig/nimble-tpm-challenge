import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  devIndicators: false,
  // Allow reading content files from one level up
  experimental: {},
  // Needed for react-markdown and mermaid (client-only)
  serverExternalPackages: ['mermaid'],
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
}

export default nextConfig
