import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 defaults qualities to [75]; allow a higher tier for the hero so the
    // large portrait crop on mobile shows fewer compression artifacts.
    qualities: [75, 90],
  },
};

export default nextConfig;
