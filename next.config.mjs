/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // Me crea el OUT
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
