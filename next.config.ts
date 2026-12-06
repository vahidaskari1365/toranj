import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: { unoptimized: true },
  // standalone only for self-hosted boxes (ZCode Sites); Vercel builds use its own output
  output: process.env.VERCEL ? undefined : "standalone",
  async redirects() {
    return [
      // same alias used on toranjcapital.com
      { source: "/how-to-start-investing", destination: "/risk-assessment", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/financial-advice", destination: "/services/financing", permanent: true },
      { source: "/portfolio-management", destination: "/services/portfolio-management", permanent: true },
      { source: "/taak", destination: "/services/market-making", permanent: true },
    ];
  },
};

export default nextConfig;
