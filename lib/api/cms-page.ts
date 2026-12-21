/** The fields every CMS page sends (used for the page hero). */
export type CmsPage = {
  id: number;
  title: string;
  slug: string;
  content: string;
  page_title: string;
  button_text_1: string | null;
  click_link_1: string | null;
  featured_image: string | false | null;
};
