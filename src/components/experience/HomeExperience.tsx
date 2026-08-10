"use client";

import { useCallback, useState } from "react";
import { ExperienceShell } from "@/components/experience/ExperienceShell";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BookingOverlay } from "@/components/overlays/BookingOverlay";
import { AboutSection } from "@/components/sections/AboutSection";
import { AircraftSpecs } from "@/components/sections/AircraftSpecs";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { FleetJourney } from "@/components/sections/FleetJourney";
import { FlightDataStrip } from "@/components/sections/FlightDataStrip";
import { GlobalJourney } from "@/components/sections/GlobalJourney";
import { HeroJourney } from "@/components/sections/HeroJourney";
import { TransitionLayer } from "@/components/transitions/TransitionLayer";
import type { SiteContent } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

export function HomeExperience({ content }: { content: SiteContent }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const openBooking = useCallback(() => setBookingOpen(true), []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  return (
    <ExperienceShell>
      <div data-barba="wrapper" className={styles.experience}>
        <TransitionLayer />
        <SiteHeader navigation={content.navigation} contact={content.contact} />
        <main data-barba="container" data-barba-namespace="home">
          <HeroJourney content={content.hero} onBook={openBooking} />
          <AboutSection content={content.about} />
          <FleetJourney aircraft={content.aircraft} />
          <AircraftSpecs aircraft={content.aircraft} />
          <BenefitsSection benefits={content.benefits} />
          <FlightDataStrip content={content.flightData} />
          <GlobalJourney content={content.global} />
          <SiteFooter contact={content.contact} />
        </main>
        <BookingOverlay open={bookingOpen} onClose={closeBooking} />
      </div>
    </ExperienceShell>
  );
}
