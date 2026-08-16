import { HomeExperience } from "@/components/experience/HomeExperience";
import { getRoRoFleet } from "@/lib/dmls-api";
import { getRoRoDestinations, getRoRoRoutePairs } from "@/lib/dutabahari-jadwal";

export default async function Home() {
  const [roRoFleet, cities, routePairs] = await Promise.all([
    getRoRoFleet(),
    getRoRoDestinations(),
    getRoRoRoutePairs(),
  ]);
  return (
    <HomeExperience
      fleetCount={roRoFleet?.count}
      fleetNames={roRoFleet?.names}
      cities={cities ?? undefined}
      routePairs={routePairs ?? undefined}
    />
  );
}
