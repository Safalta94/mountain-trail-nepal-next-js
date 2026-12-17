import type { NavItem } from "@/lib/types/navigation";

export type HeaderMenuItem = {
  id: number;
  title: string;
  slug: string;
};

export type HeaderData = {
  header_logo:
    | {
        id: number;
        url: string;
        alt: string;
      }
    | false;
  whatsapp_number: string;
  viber_number: string;
  menu: HeaderMenuItem[];
};

// Not in the CMS yet: replace with a fetch once the header endpoint is ready.
const HEADER: HeaderData = {
  header_logo: {
    id: 1,
    url: "/images/logo.png",
    alt: "Mountain Trail Nepal",
  },
  whatsapp_number: "+977 9800000000",
  viber_number: "+977 9800000000",
  menu: [
    { id: 1, title: "Experiences", slug: "experiences" },
    { id: 2, title: "Destinations", slug: "destinations" },
    { id: 3, title: "About Us", slug: "about-us/our-story" },
    { id: 4, title: "Journal", slug: "blogs" },
    { id: 5, title: "Contact", slug: "contact" },
  ],
};

export async function getHeaderData(): Promise<HeaderData> {
  return HEADER;
}

export function mapHeaderMenu(menu: HeaderMenuItem[]): NavItem[] {
  return menu.map((item) => ({
    label: item.title,
    href: `/${item.slug}`,
  }));
}

export function getWhatsappHref(number: string): string | null {
  const digits = number.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

export function getViberHref(number: string): string | null {
  const digits = number.replace(/\D/g, "");
  return digits ? `viber://chat?number=%2B${digits}` : null;
}
