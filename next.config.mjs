import path from "node:path";
if (process.platform === "win32")
  process.env.NEXT_TEST_WASM_DIR = path.resolve(
    "node_modules/@next/swc-wasm-nodejs",
  );
export default {
  devIndicators: false,
  // Use the stable production domain for canonical URLs and sitemap entries.
  env: process.env.VERCEL_PROJECT_PRODUCTION_URL && !process.env.NEXT_PUBLIC_SITE_URL
    ? { NEXT_PUBLIC_SITE_URL: "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL }
    : {},
  experimental: { cpus: 3 },
  async redirects() {
    return [
      {
        source: "/vizag-city-tour",
        destination: "/vizag-tour-packages",
        permanent: true,
      },
    ];
  },
};
