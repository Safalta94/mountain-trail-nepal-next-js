import Image from "next/image";
import { SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { AboutStory } from "@/lib/api/about";

const FALLBACK_STORY: AboutStory = {
  eyebrow: "Where it all began",
  title: ["A Journey Inspired", "by Nature and Wellbeing"],
  paragraphs: [
    "For millennia, sages, rishis, and Buddhist masters retreated into the high folds of the Himalayas. The physical mass of these ancient tectonic giants alters the nervous system: air saturated with pristine negative ions, skies unfiltered by city luminescence, and an acoustic silence so total you hear your own heartbeat settle into equilibrium.",
    "At Mountain Trail Nepal, spirituality is neither an aesthetic trend nor a rigid dogma. It is an intentional homecoming. We convene at the literal meeting point of Vedic science and Tibetan Vajrayana traditions, walking trails where every ridge carries prayer flags whispering compassion into the mountain wind.",
  ],
  image: "/images/services/hero.jpg",
  image_alt: "Woman practicing yoga on a wooden deck surrounded by forest",
};

interface AboutStorySectionProps {
  story?: AboutStory;
}

export function AboutStorySection({
  story = FALLBACK_STORY,
}: AboutStorySectionProps) {
  return (
    <section id="about-story" className="about-story__section">
      <div className="container">
        <div className="about-story__inner">
          <Reveal className="about-story__image">
            <Image
              src={story.image}
              alt={story.image_alt}
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </Reveal>

          <div className="about-story__text">
            <div className="about-story__heading">
              <p className="about-eyebrow">{story.eyebrow}</p>
              <SectionHeading
                as="h2"
                align="left"
                title={story.title}
                className="mb-0!"
              />
            </div>

            <Reveal className="about-story__body" delay={150}>
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}