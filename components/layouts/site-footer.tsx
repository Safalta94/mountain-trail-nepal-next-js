import type { ReactNode } from "react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { NewsletterForm } from "@/components/ui/newsletter-form";
import { SectionHeading } from "@/components/layouts/section";
import { getContactInfo, type ContactInfo } from "@/lib/api/contact";
import { getHomepageData } from "@/lib/api/homepage";
import { getLink } from "@/lib/utils";
import FooterBackground from "@/modules/shared/components/homepage/footer-background";

const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Wellness Treks", href: "/wellness-treks-journeys" },
      { label: "Yoga Retreats", href: "/yoga-meditation-spirituality" },
      { label: "Day Hikes", href: "/day-hikes-nature-walks" },
      { label: "Weekend Retreats", href: "/weekend-wellness-retreats" },
    ],
  },
  {
    title: "Experiences",
    links: [
      { label: "Meditation", href: "/yoga-meditation-spirituality" },
      { label: "Ayurveda", href: "/ayurveda-sound-healing" },
      { label: "Sound Healing", href: "/ayurveda-sound-healing" },
      { label: "Cultural Experiences", href: "/nature-cultural-experiences" },
    ],
  },
  {
    title: "About Us",
    links: [
      { label: "Our Story", href: "/about-us/our-story" },
      { label: "Our Team", href: "/team" },
      { label: "Why Choose Us", href: "/why-choose-us" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQs", href: "/faq" },
      { label: "Booking Information", href: "/booking-information" },
      { label: "Payment Policy", href: "/payment-policy" },
      { label: "Cancellation Policy", href: "/cancellation-policy" },
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const SOCIAL_LINKS: {
  label: string;
  key: keyof NonNullable<ContactInfo["social"]>;
  icon: ReactNode;
}[] = [
  {
    label: "Facebook",
    key: "facebook",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    key: "instagram",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <path d="M17.5 6.5h.01" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    key: "youtube",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.75-1.77C18.3 5 12 5 12 5s-6.3 0-7.85.43A2.5 2.5 0 0 0 2.4 7.2C2 8.76 2 12 2 12s0 3.24.4 4.8a2.5 2.5 0 0 0 1.75 1.77C5.7 19 12 19 12 19s6.3 0 7.85-.43a2.5 2.5 0 0 0 1.75-1.77C22 15.24 22 12 22 12s0-3.24-.4-4.8zM10 15V9l5.2 3-5.2 3z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    key: "x_twiiter",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export async function SiteFooter() {
  "use cache";
  cacheLife("minutes");

  const [homepage, contact] = await Promise.all([
    getHomepageData().catch(() => null),
    getContactInfo(),
  ]);
  const cta = homepage?.cta_section;

  return (
    <footer id="footer" className="footer__section">
      <FooterBackground
        video="/images/footer-bg.mp4"
        image="/images/footer-bg.jpg"
      />

      <div className="container footer__container">
        {cta && (
          <Reveal>
            <div className="footer__hero">
              <SectionHeading
                eyebrow={cta.mini_title}
                title={cta.main_title}
                description={cta.short_content}
                className="!mb-0"
                textClassName="!text-white"
              />

              <div className="footer__actions">
                <Button href={getLink(cta.click_link_1, "/plan-my-journey")}>
                  {cta.button_text_1}
                </Button>
                <Button
                  href={getLink(cta.click_link_2, "/contact")}
                  variant="outline"
                  hideIcon
                >
                  {cta.button_text_2}
                </Button>
              </div>
            </div>
          </Reveal>
        )}

        <Reveal delay={150}>
          <div className="footer__newsletter">
            <div className="footer__follow">
              <p className="footer__label">Follow us for updates</p>
              <ul className="footer__socials">
                {SOCIAL_LINKS.map(({ label, key, icon }) => (
                  <li key={label}>
                    <a
                      href={contact?.social?.[key] || "#"}
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__subscribe">
              <h3>Get exclusive updates and adventures.</h3>
              <div className="footer__subscribe-form">
                <NewsletterForm placeholder="Email" buttonLabel="Subscribe" />
                <p>
                  By subscribing to our newsletters, you agree to our{" "}
                  <Link href="/privacy-policy">Privacy Policy.</Link>
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={250}>
          <nav className="footer__nav" aria-label="Footer">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="footer__col">
                <p className="footer__label">{column.title}</p>
                <ul>
                  {column.links.map((link) => (
                    <li key={`${link.label}-${link.href}`}>
                      <Link href={link.href} className="footer__link">
                        <svg
                          className="footer__link-arrow"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="butt"
                          strokeLinejoin="miter"
                          aria-hidden="true"
                        >
                          <path d="M3 10H17M11 4L17 10L11 16" />
                        </svg>
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="footer__bottom">
            <div className="footer__copyright">
              <p>
                &copy; {new Date().getFullYear()} Mountain Trail. All Rights
                Reserved.
              </p>
              <p>
                Designed &amp; Developed by:{" "}
                <a
                  href="https://www.genesiswtech.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Genesis Web Technology
                </a>
              </p>
            </div>

            <ul className="footer__legal">
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
