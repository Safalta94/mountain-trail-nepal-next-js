import { MeetOurTeamSection } from "@/components/Aboutpage/meet-our-team/meet-our-team";
import type { MeetOurTeamPage } from "@/lib/api/meet-our-team";

interface MeetOurTeamTemplateProps {
  page: MeetOurTeamPage | null;
}

export default function MeetOurTeamTemplate({ page }: MeetOurTeamTemplateProps) {
  return <MeetOurTeamSection hero={page?.hero} team={page?.team} />;
}