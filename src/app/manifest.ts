import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shopping Helpdesk",
    short_name: "Helpdesk",
    description: "Independent guidance for online shopping questions.",
    start_url: "/",
    display: "browser",
    background_color: "#FFF8F1",
    theme_color: "#C2410C",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
