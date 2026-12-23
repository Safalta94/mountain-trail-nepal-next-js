import { fetchApi } from "./client";
import type { CmsPage } from "./cms-page";
import { API_ENDPOINTS } from "./endpoints";
import { stripParagraphs } from "@/lib/utils";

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

export async function getMeetOurTeamPage(): Promise<MeetOurTeamPage | null> {
  return fetchApi<MeetOurTeamPage>(API_ENDPOINTS.ourTeam).catch(() => null);
}

export function toGuide(member: TeamMember) {
  return {
    name: member.title,
    role: member.designation || undefined,
    bio: stripParagraphs(member.short_content) || undefined,
    image: member.featured_image || undefined,
  };
}
