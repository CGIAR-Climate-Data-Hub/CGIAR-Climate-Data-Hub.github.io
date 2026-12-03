// RFC 9727 API catalog using the RFC 9264 Linkset format.

import type { APIRoute } from "astro";
import { STAC_CATALOG_URL } from "@/site.config";

export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;

  const doc = {
    linkset: [
      {
        anchor: abs("/catalog.json"),
        "service-doc": [{ href: abs("/ai/"), type: "text/html" }],
      },
      {
        anchor: STAC_CATALOG_URL,
        "service-doc": [{ href: abs("/ai/"), type: "text/html" }],
      },
    ],
  };

  return new Response(JSON.stringify(doc, null, 2), {
    headers: {
      "Content-Type":
        'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
    },
  });
};
