import type { NextConfig } from "next";
const config: NextConfig = { reactStrictMode: true, devIndicators: false, turbopack: { root: import.meta.dirname } };
export default config;
