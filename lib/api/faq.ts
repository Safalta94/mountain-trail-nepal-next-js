export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqPage = {
  title: string;
  items: FaqItem[];
};

// Not in the CMS yet: the page shows its sample content until this returns data.
export async function getFaqPage(): Promise<FaqPage | null> {
  return null;
}
