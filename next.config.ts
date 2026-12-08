import type { NextConfig } from "next";

/* Not a static export any more: /api/cv must run on the server to check
   the visitor's address before serving the CV from /private. */
const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    '/api/cv': ['./private/**/*'],
  },
};

export default nextConfig;
