export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface AircraftStat {
  label: string;
  value: string;
  unitPower?: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  media: string;
  alt: string;
}

export interface CityItem {
  name: string;
  latitude?: number;
  longitude?: number;
}

export interface AssetRecord {
  url: string;
  kind: "image" | "video" | "svg" | "lottie" | "font" | "seo";
  width?: number;
  height?: number;
  alt?: string;
  section: string;
  layer: string;
  localPath: string;
}

export interface SiteContent {
  navigation: NavItem[];
  hero: {
    leftTitle: string;
    rightTitle: string;
    kicker: string;
    description: string;
  };
  about: {
    statement: string;
    features: FeatureItem[];
  };
  aircraft: {
    eyebrow: string;
    title: string;
    model: string;
    subtitle: string;
    description: string;
    detailTitle: string;
    detailEyebrow: string;
    detailDescription: string;
    stats: AircraftStat[];
  };
  benefits: BenefitItem[];
  flightData: {
    countries: string;
    base: string;
  };
  global: {
    title: string;
    cities: CityItem[];
    factTitle: string;
    factLabel: string;
    factDescription: string;
  };
  contact: {
    statement: string;
    email: string;
    phoneLabel: string;
    phoneHref: string;
    privacyHref: string;
    agencyHref: string;
  };
}

export interface BookingInput {
  name: string;
  email: string;
  phone: string;
  arriving: string;
  consent: boolean;
}

export type BookingErrors = Partial<Record<keyof BookingInput, string>>;

