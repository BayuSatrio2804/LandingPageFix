export type ContentStatus = "verified" | "needs-approval" | "placeholder";

export interface Fact {
  label: string;
  value: string;
  source?: string;
  status: ContentStatus;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  status: ContentStatus;
}

export type CompanyRelation =
  | "parent"
  | "subsidiary"
  | "affiliate"
  | "business-unit"
  | "platform";

export interface CompanyNode {
  id: string;
  legalName: string;
  displayName: string;
  relation: CompanyRelation;
  description?: string;
  href?: string;
  verified: boolean;
}

export interface BusinessLineSummary {
  slug: "oil-fuel" | "ro-ro";
  label: string;
  tagline: string;
  description: string;
  href: string;
  media: string;
  alt: string;
  cta: string;
}

export interface FleetCategory {
  name: string;
  capacity: string;
  status: ContentStatus;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface OfficeInfo {
  label: string;
  address: string;
  status: ContentStatus;
}

export interface SiteMeta {
  companyName: string;
  companyShort: string;
  foundedYear: string;
  baseCity: string;
  groupAffiliation: string;
}
