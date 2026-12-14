import type { NextConfig } from "next";

// Set by the GitHub Pages workflow to the repo name, e.g. "/ucc-cricket-demo",
// so every route, asset and Link resolves under https://<owner>.github.io/<repo>/.
// Leave unset (or "") to build for the root of a domain.
const basePath = process.env.BASE_PATH?.replace(/\/$/, "") || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  trailingSlash: true,
  images: {
    // Static export has no Image Optimization server; render plain <img> tags.
    unoptimized: true,
  },
  // `unoptimized` images render a plain <img src> with no basePath prefix of
  // its own, so expose basePath to client code that builds public/ asset URLs.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
