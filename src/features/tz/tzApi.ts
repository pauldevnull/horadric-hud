import { fetch } from "@tauri-apps/plugin-http";

const SCRAPE_URL = "https://diablo2.io/tzonetracker.php";

export interface TzScrapeResult {
  currentAreaNames: string[];
  nextAreaNames: string[];
}

export async function scrapeTerrorZones(): Promise<TzScrapeResult> {
  const res = await fetch(SCRAPE_URL);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();

  // DOMParser correctly reads textContent through nested tags
  const doc = new DOMParser().parseFromString(html, "text/html");

  // Filter to real area-detail links only: /areas/some-slug-t1234.html
  // getAttribute('href') returns the raw relative value, not the resolved absolute URL
  const links = Array.from(doc.querySelectorAll<HTMLAnchorElement>('a[href*="/areas/"]'))
    .map(a => ({ href: a.getAttribute("href") ?? "", name: a.textContent?.trim() ?? "" }))
    .filter(l => /-t\d+\.html$/.test(l.href) && l.name);

  console.log("[TZ] filtered links:", links.map(l => l.name));

  if (links.length === 0) throw new Error("No TZ area links found — page structure may have changed");

  // Find each link's position in the raw HTML so we can split by timestamp
  // indexOf(href) is safe here since each area slug+ID is unique
  const positioned = links.map(l => ({ ...l, pos: html.indexOf(`"${l.href}"`) }));

  // ISO timestamps mark the start of each TZ section on the page
  const timestamps = [...html.matchAll(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z?/g)];
  console.log("[TZ] timestamps found:", timestamps.map(t => t[0]));

  if (timestamps.length < 2) {
    const ts = timestamps[0]?.index ?? 0;
    return {
      currentAreaNames: positioned.filter(l => l.pos > ts && l.pos < ts + 2000).map(l => l.name),
      nextAreaNames: [],
    };
  }

  const ts1 = timestamps[0].index!;
  const ts2 = timestamps[1].index!;

  // Current TZ = links between the two timestamps
  // Next TZ = first N links after the second timestamp (TZ sections have at most ~4 areas)
  const currentAreaNames = positioned.filter(l => l.pos > ts1 && l.pos < ts2).map(l => l.name);
  const nextAreaNames    = positioned.filter(l => l.pos > ts2).slice(0, 5).map(l => l.name);

  return { currentAreaNames, nextAreaNames };
}
