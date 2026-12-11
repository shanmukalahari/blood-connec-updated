/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  allowedDevOrigins: [
    '**.asia-east1.run.app',
    '**.run.app',
    'ais-dev-knq24td6vynkbn6uba5zwo-1034525096887.asia-east1.run.app',
    'ais-pre-knq24td6vynkbn6uba5zwo-1034525096887.asia-east1.run.app',
  ],
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
    ] }]
  },
}
export default nextConfig
