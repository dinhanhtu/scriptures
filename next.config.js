/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ignore legacy .js duplicates in pages/ so builds deterministically use .tsx/.ts routes.
  pageExtensions: ["tsx", "ts"],
};

module.exports = nextConfig;
