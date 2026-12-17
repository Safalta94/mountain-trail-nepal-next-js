import type { HomepageCta } from "./homepage";

export type ResponsibleTourismHero = {
  title: string[];
  description: string;
  cta: HomepageCta;
  image: string;
  image_alt: string;
};

export type ResponsibleTourismIntro = {
  eyebrow: string;
  title: string[];
  paragraphs: string[];
};

export type ResponsibleTourismValues = {
  eyebrow: string;
  title: string[];
  items: {
    title: string;
    description: string;
    image: string;
    image_alt: string;
    href?: string;
  }[];
};

export type ResponsibleTourismPlanet = {
  eyebrow: string;
  title: string[];
  description: string;
  tips: string[];
  image: string;
  image_alt: string;
};

export type ResponsibleTourismTraveler = {
  eyebrow: string;
  title: string[];
  description: string;
  image: string;
  image_alt: string;
  groups: {
    type: "do" | "dont";
    title: string;
    items: {
      title: string;
      description: string;
    }[];
  }[];
};

export type ResponsibleTourismPage = {
  hero?: ResponsibleTourismHero;
  intro?: ResponsibleTourismIntro;
  values?: ResponsibleTourismValues;
  planet?: ResponsibleTourismPlanet;
  traveler?: ResponsibleTourismTraveler;
};

// Not in the CMS yet: the page shows its sample content until this returns data.
export async function getResponsibleTourismPageData(): Promise<ResponsibleTourismPage | null> {
  return null;
}
