import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**"
      },
      {
        protocol: "https",
        hostname: "d13cpnjyh82aqz.cloudfront.net",
        pathname: "/**"
      },
      {
        protocol: "https",
        hostname: "aris3.udsm.ac.tz",
        pathname: "/uploaded_files/**"
      }
    ]
  }
};

export default nextConfig;
