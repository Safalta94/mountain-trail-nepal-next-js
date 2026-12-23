import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { FaqPage } from "@/lib/api/faq";
import { FaqAccordion } from "@/modules/shared/components/faq/faq-accordion";

interface FaqHeroSectionProps {
  faq?: FaqPage | null;
  variant?: "page" | "contact";
}

export function FaqHeroSection({ faq, variant = "page" }: FaqHeroSectionProps) {
  if (!faq || faq.items.length === 0) return null;

  const isContact = variant === "contact";

  return (
    <section
      id="faq"
      className={`faq-page__section ${isContact ? "faq-page__section--contact" : ""}`}
    >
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