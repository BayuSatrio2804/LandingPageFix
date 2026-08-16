interface DmlsVessel {
  id_kapal: string;
  nama_kapal: string;
  owner_kapal: string | null;
  tipe_kapal: string | null;
  tahun_kapal: string | null;
  gt_kapal: string | null;
}

interface DmlsVesselsResponse {
  status: number;
  message: string;
  total: number;
  data: DmlsVessel[];
}

export interface RoRoFleet {
  count: number;
  names: string[];
}

const ROMAN_VALUES: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

function romanToInt(roman: string): number {
  let total = 0;
  for (let i = 0; i < roman.length; i++) {
    const current = ROMAN_VALUES[roman[i]] ?? 0;
    const next = ROMAN_VALUES[roman[i + 1]] ?? 0;
    total += current < next ? -current : current;
  }
  return total;
}

function formatVesselName(rawName: string): string {
  const cleaned = rawName.trim().replace(/\s+/g, " ").replace(/^KMP\.\s*/i, "KMP ");
  return cleaned
    .split(" ")
    .map((word) =>
      /^[IVXLCDM]+$/i.test(word) || word.toUpperCase() === "KMP"
        ? word.toUpperCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
    )
    .join(" ");
}

export async function getRoRoFleet(): Promise<RoRoFleet | null> {
  const baseUrl = process.env.DMLS_API_BASE_URL;
  const apiKey = process.env.DMLS_API_KEY;

  if (!baseUrl || !apiKey) {
    return null;
  }

  try {
    const response = await fetch(`${baseUrl}/vessels?tipe_kapal=KMP&limit=200`, {
      headers: { "X-API-KEY": apiKey },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`DMLS API responded with ${response.status}`);
    }

    const payload = (await response.json()) as DmlsVesselsResponse;

    const dmlVessels = payload.data.filter(
      (vessel) => (vessel.owner_kapal ?? "").trim().toUpperCase() === "PT DML",
    );

    const names = dmlVessels
      .map((vessel) => ({
        formatted: formatVesselName(vessel.nama_kapal),
        romanValue: romanToInt(vessel.nama_kapal.trim().split(/\s+/).pop() ?? ""),
      }))
      .sort((a, b) => a.romanValue - b.romanValue)
      .map((entry) => entry.formatted);

    return { count: names.length, names };
  } catch (error) {
    console.error("Failed to fetch DML Ro-Ro fleet from DMLS API:", error);
    return null;
  }
}
