import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Le site tourne sous Node chez Hostinger : le .htaccess n'est plus appliqué,
  // la redirection vers www se fait donc ici.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "carolinemagri.fr" }],
        destination: "https://www.carolinemagri.fr/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
