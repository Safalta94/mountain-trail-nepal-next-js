import { TeamHero } from "@/components/Aboutpage/meet-our-team/team-hero";
import { TeamSection } from "@/components/Aboutpage/meet-our-team/team-section";
import type { MeetOurTeamPage } from "@/lib/api/meet-our-team";

interface MeetOurTeamTemplateProps {
  page: MeetOurTeamPage | null;
}

export default function MeetOurTeamTemplate({ page }: MeetOurTeamTemplateProps) {
  return (
    <>
      <TeamHero page={page} />
      <TeamSection members={page?.our_team} />
    </>
  );
}
