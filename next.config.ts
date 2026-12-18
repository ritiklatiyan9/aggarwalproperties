import type { NextConfig } from 'next'

// A plain static folder in /out: any host can serve it, no Node server needed.
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
}
export default config
