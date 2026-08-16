const JADWAL_URL = "https://dutabahari.id/jadwal";
const BROWSER_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

interface DutabahariRoute {
  id: number;
  name: string;
}

export interface RoutePair {
  from: string;
  to: string;
}

function toTitleCase(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

function formatCity(raw: string): string {
  return raw.trim().split(" ").map(toTitleCase).join(" ");
}

async function fetchDutabahariRoutes(): Promise<DutabahariRoute[]> {
  const response = await fetch(JADWAL_URL, {
    headers: { "User-Agent": BROWSER_USER_AGENT },
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`dutabahari.id/jadwal responded with ${response.status}`);
  }

  const html = await response.text();
  const match = html.match(/const routesData = (\[.*?\]);/);
  if (!match) {
    throw new Error("routesData not found in dutabahari.id/jadwal page source");
  }

  return JSON.parse(match[1]) as DutabahariRoute[];
}

export async function getRoRoDestinations(): Promise<string[] | null> {
  try {
    const routes = await fetchDutabahariRoutes();
    const cities = new Set<string>();
    for (const route of routes) {
      for (const city of route.name.split(" - ")) {
        cities.add(formatCity(city));
      }
    }
    return Array.from(cities).sort();
  } catch (error) {
    console.error("Failed to fetch Ro-Ro destinations from dutabahari.id/jadwal:", error);
    return null;
  }
}

export async function getRoRoRoutePairs(): Promise<RoutePair[] | null> {
  try {
    const routes = await fetchDutabahariRoutes();
    const seen = new Set<string>();
    const pairs: RoutePair[] = [];

    for (const route of routes) {
      const [rawFrom, rawTo] = route.name.split(" - ");
      if (!rawFrom || !rawTo) continue;

      const from = formatCity(rawFrom);
      const to = formatCity(rawTo);
      const key = [from, to].sort().join("|");
      if (seen.has(key)) continue;

      seen.add(key);
      pairs.push({ from, to });
    }

    return pairs;
  } catch (error) {
    console.error("Failed to fetch Ro-Ro route pairs from dutabahari.id/jadwal:", error);
    return null;
  }
}
