/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['res.cloudinary.com', 'ipfs.io'],
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || '',
    NEXT_PUBLIC_DAO_URL: process.env.NEXT_PUBLIC_DAO_URL || 'https://chaseway132.github.io/mwanachi-charity-dao/',
  },
}

module.exports = nextConfig

