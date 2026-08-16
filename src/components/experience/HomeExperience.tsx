import { ExperienceShell } from "@/components/experience/ExperienceShell";
import {
  AboutPreviewSection,
  BusinessLinesSection,
  ClosingConversionSection,
  CompanyTreePreviewSection,
  OperationalPrinciplesSection,
  PositioningSection,
} from "@/components/sections/BerandaSections";
import { FleetJourney } from "@/components/sections/FleetJourney";
import { GlobalJourney } from "@/components/sections/GlobalJourney";
import { HeroJourney } from "@/components/sections/HeroJourney";
import { TransitionLayer } from "@/components/transitions/TransitionLayer";
import { heroContent } from "@/content/dml-content";
import styles from "@/components/experience/experience.module.css";

interface HomeExperienceProps {
  fleetCount?: number;
  fleetNames?: string[];
  cities?: string[];
  routePairs?: { from: string; to: string }[];
}

export function HomeExperience({ fleetCount, fleetNames, cities, routePairs }: HomeExperienceProps) {
  const factTitle = fleetCount ? `${fleetCount} Armada` : undefined;

  return (
    <ExperienceShell>
      <div className={styles.experience}>
        <TransitionLayer />
        <main>
          <HeroJourney content={heroContent} />
          <PositioningSection />
          <BusinessLinesSection />
          <FleetJourney fleetCount={fleetCount} fleetNames={fleetNames} />
          <GlobalJourney cities={cities} factTitle={factTitle} routePairs={routePairs} />
          <AboutPreviewSection />
          <CompanyTreePreviewSection />
          <OperationalPrinciplesSection />
          <ClosingConversionSection />
        </main>
      </div>
    </ExperienceShell>
  );
}
