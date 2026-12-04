import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // L'ancienne page /cv decrivait le BTS : le CV a jour est le PDF dans public/.
  async redirects() {
    return [
      {
        source: "/cv",
        destination: "/CV-Mattias-Mathevon.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
