import type { NextConfig } from "next";

const config: NextConfig = {
  experimental: {
    // TypeScript 5 supplies the compiler API that Next.js can use directly.
    useTypeScriptCli: false,
  },
};

export default config;
