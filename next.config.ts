import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is one static page: build plain files into ./out, served by Cloudflare.
  output: "export",
};

export default nextConfig;
