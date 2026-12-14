import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Julián Briseño, Desarrollador Fullstack Senior",
    short_name: "Julián Briseño",
    start_url: "/",
    display: "standalone",
    background_color: "#0C1628",
    theme_color: "#0C1628",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
