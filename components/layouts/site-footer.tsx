import type { ReactNode } from "react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { NewsletterForm } from "@/components/ui/newsletter-form";
import { SectionHeading } from "@/components/layouts/section";
import FooterBackground from "@/modules/shared/components/homepage/footer-background";

type SocialPlatform = "facebook" | "instagram" | "youtube" | "x";

type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

type SiteFooterSettings = {
  background_image: string | null;
  background_video: string | null;
  eyebrow: string;
  title: string | string[];
  description: string;
  newsletter_title: string;
  social_links: Partial<Record<SocialPlatform, string | null>>;
  columns: FooterColumn[];
  copyright_html: string | null;
};

const FALLBACK_IMAGE = "/images/footer-bg.jpg";
const FALLBACK_VIDEO = "/images/footer-bg.mp4";
const FALLBACK_EYEBROW = "Your next journey starts here";
const FALLBACK_TITLE = ["Find your way to", "a more meaningful experience"];
const FALLBACK_DESCRIPTION =
  "Whether you're looking for a peaceful retreat, a refreshing hike, or a journey through Nepal's beautiful landscapes and culture, we're here to help you plan it.";
const FALLBACK_NEWSLETTER_TITLE = "Get exclusive updates and adventures.";
const FALLBACK_SOCIAL_LINKS: Partial<Record<SocialPlatform, string | null>> = {
  facebook: "#",
  instagram: "#",
  youtube: "#",
  x: "#",
};

const FALLBACK_COPYRIGHT_HTML = `<p>&copy; {{year}} Mountain Trail. All Rights Reserved.</p>
<p>Designed &amp; Developed by: <a href="https://www.genesiswtech.com/" target="_blank" rel="noopener noreferrer">Genesis Web Technology</a></p>`;

const FALLBACK_COLUMNS: FooterColumn[] = [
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
      { label: "Our Team", href: "/about-us/team" },
      { label: "Why Choose Us", href: "/about-us/why-choose-us" },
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

const SOCIAL_ICONS: { key: SocialPlatform; label: string; icon: ReactNode }[] = [
  {
    key: "facebook",
    label: "Facebook",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    key: "instagram",
    label: "Instagram",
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
    key: "youtube",
    label: "YouTube",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.75-1.77C18.3 5 12 5 12 5s-6.3 0-7.85.43A2.5 2.5 0 0 0 2.4 7.2C2 8.76 2 12 2 12s0 3.24.4 4.8a2.5 2.5 0 0 0 1.75 1.77C5.7 19 12 19 12 19s6.3 0 7.85-.43a2.5 2.5 0 0 0 1.75-1.77C22 15.24 22 12 22 12s0-3.24-.4-4.8zM10 15V9l5.2 3-5.2 3z" />
      </svg>
    ),
  },
  {
    key: "x",
    label: "X (Twitter)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

async function getFooterSettings(): Promise<Partial<SiteFooterSettings> | null> {
  return null;
}

async function getCurrentYear() {
  "use cache";
  cacheLife("hours");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const [settings, year] = await Promise.all([
    getFooterSettings(),
    getCurrentYear(),
  ]);

  const image = settings?.background_image || FALLBACK_IMAGE;
  const video = settings?.background_video ?? FALLBACK_VIDEO;
  const eyebrow = settings?.eyebrow ?? FALLBACK_EYEBROW;
  const title = settings?.title ?? FALLBACK_TITLE;
  const description = settings?.description ?? FALLBACK_DESCRIPTION;
  const newsletterTitle = settings?.newsletter_title ?? FALLBACK_NEWSLETTER_TITLE;
  const socialLinks = settings?.social_links ?? FALLBACK_SOCIAL_LINKS;
  const columns = settings?.columns?.length ? settings.columns : FALLBACK_COLUMNS;
  const copyrightHtml = (
    settings?.copyright_html || FALLBACK_COPYRIGHT_HTML
  ).replaceAll("{{year}}", String(year));

  return (
    <footer id="footer" className="footer__section">
      <FooterBackground video={video || undefined} image={image} />


      <div className="container footer__container">
        <Reveal>
          <div className="footer__hero">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
              className="!mb-0"
              textClassName="!text-white"
            />

            <div className="footer__actions">
              <Button href="/plan-my-journey">Plan My Journey</Button>
              <Button href="/contact" variant="outline" hideIcon>
                Talk to Our Team
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="footer__newsletter">
            <div className="footer__follow">
              <p className="footer__label">Follow us for updates</p>
              <ul className="footer__socials">
                {SOCIAL_ICONS.map(({ key, label, icon }) => {
                  const href = socialLinks[key];
                  return href ? (
                    <li key={key}>
                      <a
                        href={href}
                        aria-label={label}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {icon}
                      </a>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>

            <div className="footer__subscribe">
              <h3>{newsletterTitle}</h3>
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
            {columns.map((column) => (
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
            <div
              className="footer__copyright"
              dangerouslySetInnerHTML={{ __html: copyrightHtml }}
            />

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