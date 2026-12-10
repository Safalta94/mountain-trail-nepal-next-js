import type { ServiceGuides } from "@/lib/api/service";

export type AboutCta = {
  label: string;
  href: string;
};

export type AboutHero = {
  title: string[];
  description: string;
  cta: AboutCta;
  image: string;
  image_alt: string;
};

export type AboutIntro = {
  eyebrow: string;
  title: string[];
  paragraphs: string[];
};

export type AboutStory = {
  eyebrow: string;
  title: string[];
  paragraphs: string[];
  image: string;
  image_alt: string;
};

export type AboutPhilosophy = {
  eyebrow: string;
  title: string[];
  items: {
    title: string;
    description: string;
    icon: string;
  }[];
};

export type AboutMissionVision = {
  items: {
    eyebrow: string;
    statement: string;
    description: string;
    icon: string;
  }[];
};

export type AboutGuides = ServiceGuides & {
  cta: AboutCta;
};

export type AboutPage = {
  hero?: AboutHero;
  intro?: AboutIntro;
  story?: AboutStory;
  philosophy?: AboutPhilosophy;
  mission_vision?: AboutMissionVision;
  guides?: AboutGuides;
};

export async function getAboutUsPage(): Promise<AboutPage | null> {
  return null;
}