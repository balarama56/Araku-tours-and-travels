import path from "node:path";
if (process.platform === "win32")
  process.env.NEXT_TEST_WASM_DIR = path.resolve(
    "node_modules/@next/swc-wasm-nodejs",
  );
export default {
  devIndicators: false,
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
