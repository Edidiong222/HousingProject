/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com"
      },
      // Allows user-uploaded images from Cloudinary, Imgur, or other hosts
      {
        protocol: "https",
        hostname: "**"
      },
      {
        protocol: "https",
        hostname: "*.supabase.co" // 👈 Allows images hosted on Supabase Storage
      }
    ]
  }
};

module.exports = nextConfig;