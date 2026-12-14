/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = { ...config.resolve.fallback, fs: false, path: false, crypto: false };
    }
    return config;
  },
  // Wajib di Next.js 14: path dinamis (path.join + fs.readFileSync) ke file
  // .wasm sering tidak terdeteksi otomatis oleh file tracer Vercel, jadi
  // file ini harus disebut eksplisit supaya ikut dibundel ke serverless function.
  experimental: {
    outputFileTracingIncludes: {
      "/api/login": ["./node_modules/sql.js/dist/sql-wasm.wasm"],
    },
  },
};

module.exports = nextConfig;

