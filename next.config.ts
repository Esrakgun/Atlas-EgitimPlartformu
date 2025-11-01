// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   images: {
//     domains: [
//       "static.bianet.org",
//       "img.internethaber.com",
//       "n.bytvi.com",
//       "www.yenimesaj.com.tr",
//     ],
//   },
// };

// export default nextConfig;


import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // ✅ tüm domainleri kabul eder
      },
    ],
  },
};

export default nextConfig;
