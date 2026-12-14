import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { FaqPage } from "@/lib/api/faq";
import { FaqAccordion } from "@/modules/shared/components/faq/faq-accordion";

const JUNGLE_WALK_ITEM = {
  question: "Is a jungle walk safe for visitors?",
  answer:
    "Jungle walks are guided by trained naturalists who follow strict safety practices.",
};

const FALLBACK_FAQ: FaqPage = {
  title: "Frequently Asked Questions",
  items: [
    {
      question: "What wildlife can I see during a Chitwan safari?",
      answer:
        "During safari in Chitwan, you may encounter one-horned rhinoceroses, spotted deer, wild boars, monkeys, and a variety of bird species. Chitwan National Park is also home to Bengal tigers, leopards, sloth bears, and other elusive animals. Wildlife sightings are never guaranteed, as animals move freely through their natural habitats.",
    },
    {
      question:
        "Can beginners participate in the Chitwan jungle walk and jeep safari?",
      answer:
        "Yes. Both activities are suitable for beginners and are led by experienced local guides.",
    },
    {
      question: "Is Chitwan suitable for birdwatching and nature photography?",
      answer:
        "Yes. Chitwan is one of the best places in Nepal for birdwatching and wildlife photography.",
    },
    JUNGLE_WALK_ITEM,
    JUNGLE_WALK_ITEM,
    JUNGLE_WALK_ITEM,
    JUNGLE_WALK_ITEM,
  ],
};

interface FaqHeroSectionProps {
  faq?: FaqPage;
  variant?: "page" | "contact";
}

export function FaqHeroSection({ faq = FALLBACK_FAQ, variant = "page",}: FaqHeroSectionProps) {
  const isContact = variant === "contact";
  return (
    <section id="faq" className={`faq-page__section ${isContact ? "faq-page__section--contact" : ""}`}>

      {!isContact && (
      <div className="faq-page__pattern" aria-hidden="true">
        <Image
          src="/images/services/hero-pattern.svg"
          alt="hero-pattern"
          width={342}
          height={342}
        />
      </div>
      )}

      <div className="container">
        <div className="faq-page__inner">
          <Reveal>
            <h1 className="faq-page__title">{faq.title}</h1>
          </Reveal>

          <Reveal>
            <FaqAccordion items={faq.items} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}