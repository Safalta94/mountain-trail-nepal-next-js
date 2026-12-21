import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { AboutMissionVision } from "@/lib/api/about";

/** Splits the CMS "<h2>statement</h2><p>description</p>" into its two parts. */
function splitStatement(html: string) {
  const statement = html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? "";
  const description = html
    .replace(/<h2[^>]*>[\s\S]*?<\/h2>/, "")
    .replace(/<\/?p>/g, "")
    .trim();
  return { statement, description };
}

interface AboutMissionVisionSectionProps {
  data?: AboutMissionVision;
}

export function AboutMissionVisionSection({
  data,
}: AboutMissionVisionSectionProps) {
  if (!data) return null;

  // Static Version: the labels and icons are not in the API
  const items = [
    { eyebrow: "Our mission", icon: "/images/about/mission.svg", html: data.mission },
    { eyebrow: "Our vision", icon: "/images/about/vision.svg", html: data.vision },
  ].filter((item) => item.html?.trim());

  // Nothing filled in the CMS: hide the whole section
  if (!items.length) return null;

  return (
    <section id="about-mission-vision" className="about-mv__section">
      <div className="container">
        <div className="about-mv__grid">
          {items.map((item, index) => {
            const { statement, description } = splitStatement(item.html);

            return (
              <Reveal
                key={item.eyebrow}
                className="h-full"
                delay={index * 150}
              >
                {/* The first card (Mission) is blue, the other stays gray */}
                <div
                  className={`about-mv__card ${
                    index === 0 ? "about-mv__card--active" : ""
                  }`}
                >
                  <Image
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    width={57}
                    height={51}
                    className="about-mv__icon"
                  />

                  <div className="about-mv__body">
                    <div className="about-mv__heading">
                      <h2 className="about-eyebrow">{item.eyebrow}</h2>
                      <p
                        className="about-mv__statement"
                        dangerouslySetInnerHTML={{ __html: statement }}
                      />
                    </div>
                    <p
                      className="about-mv__description"
                      dangerouslySetInnerHTML={{ __html: description }}
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
