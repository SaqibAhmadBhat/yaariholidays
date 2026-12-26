import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [480, 768, 1024, 1440],
    imageSizes: [64, 192, 384, 640],
  },
  poweredByHeader: false,
};

export default nextConfig;
