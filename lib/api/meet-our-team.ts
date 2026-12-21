import { fetchApi } from "./client";
import type { CmsPage } from "./cms-page";
import { API_ENDPOINTS } from "./endpoints";

export type TeamMember = {
  id: number;
  title: string;
  short_content: string;
  slug: string;
  featured_image: string | false | null;
  designation: string | null;
};

export type MeetOurTeamPage = CmsPage & {
  our_team?: TeamMember[];
};

/** The "Our Team" page (null if the CMS can't be reached). */
export async function getMeetOurTeamPage(): Promise<MeetOurTeamPage | null> {
  return fetchApi<MeetOurTeamPage>(API_ENDPOINTS.ourTeam).catch(() => null);
}
