import type { AboutHero } from "@/lib/api/about";
import type { ServiceGuides } from "@/lib/api/service";

export type MeetOurTeamPage = {
  hero?: AboutHero;
  team?: ServiceGuides;
};

export async function getMeetOurTeamPage(): Promise<MeetOurTeamPage | null> {
  return null;
}