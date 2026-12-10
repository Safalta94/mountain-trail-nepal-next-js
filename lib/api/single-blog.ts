import { API_ENDPOINTS } from "./endpoints";
import type { HomepageCta } from "./homepage";

export type BlogHero = {
  category: string;
  date: string;
  title: string | string[];
  description?: string;
  image: string;
  image_alt: string;
};

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "quote"; text: string };

export type BlogSection = {
  id: string; 
  title: string; 
  toc_label?: string; 
  blocks: BlogContentBlock[];
};

export type BlogContent = {
  read_time: string; 
  sections: BlogSection[];
};

export type BlogRelated = {
  title: string;
  cta: HomepageCta;
  items: {
    title: string;
    excerpt: string;
    image: string;
    category: string;
    date: string;
    href: string;
  }[];
};

export type Blog = {
  slug: string;
  title: string;
  image: string;
  hero?: BlogHero;
  content?: BlogContent;
  related?: BlogRelated;
};

const USE_MOCK_DATA = true;

const SECTION_TITLE =
  "Discover nepal through mindful travel & local experiences";

const P1 =
  "The 4 days of authentic Nepal wellness & nature experience is a well-planned itinerary that aims at offering tourists a glimpse into the more authentic side of Nepal. As compared to focusing on just the regular tourist sites, this tour focuses on relaxing in the natural surroundings and wellness. Starting from the city of Kathmandu, this tour will slowly take you towards the neighboring hills and countryside areas. It will provide tourists with a chance to enjoy a relaxed vacation in Nepal.";

const P2 =
  "Your adventure begins with a drive from Kathmandu to Gola Bhanjyang and further to Jyamrung Danda, where one can get into the perfect conditions for meditative travel with the presence of green hills, wide landscapes, terraces, and mountains. Our next destination is Sukaura Village, where we have a chance to discover rural Nepal. Instead of moving quickly from one place of interest to another, it would be great to take a walk around the village and immerse yourself in the life of locals.";

const P3 =
  "Moving further towards the Gandaki River, the journey becomes more serene at the Riverside Camp. Spending some moments by the river enables you to escape from routine and embrace the beauty of nature. According to the schedule, visitors may take time to relax and reflect, go on a stroll, or engage in wellness-related pursuits. The presence of flowing water and an open space is favourable to relaxation and self-renewal.";

const RELATED_EXCERPT =
  "Take a refreshing break with short escapes designed around nature, relaxation, and mindful experiences.";

const MOCK_BLOG: Omit<Blog, "slug"> = {
  title: "7 UNESCO World Heritage Sights of Kathmandu",
  image: "/images/single-blog/unesco-sights.jpg",
  hero: {
    category: "Adventure & Hiking",
    date: "May 15",
    title: ["7 UNESCO World", "Heritage Sights of", "Kathmandu"],
    description:
      "Explore travel guides, wellness tips, local stories, and inspiring experiences to help you discover a more meaningful side of Nepal.",
    image: "/images/single-blog/unesco-sights.jpg",
    image_alt: "Hiker walking along a stone trail in the Nepal hills",
  },
  content: {
    read_time: "9 minutes",
    sections: [
      {
        id: "product-release",
        title: SECTION_TITLE,
        toc_label: "How one product release shrinks your best audience",
        blocks: [
          { type: "paragraph", text: P1 },
          { type: "paragraph", text: P2 },
          { type: "paragraph", text: P3 },
        ],
      },
      {
        id: "nobody-notices",
        title: SECTION_TITLE,
        toc_label: "Why nobody notices for weeks",
        blocks: [
          { type: "paragraph", text: P1 },
          {
            type: "image",
            src: "/images/single-blog/yoga.jpg",
            alt: "Woman practising yoga on a wooden deck by a lake",
            caption: "Valentyn Metyk, Power, 2022, oil on canvas",
          },
          {
            type: "quote",
            text: "Violet in my paintings symbolises a person’s choice. Everyone can always choose the light or the dark side of their future. For me it’s a kind of transitional state of the soul, the moment when it is not yet decided which way it will go.",
          },
          { type: "paragraph", text: P1 },
        ],
      },
      {
        id: "real-teams",
        title: SECTION_TITLE,
        toc_label: "What we hear from real teams",
        blocks: [{ type: "paragraph", text: P1 }],
      },
    ],
  },
  related: {
    title: "Keep reading",
    cta: { label: "Explore all Blogs", href: "/blogs" },
    items: [
      {
        title: "Weekend Wellness Retreats",
        excerpt: RELATED_EXCERPT,
        image: "/images/blogs/hiking.jpg",
        category: "Adventure & Hiking",
        date: "May 15",
        href: "/blog/weekend-wellness-retreats",
      },
      {
        title: "Weekend Wellness Retreats",
        excerpt: RELATED_EXCERPT,
        image: "/images/blogs/meditation.jpg",
        category: "Adventure & Hiking",
        date: "May 15",
        href: "/blog/weekend-wellness-retreats-2",
      },
      {
        title: "Weekend Wellness Retreats",
        excerpt: RELATED_EXCERPT,
        image: "/images/blogs/valley.jpg",
        category: "Adventure & Hiking",
        date: "May 15",
        href: "/blog/weekend-wellness-retreats-3",
      },
    ],
  },
};

export async function getBlogBySlug(slug: string): Promise<Blog | null> {

  if (USE_MOCK_DATA) {
    return { slug, ...MOCK_BLOG };
  }

  try {
    const response = await fetch(
      `${API_ENDPOINTS.blog}/${encodeURIComponent(slug)}`,
      { cache: "no-store" },
    );

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      success: boolean;
      data: Blog;
    };

    return payload.success ? payload.data : null;
  } catch {
    return null;
  }
}

export async function getAllBlogSlugs(): Promise<string[]> {
  if (USE_MOCK_DATA) {
    return [MOCK_BLOG.title.toLowerCase().replace(/\s+/g, "-")];
  }

  try {
    const response = await fetch(API_ENDPOINTS.blog, { cache: "no-store" });

    if (!response.ok) return [];

    const payload = (await response.json()) as {
      success: boolean;
      data: Blog[];
    };

    return payload.success ? payload.data.map((item) => item.slug) : [];
  } catch {
    return [];
  }
}