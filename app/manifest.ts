import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Afenda Metadata",
    short_name: "Afenda",
    description:
      "AFENDA catalog layer—glossary, entities, field kits, and slices. Versioned metadata for IDEs and CI.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#14b8a6",
    icons: [
      {
        src: "/brand/afenda-mark.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/brand/afenda-touch-icon.svg",
        sizes: "132x132",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
