import { cacheLife } from "next/cache";
import { fetchApi } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import { getBlogSlugsById } from "./single-blog";

export type HomepageCta = {
  label: string;
  href: string;
};

export type HomepageBanner = {
  banner_video?: string | false;
  banner_image?: string | false;
  banner_title: string;
  banner_review_details: { brd_image: string }[] | false;
};

export type HomepageAboutUs = {
  about_us_details:
    | {
        aud_image_icon: string | false;
        aud_title: string;
        aud_short_content: string;
      }[]
    | false;
};

export type HomepageExperiences = {
  mini_title: string;
  main_title: string;
  short_content: string;
  button_text_1: string;
  click_link_1: string;
  select_services:
    | {
        page: {
          id: number;
          title: string;
          slug: string;
          excerpt?: string;
          link: string;
          featured_image: string | false;
        };
        taxonomy: {
          count: number;
        };
      }[]
    | false;
};

export type HandpickedTrip = {
  title: string;
  slug: string;
  excerpt?: string;
  featured_image: string | false;
  duration?: string;
  trip_levels: { name: string; slug: string; icon: string }[] | false;
  href?: string;
};

export type HomepageHandpickedTrips = {
  mini_title: string;
  main_title: string;
  short_content: string;
  select_handpicked_trips: HandpickedTrip[] | false;
};

export type HomepageWhyTravel = {
  mini_title: string;
  main_title: string;
  short_content: string;
  button_text_1: string;
  click_link_1: string;
  details:
    | {
        wcd_image_icon: string | false;
        wcd_title: string;
        wcd_short_content: string;
      }[]
    | false;
};

export type LocalFavoritePage = {
  id: number;
  title: string;
  subtitle: string | null;
  slug: string;
  link: string;
  featured_image: string | false;
};

export type HomepageLocalFavorites = {
  mini_title: string;
  main_title: string;
  short_content: string;
  pages: LocalFavoritePage[] | false;
};

export type Testimonial = {
  id: number;
  title: string;
  content: string;
  featured_image: string | false;
  review_star: number;
  address: string;
};

export type HomepageTestimonials = {
  mini_title: string;
  main_title: string;
  short_content: string;
  testimonials: Testimonial[] | false;
};

export type BlogPost = {
  id: number;
  slug?: string;
  title: string;
  featured_image: string | false;
  category: string;
  excerpt: string;
  date: string;
};

export type HomepageBlogs = {
  mini_title: string;
  main_title: string;
  short_content: string;
  button_text_1: string;
  click_link_1: string;
  posts: BlogPost[] | false;
};

type HomepageCtaSection = {
  cta_video?: string | false;
  cta_image?: string | false;
  mini_title: string;
  main_title: string;
  short_content: string;
  button_text_1: string;
  click_link_1: string;
  button_text_2: string;
  click_link_2: string;
};

export type HomepageData = {
  banner_section?: HomepageBanner;
  about_us_section?: HomepageAboutUs;
  services_section?: HomepageExperiences;
  handpicked_trip_section?: HomepageHandpickedTrips;
  why_choose_us_section?: HomepageWhyTravel;
  local_favorites_section?: HomepageLocalFavorites;
  testimonials_section?: HomepageTestimonials;
  blog_section?: HomepageBlogs;
  cta_section?: HomepageCtaSection;
};

export async function getHomepageData(): Promise<HomepageData> {
  "use cache";
  cacheLife("minutes");

  const [data, slugs] = await Promise.all([
    fetchApi<HomepageData>(API_ENDPOINTS.homepage),
    getBlogSlugsById(),
  ]);

  for (const post of data.blog_section?.posts || []) {
    post.slug ??= slugs.get(post.id);
  }

  return data;
}
