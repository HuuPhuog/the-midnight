import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Cho phép load ảnh từ các domain phổ biến
    // Thêm domain mới vào đây khi cần
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "i.imgur.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "**.supabase.co" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" }, // Google OAuth avatars
    ],
  },

  // Tắt source maps trong production để giảm bundle size
  productionBrowserSourceMaps: false,
};

export default nextConfig;
