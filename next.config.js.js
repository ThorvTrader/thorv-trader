/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com', 'your-supabase-storage-url.supabase.co'],
  },
  experimental: {
    serverActions: true,
  },
}

module.exports = nextConfig