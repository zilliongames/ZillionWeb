import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "play-lh.googleusercontent.com" },
      { protocol: "https", hostname: "img.youtube.com" },
    ],
  },
  // 언어 없는 기존 주소는 한국어 페이지로 이동
  async redirects() {
    return [
      { source: "/privacy", destination: "/privacy/kr", permanent: false },
      { source: "/terms", destination: "/terms/kr", permanent: false },
    ];
  },
};

export default nextConfig;
