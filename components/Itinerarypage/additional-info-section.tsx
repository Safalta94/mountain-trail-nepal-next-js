import { Reveal } from "@/components/ui/reveal";

interface AdditionalInfoSectionProps {
  data?: string | null;
}

export function AdditionalInfoSection({ data }: AdditionalInfoSectionProps) {
  if (!data) return null;

  return (
    <Reveal className="additional__section">
      <section id="additional-info" className="contents">
        <h2 className="overview__title">
          Additional Information &amp; Essential Tips
        </h2>
        <div
          className="trip-content"
          dangerouslySetInnerHTML={{ __html: data }}
        />
      </section>
    </Reveal>
  );
}
