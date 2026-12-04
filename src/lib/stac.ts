// Links from the site to the published STAC catalog.
//
// The catalog is derived from the records by the cdh-catalog publishing
// workflow, so records never store STAC URLs. The site reads the published
// root once per build and only links a collection that root lists.
import { STAC_CATALOG_URL } from "@/site.config";

// The address of every collection the published catalog lists. Not every
// record becomes one (a record with no bbox doesn't), so only these are linked.
async function publishedCollections() {
  const response = await fetch(STAC_CATALOG_URL, {
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`${STAC_CATALOG_URL}: ${response.status}`);
  const catalog: { links: { rel: string; href: string }[] } =
    await response.json();
  return new Set(
    catalog.links
      .filter((link) => link.rel === "child")
      .map((link) => new URL(link.href, STAC_CATALOG_URL).href),
  );
}

// A deploy that silently dropped every STAC link would go unnoticed, so CI
// stops instead; local work carries on without them.
const collections = await publishedCollections().catch((error) => {
  if (process.env.CI) throw error;
  console.warn(`STAC catalog not read (${error}): no STAC links`);
  return new Set<string>();
});

export function stacCollectionUrl(d: { id: string; deprecated: boolean }) {
  // Releases share one id and the collection describes the current one
  if (d.deprecated) return undefined;
  // The publishing layout: <catalog folder>/<id>/collection.json
  const url = new URL(`${d.id}/collection.json`, STAC_CATALOG_URL).href;
  return collections.has(url) ? url : undefined;
}
