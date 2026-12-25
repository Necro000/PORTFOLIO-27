import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name} — ${PROFILE.role}`,
    short_name: `${PROFILE.monogram}. Portfolio`,
    description: PROFILE.subtitle,
    start_url: "/",
    display: "standalone",
    background_color: "#F6F2E9",
    theme_color: "#F6F2E9",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
