import { fetchApi } from "./client";
import type { CmsPage } from "./cms-page";
import { API_ENDPOINTS } from "./endpoints";

export type AboutIntro = {
  mini_title: string;
  main_title: string;
  short_content: string;
};

export type AboutStory = AboutIntro & {
  image_url: string;
};

export type AboutPhilosophy = {
  mini_title: string;
  main_title: string;
  philosophy_details: {
    pd_image_icon: string;
    pd_title: string;
    pd_short_content: string;
  }[];
};

export type AboutMissionVision = {
  vision: string;
  mission: string;
};

export type AboutExperts = {
  mini_title: string;
  short_content: string;
  button_text_1: string | null;
  click_link_1: string | null;
  our_team: {
    id: number;
    title: string;
    short_content: string;
    slug: string;
    featured_image: string | false | null;
    designation: string | null;
  }[];
};

export type OurStoryPage = CmsPage & {
  get_to_know_section?: AboutIntro;
  our_journy_section?: AboutStory;
  philosophy_section?: AboutPhilosophy;
  vision_mission_section?: AboutMissionVision;
  expert_section?: AboutExperts;
};

/** The "Our Story" page (null if the CMS can't be reached). */
export async function getOurStoryPage(): Promise<OurStoryPage | null> {
  return fetchApi<OurStoryPage>(API_ENDPOINTS.ourStory).catch(() => null);
}

