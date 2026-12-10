import { API_ENDPOINTS } from "./endpoints";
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

const USE_MOCK_DATA = true;

export async function getResponsibleTourismPageData(): Promise<ResponsibleTourismPage | null> {
  if (USE_MOCK_DATA) return null;

  try {
    const response = await fetch(API_ENDPOINTS.responsibleTourism, {
      cache: "no-store",
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data: ResponsibleTourismPage;
    };

    return payload.success ? payload.data : null;
  } catch {
    return null;
  }
}