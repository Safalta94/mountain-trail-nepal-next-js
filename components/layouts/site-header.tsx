import Image from "next/image";
import Link from "next/link";
import ChatLinks from "@/modules/shared/site-header/chat-links";
import HeaderDesktop from "@/modules/shared/site-header/header-desktop";
import HeaderMobile from "@/modules/shared/site-header/header-mobile";
import { StickyHeaderShell } from "@/modules/shared/site-header/sticky-header-shell";
import type { NavItem } from "@/lib/types/navigation";
import { MegaMenuCloser } from "@/modules/shared/site-header/mega-menu-closer";
import { Suspense } from "react";



const EXPERIENCE_CHILDREN: NavItem[] = [
  { group: "Nature", label: "Day Hikes & Nature Walks", href: "/experiences/day-hikes" },
  { group: "Nature", label: "Nature Experiences", href: "/experiences/nature" },
  { group: "Nature", label: "Forest & Nature Escapes", href: "/experiences/forest-escapes" },

  { group: "Wellness", label: "Weekend Wellness Retreats", href: "/experiences/weekend-retreats" },
  { group: "Wellness", label: "Yoga & Meditation", href: "/experiences/yoga" },
  { group: "Wellness", label: "Ayurveda & Sound Healing", href: "/ayurveda-sound-healing" },

  { group: "Adventure", label: "Wellness Treks & Journeys", href: "/experiences/wellness-treks" },
  { group: "Adventure", label: "Cultural Experiences", href: "/experiences/cultural" },
  { group: "Adventure", label: "Customized Journeys", href: "/experiences/customized" },
];

const DESTINATION_CHILDREN: NavItem[] = [
  { group: "Popular Places", label: "Kathmandu", href: "/yoga-meditation-retreat-ghandruk" },
  { group: "Popular Places", label: "Pokhara", href: "/destinations/pokhara" },
  { group: "Popular Places", label: "Chitwan", href: "/destinations/chitwan" },
  { group: "Popular Places", label: "Bhaktapur", href: "/destinations/bhaktapur" },

  { group: "Nature & Hills", label: "Nagarkot", href: "/destinations/nagarkot" },
  { group: "Nature & Hills", label: "Shivapuri", href: "/destinations/shivapuri" },
  { group: "Nature & Hills", label: "Champadevi", href: "/destinations/champadevi" },
  { group: "Nature & Hills", label: "Phulchowki", href: "/destinations/phulchowki" },

  { group: "Wellness Locations", label: "Pokhara", href: "/destinations/wellness/pokhara" },
  { group: "Wellness Locations", label: "Dhulikhel", href: "/destinations/dhulikhel" },
  { group: "Wellness Locations", label: "Namo Buddha", href: "/destinations/namo-buddha" },
  { group: "Wellness Locations", label: "Kaskikot", href: "/destinations/kaskikot" },
];

const ABOUT_CHILDREN: NavItem[] = [
  { group: "Our Story", label: "Our Story", href: "/about-us/our-story" },
  { group: "Our Story", label: "Our Philosophy", href: "/about-us/philosophy" },
  { group: "Our Story", label: "Mission & Vision", href: "/about-us/mission-vision" },
  { group: "Our Story", label: "Our Approach", href: "/about-us/approach" },

  { group: "Our People", label: "Our People", href: "/about-us/people" },
  { group: "Our People", label: "Meet Our Team", href: "/about-us/team" },
  { group: "Our People", label: "Our Yoga Experts", href: "/about-us/yoga-experts" },

  { group: "Our Values", label: "Why Choose Us", href: "/about-us/why-choose-us" },
  { group: "Our Values", label: "Responsible Tourism", href: "/about-us/responsible-tourism" },
  { group: "Our Values", label: "Traveler Reviews", href: "/about-us/traveler-reviews" },
  { group: "Our Values", label: "Our Journal", href: "/journal" },
];

const MENUS: Record<string, { children: NavItem[]; menuColWidth?: number }> = {
  experiences: { children: EXPERIENCE_CHILDREN },
  destinations: { children: DESTINATION_CHILDREN, menuColWidth: 140 },
  "about us": { children: ABOUT_CHILDREN, menuColWidth: 163 },
};

const FALLBACK_NAVIGATION: NavItem[] = [
  { label: "Experiences", href: "/experiences" },
  { label: "Destinations", href: "/destinations" },
  { label: "About Us", href: "/about-us" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

interface SiteHeaderProps {
  navigation?: NavItem[];
  logo?: { url: string; alt: string } | null;
  whatsappHref?: string | null;
  viberHref?: string | null;
}

export function SiteHeader({
  navigation,
  logo,
  whatsappHref,
  viberHref,
}: SiteHeaderProps) {
  const base = navigation?.length ? navigation : FALLBACK_NAVIGATION;

  const items: NavItem[] = base.map((item) => {
    const menu = MENUS[item.label.trim().toLowerCase()];
    return menu && !item.children?.length ? { ...item, ...menu } : item;
  });

  const logoLink = (
    <Link href="/" className="block shrink-0">
      {logo && (
        <Image
          src={logo.url}
          alt={logo.alt}
          width={115}
          height={79}
          priority
          className="h-auto w-20 transition-[filter] duration-300 md:w-24 lg:w-[115px] group-has-[[data-nav]:hover]/header:brightness-0 group-has-[[data-nav]:hover]/header:invert"
        />
      )}
    </Link>
  );

  const chat = <ChatLinks whatsappHref={whatsappHref} viberHref={viberHref} />;

  return (
    <StickyHeaderShell>
    <Suspense fallback={null}>
      <MegaMenuCloser />
    </Suspense>
    <HeaderDesktop items={items} logo={logoLink} chat={chat} />
    <HeaderMobile items={items} logo={logoLink} chat={chat} />
  </StickyHeaderShell>
  );
}