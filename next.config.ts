import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   output: "export",          // obrigatório para GitHub Pages
  basePath: "/academia33",   // nome EXATO do seu repositório
  distDir: "dist",           // força gerar a pasta dist
};

export default nextConfig;
