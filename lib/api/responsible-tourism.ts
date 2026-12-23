import { fetchApi } from "./client";
import type { CmsPage } from "./cms-page";
import { API_ENDPOINTS } from "./endpoints";

export type ResponsibleTourismSection = {
  mini_title: string;
  main_title: string;
  short_content: string;
};

export type ResponsibleTourismService = {
  id: number;
  title: string;
  short_content: string;
  slug: string;
  featured_image: string | false | null;
};

export type ResponsibleTourismValues = ResponsibleTourismSection & {
  services?: ResponsibleTourismService[] | false;
};

export type ResponsibleTourismPlanet = ResponsibleTourismSection & {
  image_url: string;
};

export type ResponsibleTourismActions = ResponsibleTourismSection & {
  what_to_do: string;
  what_not_to_do: string;
};

export type ResponsibleTourismPage = {
  banner_section?: CmsPage;
  our_responsibility?: ResponsibleTourismSection;
  we_stand_section?: ResponsibleTourismValues;
  for_our_planet?: ResponsibleTourismPlanet;
  actions_section?: ResponsibleTourismActions;
};

export async function getResponsibleTourismPage(): Promise<ResponsibleTourismPage | null> {
  return fetchApi<ResponsibleTourismPage>(API_ENDPOINTS.responsibleTourism).catch(
    () => null,
  );
}
