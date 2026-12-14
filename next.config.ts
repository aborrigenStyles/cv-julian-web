import type { NextConfig } from "next";

// App Hosting (por defecto): Next normal con servidor.
// Exportación estática opcional (Firebase Hosting clásico): STATIC_EXPORT=1 npm run build
const nextConfig: NextConfig = {
  ...(process.env.STATIC_EXPORT === "1" ? { output: "export" as const, trailingSlash: true } : {}),
  images: { unoptimized: true },
};

export default nextConfig;
